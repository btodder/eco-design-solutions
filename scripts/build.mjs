// Checks the data, then joins src/ and data/ into one self-contained index.html. No dependencies.
import {readFileSync as r, writeFileSync} from 'node:fs';
const at = p => new URL('../' + p, import.meta.url);
const read = p => r(at(p), 'utf8').trim();
const MATERIALS = 'wood bamboo cork plants mycelium seaweed paper textiles plastics rubber metal glass earth energy systems'.split(' ');
const data = JSON.parse(read('data/entries.json'));
const titles = new Set(), problems = [];
let n = 0;
for (const s of data) for (const e of s.entries) {
  n++;
  if (e.n !== n) problems.push(`Entry ${e.n} should be number ${n}`);
  if (!e.title || !e.text) problems.push(`Entry ${e.n} needs a title and text`);
  if (!MATERIALS.includes(e.material)) problems.push(`Entry ${e.n} has an unknown material: ${e.material}`);
  if (titles.has(e.title)) problems.push(`Entry ${e.n} repeats a title: ${e.title}`);
  if (e.source && !/^https:\/\//.test(e.source)) problems.push(`Entry ${e.n} has a source that is not an https link`);
  titles.add(e.title);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
const parts = {STYLE: read('src/style.css'), SCENE: read('src/scene.svg'), APP: read('src/app.js'),
  DATA: JSON.stringify(data).replace(/</g, '\\u003c').replace(/\},\{/g, '},\n{')};
writeFileSync(at('index.html'), read('src/template.html').replace(/@@(\w+)@@/g, (_, k) => parts[k]) + '\n');
console.log(`Built index.html with ${n} entries in ${data.length} sections`);
