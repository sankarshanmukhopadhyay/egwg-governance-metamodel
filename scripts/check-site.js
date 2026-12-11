const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve('docs');
const files = [
  'index.html',
  'published/v1.0/specification/index.html',
  'published/v1.0/companion-guide/index.html',
  'published/v1.0/companion-guide/toip-stack.jpeg',
];
for (const file of files) {
  if (!fs.statSync(path.join(root, file)).size) throw new Error(`Missing or empty: ${file}`);
}
const landing = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const spec = fs.readFileSync(path.join(root, files[1]), 'utf8');
const guide = fs.readFileSync(path.join(root, files[2]), 'utf8');
for (const route of ['published/v1.0/specification/', 'published/v1.0/companion-guide/']) {
  if (!landing.includes(`href="${route}"`)) throw new Error(`Missing navigation: ${route}`);
}
if (!spec.includes('1. Primary Document') || !spec.includes('2. Controlled Documents')) throw new Error('Specification sections missing');
if (!guide.includes('8. Additional Resources') || !guide.includes('src="toip-stack.jpeg"')) throw new Error('Guide content or figure missing');
if (spec.includes('Specification DRAFT') || spec.includes('Example Markup in Markdown')) throw new Error('Draft or starter content in published v1');
console.log('Published documents, navigation, and figure are present.');
