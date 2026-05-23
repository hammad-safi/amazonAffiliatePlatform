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
const files = walk('c:/Users/Hammadullah/Downloads/stitch_electrostream_premium_affiliate_platform/selectrostream/src');
let count = 0;
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let original = content;
  content = content.replace(/dark:text-inverse-on-surface/g, 'dark:text-white');
  content = content.replace(/dark:hover:text-inverse-on-surface/g, 'dark:hover:text-white');
  content = content.replace(/dark:text-surface-variant\/80/g, 'dark:text-zinc-400');
  content = content.replace(/dark:text-surface-variant\/70/g, 'dark:text-zinc-500');
  content = content.replace(/dark:text-surface-variant\/60/g, 'dark:text-zinc-500');
  content = content.replace(/dark:text-surface-variant\/50/g, 'dark:text-zinc-500');
  content = content.replace(/dark:text-surface-variant'/g, 'dark:text-zinc-400\'');
  content = content.replace(/dark:text-surface-variant /g, 'dark:text-zinc-400 ');
  content = content.replace(/dark:text-surface-variant\"/g, 'dark:text-zinc-400\"');
  content = content.replace(/dark:placeholder:text-surface-variant/g, 'dark:placeholder:text-zinc-500');
  content = content.replace(/dark:bg-inverse-surface\/80/g, 'dark:bg-zinc-950/80');
  content = content.replace(/dark:bg-inverse-surface\/90/g, 'dark:bg-zinc-950/90');
  content = content.replace(/dark:bg-inverse-surface'/g, 'dark:bg-zinc-950\'');
  content = content.replace(/dark:bg-inverse-surface /g, 'dark:bg-zinc-950 ');
  content = content.replace(/dark:bg-inverse-surface\"/g, 'dark:bg-zinc-950\"');
  if (content !== original) {
    fs.writeFileSync(f, content, 'utf8');
    console.log('Fixed: ' + f);
    count++;
  }
});
console.log('Total fixed: ' + count);
