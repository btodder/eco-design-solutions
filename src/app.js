{
const $=i=>document.getElementById(i),MATS={
wood:['Wood','#b98352'],bamboo:['Bamboo','#d3bd6a'],cork:['Cork','#c4915a'],plants:['Plants and crop waste','#7f9a45'],mycelium:['Mycelium','#e9dfcb'],
seaweed:['Seaweed and algae','#1f7a68'],paper:['Paper and pulp','#d9c3a0'],textiles:['Textiles','#4a6795'],plastics:['Plastics and polymers','#e4e9ea'],rubber:['Rubber','#4b4d50'],
metal:['Metal','#a3adb3'],glass:['Glass and ceramics','#a9d8cf'],earth:['Earth, stone and concrete','#b5674a'],energy:['Power and energy','#22408c'],systems:['Systems and methods','#ff8a3d']},
// One per section, in data order: label position on the picture (%), the part of it used as an icon, ground colour, text colour
LOOK=[
{x:42,y:89,crop:'520 235 180 180',bg:'light-dark(#f3c3ad,#40221a)'},
{x:47.5,y:9,crop:'455 20 530 410',bg:'light-dark(#f5da7d,#3a2f0f)'},
{x:72,y:89,crop:'955 265 185 165',bg:'light-dark(#dcc7a3,#32291b)'},
{x:22.5,y:89,crop:'270 215 225 185',bg:'light-dark(#b9cbf0,#1c2a49)'},
{x:88.3,y:89,crop:'1145 230 260 210',bg:'light-dark(#c5dd9a,#24361a)'},
{x:58.6,y:89,crop:'760 225 155 175',bg:'light-dark(#a6dccf,#12382f)'},
{x:91,y:24,crop:'535 70 340 160',bg:'light-dark(#1f3a85,#14265c)',ink:'#f3f6ff'}];
// Draw one repeating tile per material, from a fixed seed so it never changes
let seed=7;const r=(a=1,b=0)=>{seed=(seed*16807)%2147483647;return +(b+(a-b)*seed/2147483647).toFixed(1)},
many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
blob=(x,y,s,c)=>`<path fill="${c}" d="M${x} ${y}l${r(s,2)} ${r(s/2,-s/2)}l${r(s/2,-2)} ${r(s,3)}l${-r(s,3)} ${r(s/2,0)}z"/>`,
any=(...c)=>c[Math.floor(r(c.length-.01,0))],
line=(d,c,w,x='')=>`<path fill="none" stroke="${c}" stroke-width="${w}" ${x} d="${d}"/>`,
ART={
wood:()=>many(13,i=>line(`M${i*9+3} 0q${i%3*4-4} 30 0 60t0 60`,i%2?'#8d5c33':'#a26c40',i%3+1))+'<ellipse cx="58" cy="62" rx="7" ry="15" fill="#7a4a27"/>'+line('M58 38q17 24 0 48q-17-24 0-48','#8d5c33',2),
bamboo:()=>many(5,i=>`<rect x="${i*24}" width="22" height="120" fill="${i%2?'#dcc878':'#c8b05a'}"/><rect x="${i*24+4}" width="4" height="120" fill="#eee0a0"/><rect x="${i*24}" y="${i*47%110}" width="22" height="4" fill="#8f7a34"/>`),
cork:()=>many(150,()=>blob(r(118),r(118),7,any('#8a5a30','#dcb07c','#a87443','#6e4422'))),
plants:()=>many(9,i=>{const x=i%3*40+20,y=(i/3|0)*40+20,a=i*67%360;return`<g transform="translate(${x} ${y}) rotate(${a})"><path fill="${any('#a9c05f','#5f7a2e','#c7d482')}" d="M0-18Q13 0 0 18Q-13 0 0-18"/>${line('M0-15V20','#48601f',1.4)}</g>`}),
mycelium:()=>many(34,()=>{const x=r(120),y=r(120);return line(`M${x} ${y}q${r(20,-20)} ${r(20,-20)} ${r(36,-36)} ${r(36,-36)}`,any('#fffaf0','#cbb994','#b9a47b'),r(3,.8),'stroke-linecap="round"')}),
seaweed:()=>many(6,i=>line(`M${i*20+10} 0q-14 15 0 30t0 30t0 30t0 30`,any('#36a38a','#125545','#6cc3a4'),i%2?9:5,'stroke-linecap="round"')),
paper:()=>many(8,i=>line('M0 '+(i*15+7)+'q7.5-11 15 0t15 0t15 0t15 0t15 0t15 0t15 0t15 0','#a88a5c',2)+line(`M0 ${i*15+13.5}H120`,'#c0a478',1.5)),
textiles:()=>many(10,y=>many(10,x=>(x+y)%2?`<rect x="${x*12}" y="${y*12}" width="12" height="12" fill="#5e7cac"/>`+line(`M${x*12} ${y*12+4}h12m-12 4h12`,'#8ba5cc',1):line(`M${x*12+4} ${y*12}v12m4-12v12`,'#33496f',1))),
plastics:()=>many(70,()=>blob(r(116),r(116),14,any('#e8452c','#2a7de1','#f7c630','#20a67a','#fff','#1b1f24','#f29bb8'))),
rubber:()=>many(5,y=>many(5,x=>`<path fill="${(x+y)%2?'#2b2d30':'#6a6d71'}" d="M${x*24} ${y*24}l12 6v14l-12-6zM${x*24+24} ${y*24}l-12 6v14l12-6z"/>`)),
metal:()=>'<path fill="#c3ccd1" d="M0 0h40L0 90zM80 0h40v20L74 120H30z"/>'+many(30,i=>line(`M0 ${i*4+1}H120`,i%2?'#8d989e':'#ffffff66',.8)),
glass:()=>many(16,()=>blob(r(100),r(100),34,any('#d9f3ee','#69b5a8','#3f8f84','#fff','#8fcbe0'))),
earth:()=>many(6,i=>`<path fill="${['#c47a58','#9d5238','#d59a77','#b5674a','#874430','#cd8a64'][i]}" d="M0 ${i*20+3}q30-7 60 0t60 0V${i*20+20}q-30 7-60 0t-60 0z"/>`)+many(40,()=>`<circle cx="${r(118)}" cy="${r(118)}" r="${r(2,.6)}" fill="${any('#f0cfb4','#5e2b1c')}"/>`),
energy:()=>many(4,y=>many(4,x=>`<path fill="${(x+y)%2?'#2d52ad':'#1b3478'}" d="M${x*30+3} ${y*30}h24l3 3v24l-3 3h-24l-3-3v-24z"/>`+line(`M${x*30+10} ${y*30}v30m10-30v30`,'#a9bfee',1.2))),
systems:()=>many(4,y=>many(4,x=>`<g transform="translate(${x*30+15} ${y*30+15}) rotate(${(x*3+y*5)%4*90})">${line('M-15 0A15 15 0 0 0 0-15','#7a3208',4)}${line('M15 0A15 15 0 0 0 0 15','#ffe0c7',4)}</g>`))};
const tiles={};
for(const k in MATS){tiles[k]=ART[k]();document.documentElement.style.setProperty('--i-'+k,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">${tiles[k]}</svg>`)}")`)}
const defs=document.querySelector('.scene defs');
defs.innerHTML+=Object.keys(MATS).map(k=>`<pattern id="p${k}" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="scale(${k==='earth'?1:.5})">${tiles[k]}</pattern>`).join('')
+`<pattern id="pshingle" width="30" height="24" patternUnits="userSpaceOnUse"><path fill="#b9583a" d="M0 0h29v11H0zM15 12h15v11H15zM0 12h14v11H0z"/><path fill="#7d3420" d="M0 10h30v2H0zM0 22h30v2H0z"/></pattern>`;
document.querySelector('.scene').id='scene';
const esc=t=>t.replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`),
sw=(m,i=0)=>`class="sw" style="--c:${MATS[m][1]};--i:var(--i-${m});--p:${i*37%110}px ${i*61%110}px"`;

const secs=JSON.parse($('data').textContent),all=[];
const slug=t=>t.normalize('NFD').replace(/[^\w\s-]/g,'').trim().toLowerCase().replace(/[\s_-]+/g,'-');
const fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
secs.forEach((s,si)=>s.entries.forEach(e=>all.push({n:e.n,s:si,m:e.material,t:e.title,d:e.text,src:e.source,was:e.formerId,id:slug(e.title),k:fold([e.title,e.text,s.name,MATS[e.material][0]].join(' '))})));
// Renamed entries keep their old links and saves
const byId=new Map(all.map(e=>[e.id,e])),now=new Map(all.filter(e=>e.was).map(e=>[e.was,e.id])),cur=i=>now.get(i)||i;

const icon=i=>`<svg viewBox="${LOOK[i].crop}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#scene-art"/></svg>`;
{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='scene-art';const v=$('scene');g.append(...[...v.children].filter(c=>c.tagName!=='defs'));v.append(g)}
$('pins').innerHTML=secs.map((s,i)=>`<a class="pin" href="#section-${i}" style="left:${LOOK[i].x}%;top:${LOOK[i].y}%">${esc(s.name)} <b>${s.entries.length}</b></a>`).join('');
$('index').innerHTML=secs.map((s,i)=>`<a href="#section-${i}">${icon(i)}${esc(s.name)}</a>`).join('');
$('mats').innerHTML=Object.keys(MATS).map(m=>`<button data-m="${m}" aria-pressed="false"><i ${sw(m)}></i>${MATS[m][0]}<small>${all.filter(e=>e.m===m).length} entries</small></button>`).join('');
const common=i=>{const c={};all.forEach(e=>{if(e.s===i&&e.m!=='systems')c[e.m]=(c[e.m]||0)+1});return Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,3).map(m=>MATS[m][0].toLowerCase())};
$('list').innerHTML=secs.map((s,i)=>{const c=common(i);return`<section class="sec" id="section-${i}" data-sec="${i}" style="--sb:${LOOK[i].bg};${LOOK[i].ink?`--si:${LOOK[i].ink};--mark:#a8480c`:''}"><div class="in"><header>${icon(i)}<div><h2>${esc(s.name)}</h2><p>${s.entries.length} entries, ${c.length>1?`most often in ${c.slice(0,-1).join(', ')} and ${c.at(-1)}`:`nearly all in ${c[0]}`}.</p></div></header><div class="grid">${all.filter(e=>e.s===i).map(e=>`<article id="${e.id}"><div ${sw(e.m,e.n)}></div><div><h3><a href="#${e.id}" aria-label="Link to entry ${e.n}">${e.n}</a> <span></span></h3><p></p><div class="meta"><button data-m="${e.m}">${MATS[e.m][0]}</button>${e.src?`<a href="${esc(e.src)}" target="_blank" rel="noopener">Source</a>`:''}</div></div><button class="save" data-save="${e.id}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg></button></article>`).join('')}</div></div></section>`}).join('');
for(const e of all){e.el=$(e.id);e.ti=e.el.querySelector('h3 span');e.tx=e.el.querySelector('p');e.sv=e.el.querySelector('.save')}

const st={q:'',s:null,m:null,fav:false};let saved=new Set(),store=null,drawn=null;
const KEY='eco-saved';try{saved=new Set(JSON.parse(localStorage.getItem(KEY)||'[]').map(cur).filter(i=>byId.has(i)))}catch{}
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify([...saved]))}catch{}};
function hl(el,text,words){
  el.textContent='';const f=fold(text);if(!words.length||f.length!==text.length){el.textContent=text;return}
  const on=new Uint8Array(text.length);for(const w of words)for(let i=f.indexOf(w);i>=0;i=f.indexOf(w,i+1))on.fill(1,i,i+w.length);
  for(let i=0,j;i<text.length;i=j){for(j=i;j<text.length&&on[j]===on[i];)j++;const s=text.slice(i,j);if(on[i]){const m=document.createElement('mark');m.textContent=s;el.append(m)}else el.append(s)}
}
const options=(el,first,rows,value)=>{el.innerHTML=`<option value="">${first}</option>`+rows.map(([v,t,c])=>`<option value="${v}"${c?'':' disabled'}>${esc(t)} (${c})</option>`).join('');el.value=value??'';el.classList.toggle('on',value!==null)};
function draw(){
  const words=fold(st.q).split(/\s+/).filter(Boolean),wk=words.join(' '),cm={},cs={},perSec={};let n=0;
  for(const e of all){
    const base=words.every(w=>e.k.includes(w))&&(!st.fav||saved.has(e.id)),inS=st.s===null||e.s===st.s,inM=!st.m||e.m===st.m;
    if(base&&inS)cm[e.m]=(cm[e.m]||0)+1;if(base&&inM)cs[e.s]=(cs[e.s]||0)+1;
    e.ok=base&&inS&&inM;if(e.ok){n++;perSec[e.s]=1}
    e.el.hidden=!e.ok;
    if(wk!==drawn){hl(e.ti,e.t,words);hl(e.tx,e.d,words)}
    const is=saved.has(e.id);e.sv.setAttribute('aria-pressed',is);e.sv.setAttribute('aria-label',(is?'Remove from saved: ':'Save ')+e.t);
  }
  drawn=wk;
  const f=!!(st.q||st.s!==null||st.m||st.fav);
  document.querySelectorAll('[data-sec]').forEach(x=>{x.hidden=!perSec[x.dataset.sec];x.querySelector('header p').hidden=f&&(st.q||st.m||st.fav)});
  options($('fs'),'Section',secs.map((s,i)=>[i,s.name,cs[i]||0]),st.s);
  options($('fm'),'Material',Object.keys(MATS).map(m=>[m,MATS[m][0],cm[m]||0]),st.m);
  $('mats').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',st.m===b.dataset.m));
  $('n').textContent=f?`${n} of ${all.length} entries`:`All ${n} entries`;
  $('clr').hidden=!f;$('fav').textContent=`Saved: ${saved.size}`;$('fav').setAttribute('aria-pressed',st.fav);$('cp').hidden=!(st.fav&&saved.size);
  $('none').hidden=!!n;$('none').textContent=st.fav&&!saved.size?'Nothing saved yet. Use the bookmark beside any entry to add it to your shortlist.':'No entries match. Try a shorter word, or clear the filters.';
}
const bar=document.querySelector('.bar'),results=()=>scrollTo({top:document.querySelector('main').getBoundingClientRect().top+scrollY-bar.offsetHeight,behavior:'instant'});
function clear(){Object.assign(st,{q:'',s:null,m:null,fav:false});$('q').value='';draw()}
function show(id){
  if(/^section-\d$/.test(id)){clear();$(id)?.scrollIntoView();return}
  const e=byId.get(cur(id));if(!e){$(id)?.scrollIntoView();return}
  if(!e.ok)clear();e.el.scrollIntoView({block:'center',behavior:'instant'});e.el.classList.remove('hit');void e.el.offsetWidth;e.el.classList.add('hit')}
