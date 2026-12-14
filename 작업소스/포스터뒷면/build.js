// Applies text/layout replacements (optional JSON list) to back.src.html, then inlines assets into the deliverable HTML.
const fs = require('fs');
const path = require('path');
const dir = __dirname;
// Output goes to the project root (two folders up from 작업소스/포스터뒷면).
const out = path.join(dir, '..', '..', '수종_포스터_v2.0_뒷면.html');
let h = fs.readFileSync(path.join(dir, 'back.src.html'), 'utf8');
const repl = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : [];
for (const [a, b] of repl) {
  if (h.split(a).length !== 2) throw new Error('not found once: ' + a.slice(0, 60));
  h = h.replace(a, b);
}
fs.writeFileSync(path.join(dir, 'back.src.html'), h, 'utf8');
const assets = { infect: 'infect.jpg', severe: 'severe.jpg', dial: 'dial.jpg', rehab: 'rehab.jpg', logo: 'logo.png', qr: 'qr.png' };
for (const [k, f] of Object.entries(assets)) {
  const mime = f.endsWith('png') ? 'image/png' : 'image/jpeg';
  h = h.split('{{' + k + '}}').join('data:' + mime + ';base64,' + fs.readFileSync(path.join(dir, f)).toString('base64'));
}
fs.writeFileSync(out, h, 'utf8');
console.log('built', repl.length, 'replacements');
