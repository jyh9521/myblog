import {FOLDER_STATE_KEY,folderPath,folderLayout,planFolders,resourceName} from './resource-folders.js';
export const CATALOG_CACHE_KEY='.catalog/cache.json';
const ROOT='/ns/api/resources', MAX_UPLOAD=20*1024*1024;
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const catalogResponse=(body,cacheStatus)=>new Response(body,{status:200,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Catalog-Cache':cacheStatus}});
const hex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
const types={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',avif:'image/avif',pdf:'application/pdf',mp3:'audio/mpeg',mp4:'video/mp4',ogg:'audio/ogg',wav:'audio/wav',zip:'application/zip',gz:'application/gzip',txt:'text/plain; charset=utf-8'};
const INVALID_KEY_CHARS=/[\\\x00-\x1f\x7f?#]/,SAFE_URL_KEY=/^[A-Za-z0-9._~/-]+$/,KEY_ENCODER=new TextEncoder();
function isPublicObjectKey(key) {
  if(!key||key.charCodeAt(0)===46||key.charCodeAt(0)===47||key.charCodeAt(key.length-1)===47)return false;
  if(key.length>1024||INVALID_KEY_CHARS.test(key)||key.includes('//')||key.includes('/.'))return false;
  return key.length<=341||KEY_ENCODER.encode(key).length<=1024;
}
export function publicKey(pathname) {
  if(!pathname.startsWith('/uploads/'))return null;
  try {const key=decodeURIComponent(pathname.slice(9));
    return isPublicObjectKey(key)?key:null;
  }catch{return null;}
}
export const publicUrl=key=>'/uploads/'+(SAFE_URL_KEY.test(key)?key:key.split('/').map(encodeURIComponent).join('/'));
export function byteRange(value,size) {
  if(!value)return null;
  const m=value.match(/^bytes=(\d*)-(\d*)$/);
  if(!m||(!m[1]&&!m[2])||size===0)return false;
  let start,end;
  if(!m[1]){const tail=Number(m[2]);if(!Number.isSafeInteger(tail)||tail<=0)return false;start=Math.max(0,size-tail);end=size-1;}
  else {start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),size-1):size-1;}
  return Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start>=0&&start<size&&end>=start?{offset:start,length:end-start+1}:false;
}
function metadataHeaders(object,key) {
  const headers=new Headers();object.writeHttpMetadata(headers);
  headers.set('ETag',object.httpEtag);headers.set('Last-Modified',object.uploaded.toUTCString());
  headers.set('X-Content-Type-Options','nosniff');headers.set('Accept-Ranges','bytes');headers.set('X-Resource-Storage','r2');
  headers.set('Content-Length',String(object.size));
  headers.set('Cache-Control',key.startsWith('cms/')?'public, max-age=31536000, immutable':'public, max-age=300');
  if(object.customMetadata?.sha256)headers.set('X-Resource-SHA256',object.customMetadata.sha256);
  if(!/^(image\/|audio\/|video\/|application\/pdf)/.test(headers.get('Content-Type')||''))headers.set('Content-Disposition',"attachment; filename*=UTF-8''"+encodeURIComponent(key.split('/').pop()));
  return headers;
}
async function fallback(request,env,key) {
  if(await env.PUBLIC_UPLOADS.head('.deleted/'+key))return new Response('Not found',{status:404,headers:{'Cache-Control':'no-store'}});
  if(env.ASSETS&&env.RESOURCE_STATIC_FALLBACK==='1') {
    const response=await env.ASSETS.fetch(request),r=new Response(response.body,response);r.headers.set('X-Resource-Storage','static-fallback');return r;
  }
  return new Response('Not found',{status:404,headers:{'Cache-Control':'no-store'}});
}
export async function servePublicResource(request,env) {
  const key=publicKey(new URL(request.url).pathname);if(!key)return new Response('Not found',{status:404});
  if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
  if(!env.PUBLIC_UPLOADS)return env.ASSETS?env.ASSETS.fetch(request):json({error:'RESOURCE_STORAGE_NOT_CONFIGURED'},503);
  const metadata=await env.PUBLIC_UPLOADS.head(key);if(!metadata)return fallback(request,env,key);
  const headers=metadataHeaders(metadata,key),tag=request.headers.get('If-None-Match');
  if(tag&&(tag==='*'||tag.split(',').some(v=>v.trim().replace(/^W\//,'')===metadata.httpEtag))) {headers.delete('Content-Length');return new Response(null,{status:304,headers});}
  if(!tag&&request.headers.get('If-Modified-Since')&&Math.floor(metadata.uploaded.getTime()/1000)<=Math.floor(Date.parse(request.headers.get('If-Modified-Since'))/1000)){headers.delete('Content-Length');return new Response(null,{status:304,headers});}
  if(request.method==='HEAD')return new Response(null,{headers});
  const ifRange=request.headers.get('If-Range');
  const useRange=!ifRange||ifRange===metadata.httpEtag||Date.parse(ifRange)>=Math.floor(metadata.uploaded.getTime()/1000)*1000;
  const range=useRange?byteRange(request.headers.get('Range'),metadata.size):null;
  if(range===false){headers.set('Content-Range','bytes */'+metadata.size);headers.set('Content-Length','0');return new Response(null,{status:416,headers});}
  const object=await env.PUBLIC_UPLOADS.get(key,{onlyIf:{etagMatches:metadata.etag},...(range?{range}:{})});
  if(!object?.body)return json({error:'RESOURCE_CHANGED_RETRY'},503);
  if(range){headers.set('Content-Range',`bytes ${range.offset}-${range.offset+range.length-1}/${metadata.size}`);headers.set('Content-Length',String(range.length));}
  return new Response(object.body,{status:range?206:200,headers});
}
async function readBounded(stream,max) {
  const reader=stream?.getReader();if(!reader)throw Error('EMPTY_BODY');const chunks=[];let length=0;
  try {while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>max){await reader.cancel();throw Error('INPUT_TOO_LARGE');}chunks.push(value);}}
  finally{reader.releaseLock();}
  const bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}return bytes;
}
async function boundedJson(response,max=2*1024*1024) {return JSON.parse(new TextDecoder().decode(await readBounded(response.body,max)));}
async function readFolderState(env) {
  const object=await env.PUBLIC_UPLOADS.get(FOLDER_STATE_KEY);
  if(!object)return {state:{schema:1,folders:[],assignments:{}},revision:'none'};
  const state=await boundedJson(object);
  if(state.names!==undefined&&(!state.names||typeof state.names!=='object'||Array.isArray(state.names)||Object.keys(state.names).length>10000||Object.entries(state.names).some(([key,name])=>!publicKey(publicUrl(key))||resourceName(name)!==name)))throw Error('INVALID_FOLDER_STATE');
  if(state.schema!==1||!Array.isArray(state.folders)||state.folders.length>2000||state.folders.some(f=>!f||folderPath(f)!==f)||!state.assignments||typeof state.assignments!=='object'||Array.isArray(state.assignments)||Object.keys(state.assignments).length>10000||Object.entries(state.assignments).some(([key,f])=>!publicKey(publicUrl(key))||folderPath(f)!==f))throw Error('INVALID_FOLDER_STATE');
  return {state,revision:object.etag};
}
async function writeFolderState(env,state,revision) {
  const content=JSON.stringify({...state,nonce:crypto.randomUUID()});
  if(new TextEncoder().encode(content).length>2*1024*1024)throw Error('FOLDER_LIMIT');
  const result=await env.PUBLIC_UPLOADS.put(FOLDER_STATE_KEY,content,{onlyIf:revision==='none'?{etagDoesNotMatch:'*'}:{etagMatches:revision},httpMetadata:{contentType:'application/json',cacheControl:'no-store'}});
  if(!result)throw Error('FOLDER_CHANGED');return result.etag;
}
function writeCatalogCache(env,body,ctx) {
  const task=env.PUBLIC_UPLOADS.put(CATALOG_CACHE_KEY,body,{httpMetadata:{contentType:'application/json',cacheControl:'no-store'}}).catch(()=>{});
  if(ctx?.waitUntil){ctx.waitUntil(task);return;}
  return task;
}
async function invalidateCatalogCache(env) {
  await env.PUBLIC_UPLOADS.delete(CATALOG_CACHE_KEY);
}
function mapCatalogObject(object,original) {
  const key=object.key;
  if(!isPublicObjectKey(key))return null;
  const seed=original?.get(key),match=seed&&seed.bytes===object.size&&seed.md5===object.etag;
  const meta=object.customMetadata;
  const contentType=object.httpMetadata?.contentType||'application/octet-stream';
  const uploadFolder=key.startsWith('cms/')&&typeof meta?.uploadFolder==='string'?folderPath(meta.uploadFolder):null;
  const item={key,path:publicUrl(key),bytes:object.size,sha256:meta?.sha256||(match?seed.sha256:undefined),contentType,width:Number(meta?.width)||(match?seed.width:undefined),height:Number(meta?.height)||(match?seed.height:undefined),image:contentType.startsWith('image/'),pdf:key.length>=4&&(key.endsWith('.pdf')||key.endsWith('.PDF')||key.toLowerCase().endsWith('.pdf')),etag:object.etag,uploaded:object.uploaded.toISOString(),duplicates:[]};
  if(uploadFolder!==null)item.uploadFolder=uploadFolder;
  return item;
}
async function listFolderFiles(env) {
  let cursor;const files=[];
  do {
    const page=await env.PUBLIC_UPLOADS.list({limit:1000,cursor,include:['customMetadata']});
    for(const object of page.objects){
      const key=object.key;
      if(!isPublicObjectKey(key))continue;
      const meta=object.customMetadata;
      const uploadFolder=key.startsWith('cms/')&&typeof meta?.uploadFolder==='string'?folderPath(meta.uploadFolder):null;
      files.push(uploadFolder!==null?{key,uploadFolder}:{key});
    }
    if(files.length>10000)throw Error('CATALOG_TOO_LARGE');
    if(!page.truncated)break;
    if(!page.cursor||page.cursor===cursor)throw Error('CATALOG_PAGINATION_FAILED');cursor=page.cursor;
  }while(true);
  return files;
}
export async function resourceCatalogPage(env,{cursor,limit=500}={},folderState) {
  const pageSize=Math.max(1,Math.min(500,Number(limit)||500));
  const [initialObject,folderSnapshot,page]=await Promise.all([
    env.PUBLIC_UPLOADS.get('.catalog/initial.json'),
    folderState?Promise.resolve(folderState):readFolderState(env),
    env.PUBLIC_UPLOADS.list({limit:pageSize,...(cursor?{cursor}:{}),include:['httpMetadata','customMetadata']}),
  ]);
  const initial=initialObject?await boundedJson(initialObject):{files:[]};
  const original=initial.files.length?new Map(initial.files.map(f=>[f.key,f])):null;
  const files=[];
  for(const object of page.objects){const item=mapCatalogObject(object,original);if(item)files.push(item);}
  const layout=folderLayout(files,folderSnapshot.state);
  return {schema:1,storage:'r2',paged:true,generatedAt:new Date().toISOString(),folderRevision:folderSnapshot.revision,folders:layout.folders,files:layout.files,truncated:!!page.truncated,...(page.truncated&&page.cursor?{cursor:page.cursor}:{})};
}
export async function resourceCatalog(env,folderState) {
  const initialObject=await env.PUBLIC_UPLOADS.get('.catalog/initial.json');
  const initial=initialObject?await boundedJson(initialObject):{files:[]};
  const original=initial.files.length?new Map(initial.files.map(f=>[f.key,f])):null;
  let cursor;const files=[];
  do {
    const page=await env.PUBLIC_UPLOADS.list({limit:1000,cursor,include:['httpMetadata','customMetadata']});
    for(const object of page.objects){const item=mapCatalogObject(object,original);if(item)files.push(item);}
    if(files.length>10000)throw Error('CATALOG_TOO_LARGE');
    if(!page.truncated)break;
    if(!page.cursor||page.cursor===cursor)throw Error('CATALOG_PAGINATION_FAILED');cursor=page.cursor;
  }while(true);
  const groups=new Map();
  for(const f of files){if(!f.sha256)continue;const list=groups.get(f.sha256);if(list)list.push(f.path);else groups.set(f.sha256,[f.path]);}
  for(const f of files){if(!f.sha256)continue;const list=groups.get(f.sha256);if(list.length>1)f.duplicates=list.filter(p=>p!==f.path);}
  const {state,revision}=folderState||await readFolderState(env);
  const layout=folderLayout(files,state);
  return {schema:1,storage:'r2',generatedAt:new Date().toISOString(),folderRevision:revision,folders:layout.folders,files:layout.files};
}
const IMAGE_EXTS=new Set(['png','jpg','jpeg','gif','webp','avif']);
function detectImageExtension(bytes) {
  if(bytes.length>=4&&bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71)return 'png';
  if(bytes.length>=3&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return 'jpg';
  const start=new TextDecoder().decode(bytes.slice(0,16));
  if(/^GIF8[79]a/.test(start))return 'gif';
  if(start.startsWith('RIFF')&&start.slice(8,12)==='WEBP')return 'webp';
  if(start.slice(4,8)==='ftyp'&&/avif|avis/.test(start.slice(8)))return 'avif';
  return null;
}
function fileSignature(bytes,extension) {
  const start=new TextDecoder().decode(bytes.slice(0,16));
  if(extension==='pdf')return start.startsWith('%PDF-');
  if(extension==='png')return bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71;
  if(['jpg','jpeg'].includes(extension))return bytes[0]===255&&bytes[1]===216&&bytes[2]===255;
  if(extension==='gif')return /^GIF8[79]a/.test(start);
  if(extension==='webp')return start.startsWith('RIFF')&&start.slice(8,12)==='WEBP';
  if(extension==='avif')return start.slice(4,8)==='ftyp'&&/avif|avis/.test(start.slice(8));
  if(extension==='zip')return bytes[0]===80&&bytes[1]===75;
  if(extension==='gz')return bytes[0]===31&&bytes[1]===139;
  if(extension==='mp4')return start.slice(4,8)==='ftyp';
  if(extension==='mp3')return start.startsWith('ID3')||bytes[0]===255&&(bytes[1]&224)===224;
  if(extension==='wav')return start.startsWith('RIFF')&&start.slice(8,12)==='WAVE';
  if(extension==='ogg')return start.startsWith('OggS');
  return extension==='txt'&&!bytes.includes(0);
}
async function authenticated(request,env,accounts,ctx) {
  const url=new URL('/ns/api/accounts',env.SITE_ORIGIN);
  const probe=new Request(url,{headers:{Cookie:request.headers.get('Cookie')||''}});
  const response=await accounts.fetch(probe,env,ctx);return response.status===200;
}
const UPLOAD_REF_RE=/\/uploads\/[^\s"()<>\[\]\\]+/g;
const EXT_END_RE=/\.(?:png|jpe?g|gif|webp|avif|pdf|mp3|mp4|ogg|wav|zip|gz|txt)(?=[\s"'()<>\[\]\\?#]|$)/gi;
function decodePercent(value) {
  if(!value.includes('%'))return value;
  return value.replace(/(?:%[a-f0-9]{2})+/gi,part=>{try{return decodeURIComponent(part);}catch{return part;}});
}
function extractReferenceTokens(raw) {
  let text=raw.includes('\\u')?raw.replace(/\\u([a-f0-9]{4})/gi,(_,code)=>String.fromCharCode(parseInt(code,16))):raw;
  const hasUpload=text.includes('/uploads/');
  EXT_END_RE.lastIndex=0;
  if(!hasUpload&&!EXT_END_RE.test(text))return [];
  const seen=new Set();
  if(hasUpload){
    for(const match of text.matchAll(UPLOAD_REF_RE)){
      const tok=decodePercent(match[0]).replace(/[?#].*$/,'').replace(/'+$/,'');
      if(!tok)continue;
      seen.add(tok);
      const slash=tok.lastIndexOf('/');
      if(slash>=0&&slash+1<tok.length)seen.add(tok.slice(slash+1));
    }
  }
  const decoded=decodePercent(text);
  EXT_END_RE.lastIndex=0;
  for(const match of decoded.matchAll(EXT_END_RE)){
    let end=match.index+match[0].length,start=match.index;
    while(start>0){const ch=decoded.charCodeAt(start-1);if(ch<=32||ch===34||ch===40||ch===41||ch===47||ch===60||ch===62||ch===91||ch===92||ch===93)break;start--;}
    if(start<match.index){
      const tok=decoded.slice(start,end).replace(/^'+/,'');
      if(tok)seen.add(tok);
    }
  }
  return [...seen];
}
function referencesFromIndex(key,index) {
  const path='/uploads/'+key,slash=key.lastIndexOf('/'),name=slash<0?key:key.slice(slash+1);
  const a=index.refs[path],b=index.refs[name];
  if(!a&&!b)return [];
  const ids=new Set();
  if(a)for(const id of a)ids.add(id);
  if(b)for(const id of b)ids.add(id);
  return [...ids].map(id=>({file:index.files[id]}));
}
async function githubHead(env,fetcher,token) {
  const repo=env.RESOURCE_REPOSITORY,branch=env.RESOURCE_BRANCH;
  if(!/^[\w.-]+\/[\w.-]+$/.test(repo||'')||!branch)throw Error('REFERENCE_SOURCE_NOT_CONFIGURED');
  if(!token||token.length>512)throw Error('REFERENCE_TOKEN_REQUIRED');
  const base='https://api.github.com/repos/'+repo;
  const r=await fetcher(base+'/git/ref/heads/'+branch,{headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','User-Agent':'Blog-Resources'},signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw Error('REFERENCE_SOURCE_UNAVAILABLE');
  const commit=(await boundedJson(r)).object.sha;
  if(!/^[a-f0-9]{40}$/.test(commit))throw Error('INVALID_REFERENCE_COMMIT');
  return {repo,base,commit};
}
async function scanReferenceBatch(env,fetcher,token,{commit:requestedCommit='',offset=0,limit=60}={},ctx) {
  const {repo,base,commit:headCommit}=await githubHead(env,fetcher,token);
  const commit=requestedCommit&&/^[a-f0-9]{40}$/.test(requestedCommit)?requestedCommit:headCommit;
  if(commit!==headCommit)throw Error('REFERENCE_SOURCE_CHANGED');
  const cacheKey='.catalog/refs-v2-'+commit+'.json';
  const cached=await env.PUBLIC_UPLOADS.get(cacheKey);
  if(cached?.body)return {commit,done:true,cached:true,index:await boundedJson(cached,8*1024*1024)};
  const treeResponse=await fetcher(base+'/git/trees/'+commit+'?recursive=1',{headers:{Authorization:'Bearer '+token,'User-Agent':'Blog-Resources'},signal:AbortSignal.timeout(20000)});
  if(!treeResponse.ok)throw Error('REFERENCE_SOURCE_UNAVAILABLE');
  const tree=await boundedJson(treeResponse,4*1024*1024);
  if(tree.truncated)throw Error('REFERENCE_TREE_TRUNCATED');
  const entries=tree.tree.filter(f=>f.type==='blob'&&(f.path.startsWith('content/')||/^(app|lib)\/.*\.(tsx?|jsx?|css|json)$/.test(f.path)||f.path==='public/sveltia/config.yml'));
  if(entries.length>1000)throw Error('REFERENCE_SCAN_TOO_LARGE');
  const step=Math.max(1,Math.min(80,Number(limit)||60));
  const start=Math.max(0,Math.min(entries.length,Number(offset)||0));
  const batch=entries.slice(start,start+step);
  const [owner,name]=repo.split('/');
  const partFiles=[],partRefs={};
  if(batch.length){
    const fields=batch.map((f,i)=>`b${i}:object(expression:${JSON.stringify(commit+':'+f.path)}){... on Blob{text isBinary byteSize}}`).join(' ');
    const response=await fetcher('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','User-Agent':'Blog-Resources'},body:JSON.stringify({query:`query{repository(owner:${JSON.stringify(owner)},name:${JSON.stringify(name)}){${fields}}}`}),signal:AbortSignal.timeout(30000)});
    if(!response.ok)throw Error('REFERENCE_CONTENT_UNAVAILABLE');
    const data=await boundedJson(response,8*1024*1024);
    if(data.errors||!data.data?.repository)throw Error('REFERENCE_CONTENT_UNAVAILABLE');
    for(const [i,file] of batch.entries()){
      const blob=data.data.repository['b'+i];
      if(!blob||blob.isBinary||blob.byteSize>2*1024*1024||typeof blob.text!=='string')throw Error('REFERENCE_CONTENT_UNAVAILABLE');
      const tokens=extractReferenceTokens(blob.text);
      if(!tokens.length)continue;
      const idx=partFiles.length;
      partFiles.push(file.path);
      for(const tok of tokens){(partRefs[tok]||(partRefs[tok]=[])).push(idx);}
    }
  }
  const partKey=`.catalog/refs-part-${commit}-${String(start).padStart(6,'0')}.json`;
  const nextOffset=start+batch.length;
  if(nextOffset<entries.length){
    await env.PUBLIC_UPLOADS.put(partKey,JSON.stringify({files:partFiles,refs:partRefs}),{httpMetadata:{contentType:'application/json',cacheControl:'no-store'}});
    return {commit,done:false,nextOffset,total:entries.length};
  }
  if((await githubHead(env,fetcher,token)).commit!==commit)throw Error('REFERENCE_SOURCE_CHANGED');
  const prefix=`.catalog/refs-part-${commit}-`;
  const listed=await env.PUBLIC_UPLOADS.list({prefix,limit:100});
  const partKeys=listed.objects.map(o=>o.key).filter(k=>k!==partKey).sort();
  const allFiles=[],mergedRefs={};
  const mergePart=part=>{
    const baseIdx=allFiles.length;
    allFiles.push(...part.files);
    for(const [tok,ids] of Object.entries(part.refs)){
      const target=mergedRefs[tok]||(mergedRefs[tok]=[]);
      for(const id of ids)target.push(baseIdx+id);
    }
  };
  for(const key of partKeys){
    const obj=await env.PUBLIC_UPLOADS.get(key);
    if(obj?.body)mergePart(await boundedJson(obj,4*1024*1024));
  }
  mergePart({files:partFiles,refs:partRefs});
  const index={schema:1,commit,files:allFiles,refs:mergedRefs};
  await env.PUBLIC_UPLOADS.put(cacheKey,JSON.stringify(index),{httpMetadata:{contentType:'application/json',cacheControl:'no-store'}});
  const cleanup=Promise.all(partKeys.map(key=>env.PUBLIC_UPLOADS.delete(key))).catch(()=>{});
  if(ctx?.waitUntil)ctx.waitUntil(cleanup);else await cleanup;
  return {commit,done:true,total:entries.length,index};
}
export async function scanReferences(env,fetcher=fetch,token='') {
  const {repo,base,commit}=await githubHead(env,fetcher,token);
  const treeResponse=await fetcher(base+'/git/trees/'+commit+'?recursive=1',{headers:{Authorization:'Bearer '+token,'User-Agent':'Blog-Resources'},signal:AbortSignal.timeout(20000)});
  if(!treeResponse.ok)throw Error('REFERENCE_SOURCE_UNAVAILABLE');const tree=await boundedJson(treeResponse,4*1024*1024);
  if(tree.truncated)throw Error('REFERENCE_TREE_TRUNCATED');
  const entries=tree.tree.filter(f=>f.type==='blob'&&(f.path.startsWith('content/')||/^(app|lib)\/.*\.(tsx?|jsx?|css|json)$/.test(f.path)||f.path==='public/sveltia/config.yml'));
  if(entries.length>1000)throw Error('REFERENCE_SCAN_TOO_LARGE');const texts=[];const [owner,name]=repo.split('/');
  // Fetch immutable blobs in batches, staying below the Worker subrequest limit.
  for(let offset=0;offset<entries.length;offset+=100) {
    const batch=entries.slice(offset,offset+100);
    const fields=batch.map((f,i)=>`b${i}:object(expression:${JSON.stringify(commit+':'+f.path)}){... on Blob{text isBinary byteSize}}`).join(' ');
    const response=await fetcher('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','User-Agent':'Blog-Resources'},body:JSON.stringify({query:`query{repository(owner:${JSON.stringify(owner)},name:${JSON.stringify(name)}){${fields}}}`}),signal:AbortSignal.timeout(30000)});
    if(!response.ok)throw Error('REFERENCE_CONTENT_UNAVAILABLE');const data=await boundedJson(response,8*1024*1024);
    if(data.errors||!data.data?.repository)throw Error('REFERENCE_CONTENT_UNAVAILABLE');
    for(const [i,file] of batch.entries()){const blob=data.data.repository['b'+i];if(!blob||blob.isBinary||blob.byteSize>2*1024*1024||typeof blob.text!=='string')throw Error('REFERENCE_CONTENT_UNAVAILABLE');let text=blob.text.replace(/\\u([a-f0-9]{4})/gi,(_,code)=>String.fromCharCode(parseInt(code,16))).replace(/(?:%[a-f0-9]{2})+/gi,value=>{try{return decodeURIComponent(value);}catch{return value;}});texts.push({file:file.path,text});}
  }
  if((await githubHead(env,fetcher,token)).commit!==commit)throw Error('REFERENCE_SOURCE_CHANGED');
  return {commit,texts};
}
export function referencesFor(key,snapshot) {
  const path='/uploads/'+key,name=key.split('/').pop();
  return snapshot.texts.filter(f=>f.text.includes(path)||f.text.includes(name)).map(f=>({file:f.file}));
}
export async function resourceAdminRoute(request,env,ctx,accounts,fetcher=fetch) {
  if(!env.PUBLIC_UPLOADS)return json({error:'RESOURCE_STORAGE_NOT_CONFIGURED'},503);
  const url=new URL(request.url),path=url.pathname.slice(ROOT.length);
  if(path==='/catalog'&&request.method==='GET') {
    if(url.searchParams.get('paged')==='1') {
      const cursor=url.searchParams.get('cursor')||undefined;
      const limit=Number(url.searchParams.get('limit'))||500;
      return json(await resourceCatalogPage(env,{cursor,limit}));
    }
    const cached=await env.PUBLIC_UPLOADS.get(CATALOG_CACHE_KEY);
    if(cached?.body)return catalogResponse(cached.body,'hit');
    const body=JSON.stringify(await resourceCatalog(env));
    await writeCatalogCache(env,body,ctx);
    return catalogResponse(body,'miss');
  }
  if(!['GET','POST','PUT'].includes(request.method))return json({error:'METHOD_NOT_ALLOWED'},405);
  if(request.method!=='GET'&&(request.headers.get('Origin')!==env.SITE_ORIGIN||request.headers.get('X-Gaming-Admin')!=='1'))return json({error:'INVALID_ORIGIN'},403);
  if(!await authenticated(request,env,accounts,ctx))return json({error:'ADMIN_LOGIN_REQUIRED'},401);
  try {
    if(path==='/folders'&&request.method==='POST') {
      const input=await boundedJson(request,128*1024),snapshot=await readFolderState(env);
      if(typeof input.revision!=='string'||input.revision!==snapshot.revision)return json({error:'FOLDER_CHANGED'},409);
      if(url.searchParams.get('compact')==='1') {
        const files=await listFolderFiles(env),next=planFolders(input,files,snapshot.state);
        const revision=await writeFolderState(env,next,snapshot.revision);
        await invalidateCatalogCache(env);
        return json({schema:1,folderRevision:revision,folders:folderLayout(files,next).folders});
      }
      const catalog=await resourceCatalog(env,snapshot),next=planFolders(input,catalog.files,snapshot.state);
      const revision=await writeFolderState(env,next,snapshot.revision);
      const body=JSON.stringify({...catalog,folderRevision:revision,...folderLayout(catalog.files,next)});
      await writeCatalogCache(env,body,ctx);
      return catalogResponse(body,'refresh');
    }
    if(path==='/references'&&request.method==='GET') {
      if(url.searchParams.get('paged')==='1') {
        const result=await scanReferenceBatch(env,fetcher,request.headers.get('X-GitHub-Read-Token'),{commit:url.searchParams.get('commit')||'',offset:Number(url.searchParams.get('offset'))||0,limit:Number(url.searchParams.get('limit'))||60},ctx);
        return json(result);
      }
      const [catalog,snapshot]=await Promise.all([resourceCatalog(env),scanReferences(env,fetcher,request.headers.get('X-GitHub-Read-Token'))]);
      return json({...catalog,commit:snapshot.commit,files:catalog.files.map(f=>({...f,references:referencesFor(f.key,snapshot)}))});
    }
    if(path==='/upload'&&request.method==='PUT') {
      const target=url.searchParams.get('folder'),folder=target===null?null:folderPath(target);
      const scoped=url.searchParams.get('destination')==='entry';let folderSnapshot;
      if(scoped&&!folder)return json({error:'INVALID_FOLDER'},400);
      if(!scoped&&target!==null){if(folder===null)return json({error:'INVALID_FOLDER'},400);folderSnapshot=await readFolderState(env);if(folder&&!folderSnapshot.state.folders.includes(folder)){const catalog=await resourceCatalog(env,folderSnapshot);if(!catalog.folders.includes(folder))return json({error:'FOLDER_NOT_FOUND'},409);}}
      if(Number(request.headers.get('Content-Length'))>MAX_UPLOAD)return json({error:'INPUT_TOO_LARGE'},413);
      const cleanRaw=String(url.searchParams.get('name')||'').normalize('NFC').replace(/[\\/:*?"<>|#\x00-\x1f\x7f]/g,'_').replace(/^\.+/,'_');
      const dot=cleanRaw.lastIndexOf('.');
      let extension=dot>0?cleanRaw.slice(dot+1).toLowerCase():'';
      let stem=dot>0?cleanRaw.slice(0,dot):cleanRaw;
      if(!types[extension]||!stem)return json({error:'INVALID_FILE_TYPE'},400);
      const bytes=await readBounded(request.body,MAX_UPLOAD);
      if(!bytes.length)return json({error:'INVALID_FILE_TYPE'},400);
      if(!fileSignature(bytes,extension)){
        const detected=IMAGE_EXTS.has(extension)?detectImageExtension(bytes):null;
        if(!detected)return json({error:'INVALID_FILE_TYPE'},400);
        extension=detected;
      }
      const name=stem.slice(0,Math.max(1,150-extension.length-1))+'.'+extension;
      const digest=await crypto.subtle.digest('SHA-256',bytes),sha256=hex(digest);
      // A folder-specific key makes upload + initial placement one R2 write.
      // Identical files in different destinations never move an existing asset.
      const namespace=scoped?hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(folder)))+'/':'';
      const base='cms/'+sha256+'/'+namespace;
      let key=base+name;
      if(scoped){
        const {state}=await readFolderState(env);
        if(Object.hasOwn(state.assignments,key)&&state.assignments[key]!==folder)key=base+crypto.randomUUID()+'/'+name;
      }
      const width=Number(request.headers.get('X-Image-Width')),height=Number(request.headers.get('X-Image-Height'));
      const dimensions=Number.isInteger(width)&&Number.isInteger(height)&&width>0&&height>0&&width<=50000&&height<=50000?{width:String(width),height:String(height)}:{};
      const object=await env.PUBLIC_UPLOADS.put(key,bytes,{onlyIf:{etagDoesNotMatch:'*'},sha256:digest,httpMetadata:{contentType:types[extension]},customMetadata:{sha256,name,...dimensions,...(scoped?{uploadFolder:folder}:{})}});
      if(!object&&!(await env.PUBLIC_UPLOADS.head(key)))throw Error('UPLOAD_CONFLICT');
      // A duplicate upload reuses its existing location; moving it is explicit.
      let folderWarning;
      if(object&&!scoped&&target!==null)try{const state={...folderSnapshot.state,assignments:{...folderSnapshot.state.assignments,[key]:folder}};await writeFolderState(env,state,folderSnapshot.revision);}catch(error){if(error.message!=='FOLDER_CHANGED')throw error;folderWarning='FOLDER_CHANGED';}
      await env.PUBLIC_UPLOADS.delete('.deleted/'+key);
      if(object)await invalidateCatalogCache(env);
      return json({key,path:publicUrl(key),bytes:bytes.length,sha256,contentType:types[extension],reused:!object,folderWarning,...(scoped?{folder}:{}),...dimensions});
    }
    if((path==='/delete'||path==='/recycle-screenshot')&&request.method==='POST') {
      const direct=path==='/recycle-screenshot';
      const input=await boundedJson(request,8192),key=publicKey(publicUrl(String(input.key||'')));
      if(!key||!/^[a-f0-9]{64}$/.test(input.sha256||'')||(!direct&&!/^[a-f0-9]{40}$/.test(input.commit||'')))return json({error:'INVALID_INPUT'},400);
      let file,commit;
      if(direct){
        file=await env.PUBLIC_UPLOADS.head(key);
        const folder=folderPath(file?.customMetadata?.uploadFolder);
        if(!key.startsWith('cms/')||!folder?.startsWith('Game Dossiers/')||!/^image\//.test(file?.httpMetadata?.contentType||''))
          return json({error:'NOT_DOSSIER_SCREENSHOT'},409);
        if(file.customMetadata.sha256!==input.sha256)return json({error:'RESOURCE_CHANGED'},409);
      }else{
        const token=request.headers.get('X-GitHub-Read-Token');
        const [head,cachedIndexObj]=await Promise.all([env.PUBLIC_UPLOADS.head(key),env.PUBLIC_UPLOADS.get('.catalog/refs-v2-'+input.commit+'.json')]);
        if(cachedIndexObj?.body){
          const {commit:headCommit}=await githubHead(env,fetcher,token);
          if(headCommit!==input.commit)return json({error:'REFERENCE_SOURCE_CHANGED'},409);
          const index=await boundedJson(cachedIndexObj,8*1024*1024);
          if(referencesFromIndex(key,index).length)return json({error:'RESOURCE_REFERENCED'},409);
          commit=headCommit;
        }else{
          const snapshot=await scanReferences(env,fetcher,token);
          if(snapshot.commit!==input.commit)return json({error:'REFERENCE_SOURCE_CHANGED'},409);
          if(referencesFor(key,snapshot).length)return json({error:'RESOURCE_REFERENCED'},409);
          commit=snapshot.commit;
        }
        let fileSha=head?.customMetadata?.sha256;
        if(head&&!fileSha){
          const initialObject=await env.PUBLIC_UPLOADS.get('.catalog/initial.json');
          const initial=initialObject?await boundedJson(initialObject):{files:[]};
          const seed=initial.files.find(f=>f.key===key&&f.bytes===head.size&&f.md5===head.etag);
          fileSha=seed?.sha256;
        }
        if(!head||fileSha!==input.sha256)return json({error:'RESOURCE_CHANGED'},409);
        file=head;
      }
      const object=await env.PUBLIC_UPLOADS.get(key,{onlyIf:{etagMatches:file.etag}});if(!object?.body)return json({error:'RESOURCE_CHANGED'},409);
      const trashKey='.trash/'+new Date().toISOString().replace(/[:.]/g,'-')+'/'+key;
      await env.PUBLIC_UPLOADS.put(trashKey,object.body,{httpMetadata:object.httpMetadata,customMetadata:{...object.customMetadata,originalKey:key,sha256:input.sha256}});
      await env.PUBLIC_UPLOADS.put('.deleted/'+key,JSON.stringify({trashKey,commit}),{httpMetadata:{contentType:'application/json'}});
      await env.PUBLIC_UPLOADS.delete(key);await invalidateCatalogCache(env);return json({status:'archived',key,trashKey});
    }
    if(path==='/restore'&&request.method==='POST') {
      const input=await boundedJson(request,8192),key=publicKey(publicUrl(String(input.key||'')));
      if(!key||!String(input.trashKey).startsWith('.trash/'))return json({error:'INVALID_INPUT'},400);
      const backup=await env.PUBLIC_UPLOADS.get(input.trashKey);
      if(!backup?.body||backup.customMetadata.originalKey!==key)return json({error:'BACKUP_NOT_FOUND'},404);
      const restored=await env.PUBLIC_UPLOADS.put(key,backup.body,{onlyIf:{etagDoesNotMatch:'*'},httpMetadata:backup.httpMetadata,customMetadata:backup.customMetadata});
      if(!restored)return json({error:'RESTORE_CONFLICT'},409);
      await env.PUBLIC_UPLOADS.delete('.deleted/'+key);await invalidateCatalogCache(env);return json({status:'restored',key,path:publicUrl(key)});
    }
    return json({error:'NOT_FOUND'},404);
  }catch(error){const conflicts=new Set(['FOLDER_CHANGED','FOLDER_EXISTS','FOLDER_NOT_FOUND','FOLDER_NOT_EMPTY','RESOURCE_CHANGED','RESOURCE_NAME_EXISTS']),invalid=new Set(['INVALID_FOLDER','INVALID_SELECTION','INVALID_FOLDER_ACTION','FOLDER_LIMIT','INVALID_RESOURCE_NAME','RESOURCE_EXTENSION_CHANGED']);const codes=new Set(['INPUT_TOO_LARGE','EMPTY_BODY','UPLOAD_CONFLICT','REFERENCE_TOKEN_REQUIRED','REFERENCE_SOURCE_NOT_CONFIGURED','REFERENCE_SOURCE_UNAVAILABLE','INVALID_REFERENCE_COMMIT','REFERENCE_TREE_TRUNCATED','REFERENCE_SCAN_TOO_LARGE','REFERENCE_CONTENT_UNAVAILABLE','REFERENCE_SOURCE_CHANGED',...conflicts,...invalid]);return json({error:codes.has(error.message)?error.message:'RESOURCE_OPERATION_FAILED'},error.message==='INPUT_TOO_LARGE'?413:conflicts.has(error.message)?409:invalid.has(error.message)?400:503);}
}
