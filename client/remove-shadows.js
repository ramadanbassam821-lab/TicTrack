const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

function removeShadows(filePath) {
  if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  // Match shadow, shadow-sm, shadow-md, shadow-lg, shadow-xl, shadow-2xl, shadow-inner, shadow-none, shadow-[...]
  // Also any shadow-color/opacity
  const original = content;
  content = content.replace(/(?:\b|\s)shadow(?:-(?:sm|md|lg|xl|2xl|inner|none|[a-z0-9]+(?:\/[0-9]+)?|\[[^\]]+\]))?(?=\s|"|'|`|$)/g, function(match, offset, string) {
    if (string[offset - 1] === '-' || string[offset - 1] === ':') return match; // skip text-shadow or hover:shadow (wait, hover:shadow should be removed too!)
    return '';
  });

  // Handle hover:shadow, dark:shadow etc
  content = content.replace(/\b(?:hover|focus|active|dark|group-hover|md|lg|xl|sm):shadow(?:-(?:sm|md|lg|xl|2xl|inner|none|[a-z0-9]+(?:\/[0-9]+)?|\[[^\]]+\]))?\b/g, '');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
  }
}

walkDir(path.join(__dirname, 'components'), removeShadows);
walkDir(path.join(__dirname, 'app'), removeShadows);
console.log('Done removing shadows.');
