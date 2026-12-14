// Replace the three 보호자님의 길 photo data URIs in place, leaving all other markup/CSS untouched.
const fs = require('fs');
const path = require('path');
const html = process.argv[2];
const dir = path.dirname(process.argv[1]);
let s = fs.readFileSync(html, 'utf8');
const items = [
  ['투석 중인 어르신의 어깨에 손을 얹고 눈을 맞추는 간호사', 'warm1.jpg'],
  ['접촉주의 표지가 붙은 격리실 앞에서 채혈 튜브를 확인하는 간호사', 'warm2.jpg'],
  ['이송 침대에 누운 어머니의 손을 잡은 보호자', 'warm3.jpg'],
];
for (const [alt, file] of items) {
  const re = new RegExp(`(<img alt="${alt}" src=")data:image/jpeg;base64,[A-Za-z0-9+/=]+(")`, 'g');
  const hits = s.match(re);
  if (!hits || hits.length !== 1) throw new Error(`expected one img for ${alt}, got ${hits ? hits.length : 0}`);
  const uri = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(dir, file)).toString('base64');
  s = s.replace(re, (_, a, b) => a + uri + b);
}
fs.writeFileSync(html, s, 'utf8');
console.log('swapped', s.length);