function say(t){$('msg').textContent=t}
const early=new Map();
async function put(col,id,add){const old=byId.get(id).was;if(add)await col.doc(id).set({saved:true});else{await col.doc(id).delete();if(old)await col.doc(old).delete()}}
async function toggle(id){
  const add=!saved.has(id);add?saved.add(id):saved.delete(id);local();draw();
  if(!store){early.set(id,add);return}
  try{await put(store,id,add)}catch{say('Saved in this browser only')}
}
$('q').addEventListener('input',e=>{st.q=e.target.value;draw();results()});
$('fs').onchange=e=>{st.s=e.target.value===''?null:+e.target.value;draw();results()};
$('fm').onchange=e=>{st.m=e.target.value||null;draw();results()};
$('fav').onclick=()=>{st.fav=!st.fav;say('');draw();results()};
$('clr').onclick=()=>{clear();results()};
$('rnd').onclick=()=>show(all[Math.floor(Math.random()*all.length)].id);
$('cp').onclick=async()=>{const t=all.filter(e=>saved.has(e.id)).map(e=>`${e.n}. ${e.t}. ${e.d}`).join('\n\n');try{await navigator.clipboard.writeText(t);say('Copied')}catch{say('Copying was blocked by the browser')}};
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-m],[data-save],a[href^="#"]');if(!b)return;
  if(b.dataset.save)toggle(b.dataset.save);
  else if(b.dataset.m){const v=b.dataset.m;st.m=st.m===v?null:v;draw();results()}
  else{const id=b.getAttribute('href').slice(1);ev.preventDefault();if(location.hash.slice(1)===id)show(id);else location.hash=id}
});
addEventListener('hashchange',()=>show(location.hash.slice(1)));

const start=d=>{if(d&&typeof d==='object'){for(const k in st)if(k in d)st[k]=d[k];if(!(st.m in MATS))st.m=null;$('q').value=st.q||''}draw();if(!d?.keep&&location.hash)show(location.hash.slice(1))};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({...st,keep:true}));
draw();hot?.ready?hot.ready(start):start(hot?.data);

(async()=>{ // On claude.ai each signed-in viewer's shortlist is private to them and follows them across devices; elsewhere it stays in the browser
  if(!window.claude?.use)return;
  try{
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);const id=await user?.id();if(!db||!id)return;
    const col=db.collection('data/users/'+id);
    col.onSnapshot(async s=>{
      const next=new Set(s.docs.map(d=>cur(d.id)).filter(i=>byId.has(i)));
      if(!store){if(s.metadata?.fromCache)return;store=col;
        for(const [k,add] of early){add?next.add(k):next.delete(k);try{await put(col,k,add)}catch{say('Saved in this browser only')}}early.clear()}
      saved=next;local();draw()
    },()=>{store=null});
  }catch{}
})();
}
