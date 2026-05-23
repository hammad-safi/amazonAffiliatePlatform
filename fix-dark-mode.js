const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory() && !file.includes('node_modules') && !file.includes('.next')) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
      results.push(file);
    }
  });
  return results;
}

const srcPath = 'c:/Users/Hammadullah/Downloads/stitch_electrostream_premium_affiliate_platform/selectrostream/src';
const files = walk(srcPath);

const replacements = [
  { from: /dark:text-inverse-on-surface/g, to: 'dark:text-white' },
  { from: /dark:hover:text-inverse-on-surface/g, to: 'dark:hover:text-white' },
  { from: /dark:text-surface-variant\/80/g, to: 'dark:text-zinc-400' },
  { from: /dark:text-surface-variant\/70/g, to: 'dark:text-zinc-500' },
  { from: /dark:text-surface-variant\/60/g, to: 'dark:text-zinc-500' },
  { from: /dark:text-surface-variant\/50/g, to: 'dark:text-zinc-500' },
  { from: /dark:text-surface-variant'/g, to: 'dark:text-zinc-400\'' },
  { from: /dark:text-surface-variant /g, to: 'dark:text-zinc-400 ' },
  { from: /dark:text-surface-variant\"/g, to: 'dark:text-zinc-400\"' },
  { from: /dark:placeholder:text-surface-variant/g, to: 'dark:placeholder:text-zinc-500' },
  { from: /dark:bg-inverse-surface\/80/g, to: 'dark:bg-zinc-950/80' },
  { from: /dark:bg-inverse-surface\/90/g, to: 'dark:bg-zinc-950/90' },
  { from: /dark:bg-inverse-surface'/g, to: 'dark:bg-zinc-950\'' },
  { from: /dark:bg-inverse-surface /g, to: 'dark:bg-zinc-950 ' },
  { from: /dark:bg-inverse-surface\"/g, to: 'dark:bg-zinc-950\"' }
];

let totalChanges = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  replacements.forEach(r => {
    content = content.replace(r.from, r.to);
  });
  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('FIXED: ' + file);
    totalChanges++;
  }
});

console.log('Total files changed: ' + totalChanges);
