// Checks the data, then writes the public site (index.html, entries/, assets/, sitemap.xml)
// and dist/single.html, a one-file copy where entries open inside the page. No dependencies.
import {readFileSync, writeFileSync, mkdirSync, rmSync, existsSync} from 'node:fs';
const SITE = 'https://btodder.github.io/eco-design-solutions/';
const at = p => new URL('../' + p, import.meta.url);
const read = p => readFileSync(at(p), 'utf8').trim();
const data = JSON.parse(read('data/entries.json'));
const shared = read('src/shared.js');
const {MATS, NOTES, READ, tileUrl, flatten, entryPage, beforePage, greenPage, esc, LOOK, entryStrip} = new Function(shared + '\nreturn {MATS, NOTES, READ, tileUrl, flatten, entryPage, beforePage, greenPage, esc, LOOK, entryStrip}')();

const all = flatten(data), titles = new Set(), ids = new Set(), problems = [];
all.forEach((e, i) => {
  if (e.n !== i + 1) problems.push(`Entry ${e.n} should be number ${i + 1}`);
  if (!e.t || !e.d) problems.push(`Entry ${e.n} needs a title and text`);
  if (!(e.m in MATS)) problems.push(`Entry ${e.n} has an unknown material: ${e.m}`);
  if (titles.has(e.t) || ids.has(e.id)) problems.push(`Entry ${e.n} repeats a title: ${e.t}`);
  if (!/^[a-z0-9-]+$/.test(e.id)) problems.push(`Entry ${e.n} needs a title that makes a plain link: ${e.id}`);
  if (!/^https:\/\//.test(e.src || '')) problems.push(`Entry ${e.n} needs a source, as an https link`);
  for (const w of e.was) if (ids.has(w)) problems.push(`Entry ${e.n} has a former link that another entry uses: ${w}`);
  if (!(e.why || '').trim()) problems.push(`Entry ${e.n} needs "why": its carbon figure or the reason it helps`);
  if (!['measured', 'likely', 'unproven'].includes(e.proof)) problems.push(`Entry ${e.n} needs "proof": measured, likely or unproven`);
  if (e.whySrc && !/^https:\/\//.test(e.whySrc)) problems.push(`Entry ${e.n} has a "whySrc" that is not an https link`);
  if (e.ph) {
    for (const k of e.ph.own ? ['file', 'shows'] : ['file', 'shows', 'by', 'page', ...e.ph.maker ? [] : ['license']]) if (!e.ph[k]) problems.push(`The photo of entry ${e.n} needs "${k}"`);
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
const about = read('src/about.html').replace('@@N@@', all.length);
const green = JSON.parse(read('data/greenwashing.json'));
const page = pages => fill(template, {N: all.length, STYLE: style, ABOUT: pages ? '' : about, ABOUTLINK: pages ? 'about/' : '#about', BEFORELINK: pages ? 'before/' : '#before', GREENLINK: pages ? 'greenwashing/' : '#greenwashing', NEWTAB: pages ? '' : ' target="_blank" rel="noopener"',
  APP: [`const PAGES=${pages},GREEN=${JSON.stringify(green).replace(/</g, '\\u003c')};`, shared, copy, read('src/app.js')].join('\n'),
  DATA: JSON.stringify(data).replace(/</g, '\\u003c').replace(/\},\{/g, '},\n{')}) + '\n';
mkdirSync(at('dist/'), {recursive: true});
writeFileSync(at('index.html'), page(true));
writeFileSync(at('dist/single.html'), page(false));

mkdirSync(at('assets/'), {recursive: true});
writeFileSync(at('assets/style.css'), style + `\n:root{${Object.keys(MATS).map(k => `--i-${k}:${tileUrl(k)}`).join(';\n')}}\n`);
writeFileSync(at('assets/entry.js'), `{\n${copy}\n${read('src/entry.js')}\n}\n`);
rmSync(at('entries/'), {recursive: true, force: true});
const shell = read('src/entry.html'), footerAt = home => template.match(/<footer[\s\S]*<\/footer>/)[0].replace('class="logo" href="#top"', `class="logo" href="${home}"`).replace('class="up" href="#top"', 'class="up" href="#"');
for (const e of all) {
  mkdirSync(at(`entries/${e.id}/`), {recursive: true});
  writeFileSync(at(`entries/${e.id}/index.html`), fill(shell, {TITLE: esc(e.t), TEXT: esc(e.d), URL: `${SITE}entries/${e.id}/`,
    WAS: e.was.length ? ` data-was="${esc(e.was.join(' '))}"` : '', FOOTER: footerAt('../../'), STRIP: entryStrip(e, '../../'), PAGE: entryPage(e, all, '../../', x => `../${x.id}/`)}) + '\n');
}
mkdirSync(at('about/'), {recursive: true});
writeFileSync(at('about/index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>About | Eco-conscious design</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="What the list covers, how far it has been checked, and where its photos come from.">
<link rel="canonical" href="${SITE}about/">
<link rel="stylesheet" href="../assets/style.css">
</head><body>
<header class="strip"><div class="in"><nav aria-label="Main"><a class="logo" href="../">Eco-conscious design</a><a href="./" aria-current="page">About</a><a href="../before/">Before you specify</a><a href="../greenwashing/">Greenwashing</a></nav></div></header>
${about}
<footer><div class="in end"><a class="logo" href="../">Eco-conscious design</a><a class="up" href="#" aria-label="Back to top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg></a></div></footer>
</body></html>
`);
mkdirSync(at('before/'), {recursive: true});
writeFileSync(at('before/index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Before you specify | Eco-conscious design</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Questions to ask before specifying an eco-conscious material, organized by type.">
<link rel="canonical" href="${SITE}before/">
<link rel="stylesheet" href="../assets/style.css">
</head><body>
<header class="strip"><div class="in"><nav aria-label="Main"><a class="logo" href="../">Eco-conscious design</a><a href="../about/">About</a><a href="./" aria-current="page">Before you specify</a><a href="../greenwashing/">Greenwashing</a></nav></div></header>
${beforePage('../')}
${footerAt('../')}
</body></html>
`);
mkdirSync(at('greenwashing/'), {recursive: true});
writeFileSync(at('greenwashing/index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Greenwashing | Eco-conscious design</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Things often sold as greener that a study found are not better than what they replace on energy and emissions.">
<link rel="canonical" href="${SITE}greenwashing/">
<link rel="stylesheet" href="../assets/style.css">
</head><body>
<header class="strip"><div class="in"><nav aria-label="Main"><a class="logo" href="../">Eco-conscious design</a><a href="../about/">About</a><a href="../before/">Before you specify</a><a href="./" aria-current="page">Greenwashing</a></nav></div></header>
${greenPage(green, '../')}
${footerAt('../')}
</body></html>
`);
// Items moved off the list keep their old address
for (const g of green) {
  mkdirSync(at(`entries/${g.id}/`), {recursive: true});
  writeFileSync(at(`entries/${g.id}/index.html`), `<!DOCTYPE html>\n<html lang="en"><meta charset="utf-8"><title>${esc(g.title)}</title><meta http-equiv="refresh" content="0;url=../../greenwashing/#${g.id}"><link rel="canonical" href="${SITE}greenwashing/"><a href="../../greenwashing/#${g.id}">${esc(g.title)}</a></html>\n`);
}
// Send the address an entry had before it was retitled to its page
for (const e of all) for (const was of e.was) {
  mkdirSync(at(`entries/${was}/`), {recursive: true});
  writeFileSync(at(`entries/${was}/index.html`), `<!DOCTYPE html>\n<html lang="en"><meta charset="utf-8"><title>${esc(e.t)}</title><meta http-equiv="refresh" content="0;url=../${e.id}/"><link rel="canonical" href="${SITE}entries/${e.id}/"><a href="../${e.id}/">${esc(e.t)}</a></html>\n`);
}
writeFileSync(at('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'about/', 'before/', 'greenwashing/', ...all.map(e => `entries/${e.id}/`)].map(p => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built the main page, ${all.length} entry pages, the About, Before you specify and Greenwashing pages and dist/single.html`);
