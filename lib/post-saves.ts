import { execFileSync } from 'node:child_process';

/** Latest committed save per article slug, as epoch seconds. Every admin save is one commit. */
export function parseSaves(log: string): Map<string, number> {
  const saves = new Map<string, number>();
  let time = 0;
  for (const line of log.split(/\r?\n/)) {
    if (/^@\d+$/.test(line)) { time = Number(line.slice(1)); continue; }
    const slug = line.match(/^content\/posts\/([a-z0-9-]+)\.md$/)?.[1];
    if (slug && time > (saves.get(slug) || 0)) saves.set(slug, time);
  }
  return saves;
}

/** Without usable history, callers fall back to the dates recorded in each article. */
export function getPostSaves(): Map<string, number> {
  const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
  try {
    // A shallow clone would attribute every article to its oldest available commit.
    if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') return new Map();
    return parseSaves(git('log', '--format=@%ct', '--name-only', '--relative', '--', 'content/posts'));
  } catch {
    return new Map();
  }
}
