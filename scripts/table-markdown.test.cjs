const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { patch, loadSource } = require('./build-sveltia.cjs');
const loadRuntime = require('./helpers/sveltia-test-runtime.cjs');

let original, fixed;
before(async () => {
  const source = await loadSource();
  original = loadRuntime(source);
  fixed = loadRuntime(patch(source));
});

function editor(api, markdown) {
  const transformers = [api.tableTransformer(), ...api.transformers];
  const nodes = [...new Set(transformers.flatMap(t => t.dependencies || []))];
  const ed = api.createEditor({ nodes, onError(error) { throw error; } });
  const update = action => ed.update(action, { discrete: true });
  update(() => api.importMarkdown(markdown, transformers));
  return {
    // states: header state per row, as set by the different paste sources.
    header(states) {
      update(() => api.root().getChildren().find(n => n.getType() === 'table').getChildren()
        .forEach((row, i) => row.getChildren().forEach(cell => cell.setHeaderStyles(states[i] ?? 0))));
    },
    save: () => ed.read(() => api.exportMarkdown(transformers)),
  };
}

const plain = '| 按键 | 功能 |\n| W / S | 前进 / 后退 |\n| C | 蹲 |';
const valid = '| 按键 | 功能 |\n| --- | --- |\n| W / S | 前进 / 后退 |\n| C | 蹲 |';

test('the unpatched editor drops the delimiter of a table without header cells', () => {
  assert.equal(editor(original, plain).save(), plain);
});

test('saving always writes one delimiter, after the first row', () => {
  assert.equal(editor(fixed, plain).save(), valid);
  assert.equal(editor(fixed, valid).save(), valid);
  // none, row, column (th scope=col), both, header cells in later rows
  for (const states of [[0], [1], [2], [3], [0, 1, 1], [1, 1, 1]]) {
    const context = editor(fixed, valid);
    context.header(states);
    assert.equal(context.save(), valid, `header states ${states}`);
  }
});

test('alignment and separate tables survive a round trip', () => {
  const aligned = '| A | B | C |\n| :--- | :---: | ---: |\n| 1 | 2 | 3 |';
  assert.equal(editor(fixed, aligned).save(), aligned);
  for (const markdown of [`${valid}\n\n${valid}`, `前文\n\n${valid}\n\n后文\n\n${valid}`]) {
    assert.equal(editor(fixed, markdown).save(), editor(original, markdown).save());
    assert.equal(editor(fixed, markdown).save(), markdown);
  }
});

test('every article table has a delimiter row', () => {
  for (const name of fs.readdirSync('content/posts').filter(name => name.endsWith('.md'))) {
    const lines = fs.readFileSync(`content/posts/${name}`, 'utf8').split(/\r?\n/);
    let fence = false;
    lines.forEach((line, i) => {
      if (/^\s*(```|~~~)/.test(line)) fence = !fence;
      if (fence || !/^\|.*\|\s*$/.test(line) || /^\|/.test(lines[i - 1] || '')) return;
      assert.match(lines[i + 1] || '', /^(\|\s*:?-+:?\s*)+\|\s*$/, `${name}:${i + 1}`);
    });
  }
});
