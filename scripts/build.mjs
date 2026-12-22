// Checks the data, then writes the public site (index.html, entries/, assets/, sitemap.xml)
// and dist/single.html, a one-file copy where entries open inside the page. No dependencies.
import {readFileSync, writeFileSync, mkdirSync, rmSync, existsSync} from 'node:fs';
const SITE = 'https://btodder.github.io/eco-design-solutions/';
const at = p => new URL('../' + p, import.meta.url);
const read = p => readFileSync(at(p), 'utf8').trim();
const data = JSON.parse(read('data/entries.json'));
const shared = read('src/shared.js');
const {MATS, NOTES, READ, tileUrl, flatten, entryPage, esc, LOOK} = new Function(shared + '\nreturn {MATS, NOTES, READ, tileUrl, flatten, entryPage, esc, LOOK}')();

const all = flatten(data), titles = new Set(), ids = new Set(), problems = [];
all.forEach((e, i) => {
  if (e.n !== i + 1) problems.push(`Entry ${e.n} should be number ${i + 1}`);
  if (!e.t || !e.d) problems.push(`Entry ${e.n} needs a title and text`);
  if (!(e.m in MATS)) problems.push(`Entry ${e.n} has an unknown material: ${e.m}`);
  if (titles.has(e.t) || ids.has(e.id)) problems.push(`Entry ${e.n} repeats a title: ${e.t}`);
  if (!/^[a-z0-9-]+$/.test(e.id)) problems.push(`Entry ${e.n} needs a title that makes a plain link: ${e.id}`);
  if (!/^https:\/\//.test(e.src || '')) problems.push(`Entry ${e.n} needs a source, as an https link`);
  if (e.was && ids.has(e.was)) problems.push(`Entry ${e.n} has a former link that another entry uses: ${e.was}`);
  if (e.ph) {
    for (const k of ['file', 'shows', 'by', 'license', 'page']) if (!e.ph[k]) problems.push(`The photo of entry ${e.n} needs "${k}"`);
    for (const d of ['images/', 'images/small/']) if (!existsSync(at(d + e.ph.file))) problems.push(`Missing file: ${d}${e.ph.file}`);
  }
  if (e.buy) {
    if (!/^https:\/\//.test(e.buy.url || '') || !e.buy.seller) problems.push(`The purchase link of entry ${e.n} needs an https "url" and a "seller"`);
    if (/[?&](utm_|srsltid|gclid|ref=|tag=)/.test(e.buy.url)) problems.push(`The purchase link of entry ${e.n} carries tracking`);
  }
  titles.add(e.t); ids.add(e.id);
});
for (const m in MATS) if (!NOTES[m] || !READ[m]) problems.push(`Material ${m} needs a note and background reading in src/shared.js`);
if (data.length !== LOOK.length) problems.push(`There are ${data.length} sections but ${LOOK.length} looks in src/shared.js`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

const fill = (text, parts) => text.replace(/@@(\w+)@@/g, (_, k) => parts[k]);
const template = read('src/template.html'), style = read('src/style.css'), copy = read('src/copy.js');
const page = pages => fill(template, {STYLE: style, SCENE: read('src/scene.svg'),
  APP: [`const PAGES=${pages};`, shared, copy, read('src/app.js')].join('\n'),
  DATA: JSON.stringify(data).replace(/</g, '\\u003c').replace(/\},\{/g, '},\n{')}) + '\n';
mkdirSync(at('dist/'), {recursive: true});
writeFileSync(at('index.html'), page(true));
writeFileSync(at('dist/single.html'), page(false));

mkdirSync(at('assets/'), {recursive: true});
writeFileSync(at('assets/style.css'), style + `\n:root{${Object.keys(MATS).map(k => `--i-${k}:${tileUrl(k)}`).join(';\n')}}\n`);
writeFileSync(at('assets/entry.js'), `{\n${copy}\n${read('src/entry.js')}\n}\n`);
rmSync(at('entries/'), {recursive: true, force: true});
const shell = read('src/entry.html'), footer = template.match(/<footer[\s\S]*<\/footer>/)[0].replace('href="#top"', 'href="#"');
for (const e of all) {
  mkdirSync(at(`entries/${e.id}/`), {recursive: true});
  writeFileSync(at(`entries/${e.id}/index.html`), fill(shell, {TITLE: esc(e.t), TEXT: esc(e.d), URL: `${SITE}entries/${e.id}/`,
    WAS: e.was ? ` data-was="${esc(e.was)}"` : '', FOOTER: footer, PAGE: entryPage(e, all, '../../', x => `../${x.id}/`)}) + '\n');
}
// Send the address an entry had before it was retitled to its page
for (const e of all) if (e.was) {
  mkdirSync(at(`entries/${e.was}/`), {recursive: true});
  writeFileSync(at(`entries/${e.was}/index.html`), `<!DOCTYPE html>\n<html lang="en"><meta charset="utf-8"><title>${esc(e.t)}</title><meta http-equiv="refresh" content="0;url=../${e.id}/"><link rel="canonical" href="${SITE}entries/${e.id}/"><a href="../${e.id}/">${esc(e.t)}</a></html>\n`);
}
writeFileSync(at('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...all.map(e => `entries/${e.id}/`)].map(p => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built the main page, ${all.length} entry pages and dist/single.html`);
