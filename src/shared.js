// Used by the page and by scripts/build.mjs: materials, section looks, swatch drawings and the entry page itself
const MATS={
wood:['Wood','#b98352'],bamboo:['Bamboo','#d3bd6a'],cork:['Cork','#c4915a'],plants:['Plants and crop waste','#7f9a45'],mycelium:['Mycelium','#e9dfcb'],
seaweed:['Seaweed and algae','#1f7a68'],paper:['Paper and pulp','#d9c3a0'],textiles:['Textiles','#4a6795'],plastics:['Plastics and polymers','#e4e9ea'],rubber:['Rubber','#4b4d50'],
metal:['Metal','#a3adb3'],glass:['Glass and ceramics','#a9d8cf'],earth:['Earth, stone and concrete','#b5674a'],energy:['Power and energy','#22408c'],systems:['Systems and methods','#ff8a3d']};
// One per section, in data order: the entry whose picture stands for the section at the top of the page
const LOOK=[2,69,76,106,126,147,179];
// General notes per material: the first line shows on every entry page, the questions on the "Before you specify" page. Keep these to well-established facts and questions, never claims about one product
const NOTES={
wood:['Wood holds the carbon its tree took up for as long as the piece stays in use. How the forest was managed, and how the wood was glued and finished, decide much of the rest.','Is it reclaimed, or certified to a standard such as FSC or PEFC?','Which glues, coatings or preservatives were used?','Can it be repaired, refinished or taken apart?'],
bamboo:['Bamboo is a grass that regrows from its roots after cutting. Most bamboo boards are thin strips or fibers bonded with resin, so the resin matters as much as the plant.','Which resin holds it together, and what are its formaldehyde emissions?','Where was it grown, and how far did it travel?','Is it treated for damp or outdoor use, and with what?'],
cork:['Cork is the outer bark of the cork oak. It is stripped by hand about every nine years and grows back, so the tree is not felled.','Is it solid cork, or granules held by a binder?','If there is a binder or backing, what is it made of?','Does it include recycled cork, such as used bottle stoppers?'],
plants:['This group covers crop fibers, straw, husks, leaves and fruit waste. Many of these materials need a binder or coating to hold together, and that part is often a plastic.','What share of the finished material is plant, by weight?','What is the binder or coating?','Does it compost at home, only in an industrial plant, or not at all?'],
mycelium:['Mycelium is the root-like network of a fungus. It grows through plant waste and binds it into a solid, then heat or drying stops the growth.','Is it on sale now, or still a trial or prototype?','How does it perform against damp, load and fire?','Is it coated, and does the coating still compost?'],
seaweed:['Seaweed is grown in the sea and needs little fertilizer or fresh water. As materials they tend to be sensitive to water, so where they are used matters.','Is it farmed, or gathered from the wild?','How does it cope with moisture and handling?','What should happen to it after use?'],
paper:['Paper and card are widely recycled. Fibers get shorter each time, so some new fiber has to join the cycle.','How much is recycled, and how much of that came from consumers?','Is there a coating, film or glue that stops it being recycled?','What happens when it gets wet?'],
textiles:['A fabric\u2019s impact comes from its fiber, its dyeing and finishing, and above all how long it stays in use.','Is it one fiber or a blend? Blends are harder to recycle.','Are the fiber, dyes and finishes certified, for example to GOTS or OEKO-TEX?','Can it be washed, mended or re-covered?'],
plastics:['Recycled and plant-based plastics can cut the need for new oil, but they are still plastics. Long use and a real recycling route are what make the difference.','How much is recycled, and is it from consumers or from factory scrap?','Is it a single plastic, so it can be recycled again?','Does the maker take it back?'],
rubber:['Rubber comes from tree latex, from petroleum, or from a mix. Curing makes it tough, and also means it can\u2019t simply be melted and remolded.','Is it natural, synthetic or reclaimed?','If it is reclaimed tire rubber, is it suitable for indoor use?','What can be done with it once it wears out?'],
metal:['Metals can be melted and reused again and again, and doing so takes less energy than starting from ore.','How much is recycled, and how much of that came from consumers?','Which coatings or platings are on it?','Can it be separated from other materials at the end?'],
glass:['Glass takes a lot of heat to melt, though bottles and jars can be recycled over and over. Other glass and ceramics usually need a separate route.','How much of it is recycled?','If it is a composite, is the binder resin or cement?','How heavy is it, and how far must it travel?'],
earth:['Earth, stone and concrete are heavy and store heat well. In concrete, the cement causes most of the carbon footprint.','How much cement does it contain, if any?','How close is the source to the site?','Do local codes allow it, and who can engineer it?'],
energy:['What an energy product saves depends on where it is installed, how it is used and how clean the local grid already is.','What has it measured in conditions like yours?','How long should it last, and what does the warranty cover?','Can parts such as batteries be replaced, and is it taken back?'],
systems:['This is a way of doing things more than a material. Results depend on the design, the climate or city around it, and the upkeep.','What have comparable projects measured after a few years?','Who will run and maintain it?','Do local rules help it or stand in its way?']};
// Background reading for each note: a Wikipedia article
const READ={wood:'Carbon sequestration',bamboo:'Bamboo',cork:'Cork (material)',plants:'Biocomposite',mycelium:'Mycelium-based materials',seaweed:'Seaweed farming',paper:'Paper recycling',textiles:'Textile recycling',plastics:'Plastic recycling',rubber:'Vulcanization',metal:'Scrap',glass:'Glass recycling',earth:'Environmental impact of concrete',energy:'Life-cycle greenhouse gas emissions of energy sources',systems:'Post-occupancy evaluation'};
// Draw one repeating tile per material, from a fixed seed so it never changes
let seed=7;const r=(a=1,b=0)=>{seed=(seed*16807)%2147483647;return +(b+(a-b)*seed/2147483647).toFixed(1)},
many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
// Repeat a shape on the far side when it crosses the tile's edge, so tiles join without a seam
wrap=(x,y,far,s)=>[0,-120,120].flatMap(a=>[0,-120,120].map(b=>x+a>-far&&x+a<120+far&&y+b>-far&&y+b<120+far?a||b?`<g transform="translate(${a} ${b})">${s}</g>`:s:'')).join(''),
blob=(x,y,s,c)=>wrap(x,y,s*2,`<path fill="${c}" d="M${x} ${y}l${r(s,2)} ${r(s/2,-s/2)}l${r(s/2,-2)} ${r(s,3)}l${-r(s,3)} ${r(s/2,0)}z"/>`),
any=(...c)=>c[Math.min(c.length-1,Math.floor(r(c.length-.01,0)))],
line=(d,c,w,x='')=>`<path fill="none" stroke="${c}" stroke-width="${w}" ${x} d="${d}"/>`,
ART={
wood:()=>many(13,i=>line(`M${i*9+3} -1q${i%3*4-4} 30 0 60t0 62`,i%2?'#8d5c33':'#a26c40',i%3+1))+'<ellipse cx="58" cy="62" rx="7" ry="15" fill="#7a4a27"/>'+line('M58 38q17 24 0 48q-17-24 0-48','#8d5c33',2),
bamboo:()=>many(5,i=>`<rect x="${i*24}" width="22" height="120" fill="${i%2?'#dcc878':'#c8b05a'}"/><rect x="${i*24+4}" width="4" height="120" fill="#eee0a0"/><rect x="${i*24}" y="${i*47%110}" width="22" height="4" fill="#8f7a34"/>`),
cork:()=>many(150,()=>blob(r(118),r(118),7,any('#8a5a30','#dcb07c','#a87443','#6e4422'))),
plants:()=>many(9,i=>{const x=i%3*40+20,y=(i/3|0)*40+20,a=i*67%360;return`<g transform="translate(${x} ${y}) rotate(${a})"><path fill="${any('#a9c05f','#5f7a2e','#c7d482')}" d="M0-18Q13 0 0 18Q-13 0 0-18"/>${line('M0-15V20','#48601f',1.4)}</g>`}),
mycelium:()=>many(34,()=>{const x=r(120),y=r(120);return wrap(x,y,40,line(`M${x} ${y}q${r(20,-20)} ${r(20,-20)} ${r(36,-36)} ${r(36,-36)}`,any('#fffaf0','#cbb994','#b9a47b'),r(3,.8),'stroke-linecap="round"'))}),
seaweed:()=>many(6,i=>line(`M${i*20+10} -60q-14 15 0 30${'t0 30'.repeat(7)}`,any('#36a38a','#125545','#6cc3a4'),i%2?9:5,'stroke-linecap="round"')),
paper:()=>many(8,i=>line('M-30 '+(i*15+7)+'q7.5-11 15 0'+'t15 0'.repeat(11),'#a88a5c',2)+line(`M0 ${i*15+13.5}H120`,'#c0a478',1.5)),
textiles:()=>many(10,y=>many(10,x=>(x+y)%2?`<rect x="${x*12}" y="${y*12}" width="12" height="12" fill="#5e7cac"/>`+line(`M${x*12} ${y*12+4}h12m-12 4h12`,'#8ba5cc',1):line(`M${x*12+4} ${y*12}v12m4-12v12`,'#33496f',1))),
plastics:()=>many(70,()=>blob(r(116),r(116),14,any('#e8452c','#2a7de1','#f7c630','#20a67a','#fff','#1b1f24','#f29bb8'))),
rubber:()=>many(5,y=>many(5,x=>`<path fill="${(x+y)%2?'#2b2d30':'#6a6d71'}" d="M${x*24} ${y*24}l12 6v14l-12-6zM${x*24+24} ${y*24}l-12 6v14l12-6z"/>`)),
metal:()=>'<path fill="#c3ccd1" d="M80 0h40L0 120h-40zM200 0h40L120 120H80z"/>'+many(30,i=>line(`M0 ${i*4+1}H120`,i%2?'#8d989e':'#ffffff66',.8)),
glass:()=>many(16,()=>blob(r(100),r(100),34,any('#d9f3ee','#69b5a8','#3f8f84','#fff','#8fcbe0'))),
earth:()=>many(8,i=>`<path fill="${['#cd8a64','#c47a58','#9d5238','#d59a77','#b5674a','#874430','#cd8a64','#c47a58'][i]}" d="M0 ${i*20-17}q30-7 60 0t60 0V${i*20}q-30 7-60 0t-60 0z"/>`)+many(40,()=>`<circle cx="${r(118)}" cy="${r(118)}" r="${r(2,.6)}" fill="${any('#f0cfb4','#5e2b1c')}"/>`),
energy:()=>many(4,y=>many(4,x=>`<path fill="${(x+y)%2?'#2d52ad':'#1b3478'}" d="M${x*30+3} ${y*30}h24l3 3v24l-3 3h-24l-3-3v-24z"/>`+line(`M${x*30+10} ${y*30}v30m10-30v30`,'#a9bfee',1.2))),
systems:()=>many(4,y=>many(4,x=>`<g transform="translate(${x*30+15} ${y*30+15}) rotate(${(x*3+y*5)%4*90})">${line('M-15 0A15 15 0 0 0 0-15','#7a3208',4)}${line('M15 0A15 15 0 0 0 0 15','#ffe0c7',4)}</g>`))};
const tiles={},tileUrl=k=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">${tiles[k]}</svg>`)}")`;
for(const k in MATS)tiles[k]=ART[k]();
const esc=t=>t.replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`),
sw=(m,i=0)=>`class="sw" style="--c:${MATS[m][1]};--i:var(--i-${m});--p:${i*37%110}px ${i*61%110}px"`,
slug=t=>t.normalize('NFD').replace(/[^\w\s-]/g,'').trim().toLowerCase().replace(/[\s_-]+/g,'-'),
flatten=secs=>secs.flatMap((s,si)=>s.entries.map(e=>({n:e.n,s:si,sec:s.name,m:e.material,t:e.title,d:e.text,more:e.detail,src:e.source,ph:e.photo,buy:e.buy,tags:e.tags||[],was:[].concat(e.formerId||[]),also:e.also,paper:e.paper,why:e.why,proof:e.proof,whySrc:e.whySrc,id:slug(e.title)})));
const MARK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg>';
const CHAIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5"/></svg>';
// Up to six neighbors: same material and section first, then same material, then same section
function related(e,all){
  const near=(a,b)=>Math.abs(a.n-e.n)-Math.abs(b.n-e.n),o=all.filter(x=>x!==e).sort(near);
  return [...new Set([...o.filter(x=>x.m===e.m&&x.s===e.s),...o.filter(x=>x.m===e.m),...o.filter(x=>x.s===e.s)])].slice(0,6);
}
// base: address of the folder that holds images/. thumb: whether small copies exist there (the one-file copy has only the full size)
const img=(e,base,thumb,alt='')=>e.ph?`<img class="${e.ph.cut||e.ph.studio?'cut':'shot'}" src="${base}images/${thumb?'small/':''}${e.ph.file}" alt="${esc(alt)}" loading="lazy" decoding="async">`:'';
// Openly licensed photos name their license. A maker's own photo names the maker and links the page it was taken from
const credit=p=>{if(p.own)return `${esc(p.shows)}. Drawn for this site.`;const to=t=>`<a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(t)}</a>`;return `${esc(p.shows)}. ${p.cut?'Background removed. ':''}Photo: ${esc(p.by)}, ${p.maker?`from ${to(new URL(p.page).hostname.replace(/^www\./,''))}`:`${to('Wikimedia Commons')}, ${p.licenseUrl?`<a href="${esc(p.licenseUrl)}" target="_blank" rel="noopener">${esc(p.license)}</a>`:esc(p.license)}`}`};
// The words on a purchase link. item is set when the shop sells an example of the entry, not the exact thing named
const buyText=b=>b.quote?`Get a quote from ${b.seller}`:b.item?`Buy an example at ${b.seller}`:`Buy at ${b.seller}`;
const buyNote=b=>[b.item&&`The shop link goes to one example: ${b.item}.`,b.note].filter(Boolean).join(' ');
// The questions to ask before specifying, one block per material. home: address of the main page
const beforePage=home=>`<section class="about before"><div class="in"><h1>Before you specify</h1><p class="intro">Questions to ask a maker or supplier, by type.</p><p class="jump">${Object.keys(MATS).map(m=>`<a href="#before-${m}">${MATS[m][0]}</a>`).join('')}</p><div class="cols">${Object.keys(MATS).map(m=>`<div id="before-${m}"><h3>${MATS[m][0]}</h3><ul>${NOTES[m].slice(1).map(q=>`<li>${q}</li>`).join('')}</ul><p><a href="${home}#material-${m}">${m==='energy'?'See all power and energy entries':m==='systems'?'See all entries about systems and methods':'See all entries with '+MATS[m][0].toLowerCase()}</a></p></div>`).join('')}</div></div></section>`;
// Things sold as greener that a study found are not, kept off the main list
const greenPage=(items,home)=>`<section class="about green"><div class="in"><h1>Greenwashing</h1><p class="intro">Things often sold as the greener choice that, in a study's tests, did not make up the energy and emissions of what they replace. This is about the kind of item, not any one maker's claims.</p><div class="cols">${items.map(g=>`<div id="${g.id}">${g.photo?`<figure><img src="${home}images/${g.photo.file}" alt="${esc(g.photo.shows)}"><figcaption>${credit(g.photo)}</figcaption></figure>`:''}<h3>${esc(g.title)}</h3><p>${esc(g.text)}</p><p><a href="${esc(g.study.url)}" target="_blank" rel="noopener">${esc(g.study.label)}</a></p></div>`).join('')}</div></div></section>`;
// The header of an entry's page: the name of the site and a button to the entry's section
const entryStrip=(e,home)=>`<header class="strip"><div class="in"><nav aria-label="Main"><a class="logo" href="${home||'#top'}">Eco-conscious design</a><a class="crumb" href="${home}#section-${e.s}">${esc(e.sec)}</a></nav></div></header>`;
// home: address of the main page ('' when already on it). link: address of an entry's page
function entryPage(e,all,home,link){
  const [note]=NOTES[e.m],mat=MATS[e.m][0],prev=all[e.n-2]||all.at(-1),next=all[e.n]||all[0];
  return `<main class="page"><div class="top"><div class="say"><h1>${esc(e.t)}</h1><p class="proof ${e.proof}">Carbon saving: ${e.proof}</p><p class="text">${esc(e.d)}</p>${e.more?`<p class="detail">${esc(e.more)}</p>`:''}
<p class="detail"><b>Why it helps.</b> ${esc(e.why||'')}</p>
<dl><div><dt>Type</dt><dd><a href="${home}#material-${e.m}">${mat}</a></dd></div>${e.tags.length?`<div><dt>${e.tags.length>1?'Tags':'Tag'}</dt><dd class="tags">${e.tags.map(t=>`<a href="${home}#tag-${slug(t)}">${esc(t)}</a>`).join(', ')}</dd></div>`:''}${e.whySrc?`<div><dt>Figure from</dt><dd><a href="${esc(e.whySrc)}" target="_blank" rel="noopener">${esc(new URL(e.whySrc).hostname.replace('www.',''))}</a></dd></div>`:''}${e.paper?`<div><dt>Research</dt>${e.paper.map(x=>`<dd><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a></dd>`).join('')}</div>`:''}${e.src?`<div><dt>Source</dt><dd><a href="${esc(e.src)}" target="_blank" rel="noopener">${esc(new URL(e.src).hostname.replace('www.',''))}</a></dd>${e.also?`<dd><a href="${esc(e.also)}" target="_blank" rel="noopener">${esc(new URL(e.also).hostname.replace('www.',''))}</a></dd>`:''}</div>`:''}</dl>
${e.tags.includes('Discontinued')?'<p class="gone"><b>Discontinued.</b> No longer sold.</p>':''}<div class="acts">${e.buy?`<a class="btn buy" href="${esc(e.buy.url)}" target="_blank" rel="noopener">${esc(buyText(e.buy))}</a>`:''}<button class="btn icon" data-keep="${e.id}" aria-pressed="false" aria-label="Save" title="Save">${MARK}</button><button class="btn line icon" data-copy aria-label="Copy link" title="Copy link">${CHAIN}</button><span role="status" class="said"></span></div>${e.buy&&buyNote(e.buy)?`<p class="shop">${esc(buyNote(e.buy))}</p>`:''}</div>${e.ph?`<figure><div ${sw(e.m,e.n)}>${img(e,home,false,e.ph.shows).replace(' loading="lazy"','')}</div><figcaption>${credit(e.ph)}</figcaption></figure>`:`<div ${sw(e.m,e.n)}></div>`}</div>
<section class="know"><div class="in"><details><summary><h2>${e.m==='systems'?'About systems and methods':'About '+mat.toLowerCase()}</h2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><p>${note}</p><p><a href="https://en.wikipedia.org/wiki/${READ[e.m].replaceAll(' ','_')}" target="_blank" rel="noopener">Background reading: ${READ[e.m]}, Wikipedia</a></p></details></div></section>
<section class="more"><div class="in"><details><summary><h2>Related entries</h2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="rel">${related(e,all).map(x=>`<a href="${link(x)}"><i ${sw(x.m,x.n)}>${img(x,home,!!home)}</i><b>${esc(x.t)}</b><small>${esc(x.sec)}</small></a>`).join('')}</div></details></div></section>
<nav class="turn" aria-label="Previous and next entry">${[[prev,'Previous'],[next,'Next']].map(([x,w])=>`<a href="${link(x)}" ><small>${w}</small><b>${esc(x.t)}</b></a>`).join('')}</nav></main>`;
}
