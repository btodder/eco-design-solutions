// The main page. PAGES, src/shared.js and src/copy.js come before this in the built file
const $=i=>document.getElementById(i);
for(const k in MATS)document.documentElement.style.setProperty('--i-'+k,tileUrl(k));
const secs=JSON.parse($('data').textContent),all=flatten(secs);
const fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// named materials and status show on cards; themes show on the item's own page
const CARDTAGS=['Econyl','Econeer','Piñatex','Bananatex','Discontinued'];
for(const e of all)e.k=fold([e.t,e.d,e.more||'',e.sec,MATS[e.m][0],...e.tags].join(' '));
// Entries have their own files on the public site; the single-file copy opens them inside the page
const link=e=>PAGES?`entries/${e.id}/`:'#'+e.id;
// Renamed entries keep their old links and saves
const byId=new Map(all.map(e=>[e.id,e])),now=new Map(all.flatMap(e=>e.was.map(w=>[w,e.id]))),cur=i=>now.get(i)||i;

$('index').innerHTML=secs.map((s,i)=>{const e=all[LOOK[i]-1];return`<a href="#section-${i}"><i ${sw(e.m,e.n)}>${img(e,'',PAGES)}</i>${esc(s.name)}</a>`}).join('');
$('mats').innerHTML=Object.keys(MATS).map(m=>`<button data-m="${m}" aria-pressed="false"><i ${sw(m)}></i><span>${MATS[m][0]} <small>(${all.filter(e=>e.m===m).length})</small></span></button>`).join('');
const common=i=>{const c={};all.forEach(e=>{if(e.s===i&&e.m!=='systems')c[e.m]=(c[e.m]||0)+1});return Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,3).map(m=>MATS[m][0].toLowerCase())};
$('list').innerHTML=secs.map((s,i)=>{const c=common(i);return`<section class="sec" id="section-${i}" data-sec="${i}" ><div class="in"><header><div><h2>${esc(s.name)}</h2><p>${s.entries.length} entries, ${c.length>1?`most often in ${c.slice(0,-1).join(', ')} and ${c.at(-1)}`:`nearly all in ${c[0]}`}.</p></div></header><div class="grid">${all.filter(e=>e.s===i).map(e=>`<article id="entry-${e.n}"><div ${sw(e.m,e.n)}>${img(e,'',PAGES)}</div><div><h3><a href="${link(e)}"><i>${e.n}</i> <span></span></a></h3><p></p><div class="meta"><button data-m="${e.m}">${MATS[e.m][0]}</button>${e.tags.filter(t=>CARDTAGS.includes(t)).map(t=>`<a href="#tag-${slug(t)}">${esc(t)}</a>`).join('')}${e.src?`<a href="${esc(e.src)}" target="_blank" rel="noopener">Source</a>`:''}${e.buy?`<a href="${esc(e.buy.url)}" target="_blank" rel="noopener" aria-label="${esc(buyText(e.buy)+': '+e.t)}">${e.buy.quote?'Get a quote':'Buy'}</a>`:''}</div></div><button class="save" data-save="${e.id}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg></button></article>`).join('')}</div></div></section>`}).join('');
for(const e of all){e.el=$('entry-'+e.n);e.ti=e.el.querySelector('h3 span');e.tx=e.el.querySelector('p');e.sv=e.el.querySelector('.save')}

const st={q:'',s:null,m:null,fav:false,tag:null,list:null};let saved=new Set(),store=null,drawn=null;
const KEY='eco-saved';const stored=()=>{try{return new Set(JSON.parse(localStorage.getItem(KEY)||'[]').map(cur).filter(i=>byId.has(i)))}catch{return new Set()}};saved=stored();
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
    const base=words.every(w=>e.k.includes(w))&&(!st.fav||saved.has(e.id))&&(!st.tag||e.tags.includes(st.tag))&&(!st.list||st.list.has(e.id)),inS=st.s===null||e.s===st.s,inM=!st.m||e.m===st.m;
    if(base&&inS)cm[e.m]=(cm[e.m]||0)+1;if(base&&inM)cs[e.s]=(cs[e.s]||0)+1;
    e.ok=base&&inS&&inM;if(e.ok){n++;perSec[e.s]=1}
    e.el.hidden=!e.ok;
    if(wk!==drawn){hl(e.ti,e.t,words);hl(e.tx,e.d,words)}
    const is=saved.has(e.id);e.sv.setAttribute('aria-pressed',is);e.sv.setAttribute('aria-label',(is?'Remove from saved: ':'Save ')+e.t);
  }
  drawn=wk;
  const f=!!(st.q||st.s!==null||st.m||st.fav||st.tag||st.list);
  document.querySelectorAll('[data-sec]').forEach(x=>{x.hidden=!perSec[x.dataset.sec];x.querySelector('header p').hidden=f&&(st.q||st.m||st.fav||st.tag||st.list)});
  options($('fs'),'Section',secs.map((s,i)=>[i,s.name,cs[i]||0]),st.s);
  options($('fm'),'Type',Object.keys(MATS).map(m=>[m,MATS[m][0],cm[m]||0]),st.m);
  $('mats').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',st.m===b.dataset.m));
  $('n').textContent=st.list?`Shared list: ${n} ${n===1?'entry':'entries'}`:f?`${n} of ${all.length} entries${st.tag?' tagged '+st.tag:''}`:'';$('n').parentElement.hidden=!f;
  $('clr').hidden=!f;$('fav').textContent=`Saved: ${saved.size}`;$('fav').setAttribute('aria-pressed',st.fav);$('lk').hidden=$('cp').hidden=$('pr').hidden=!listed().length;$('take').hidden=!(st.list&&[...st.list].some(i=>!saved.has(i)));$('list').classList.toggle('faved',st.fav);
  marks();requestAnimationFrame(()=>place());
  $('none').hidden=!!n;$('none').textContent=st.list&&!st.list.size?'This list link has no entries we recognize.':st.fav&&!saved.size?'Nothing saved yet. Use the bookmark button on any entry’s page to add it to your shortlist.':'No entries match. Try a shorter word, or clear the filters.';
}
const bar=document.querySelector('.bar'),results=()=>scrollTo({top:document.querySelector('main').getBoundingClientRect().top+scrollY-bar.offsetHeight,behavior:'instant'});
function clear(keepLink){if(!keepLink&&st.list&&location.hash.startsWith('#list='))history.replaceState(null,'',location.pathname+location.search);Object.assign(st,{q:'',s:null,m:null,fav:false,tag:null,list:null});$('q').value='';draw()}
// The entries a shared link, or the Saved view, is showing: what gets copied or printed
const listed=()=>st.list||st.fav?all.filter(e=>e.ok&&(st.list||saved).has(e.id)):[];
const SITE='https://btodder.github.io/eco-design-solutions/';
const listLink=()=>SITE+'#list='+listed().map(e=>e.id).join('.');
function sheet(){
  $('sheet')?.remove();const rows=listed();if(!rows.length||$('home').hidden)return;
  const d=document.createElement('div');d.id='sheet';
  d.innerHTML=`<h1>Eco-conscious design</h1><p>${rows.length} ${rows.length===1?'entry':'entries'} · ${SITE}</p>`+rows.map(e=>`<div class="row">${e.ph?`<img src="images/small/${e.ph.file}" alt="">`:'<i></i>'}<div><h2>${esc(e.t)}</h2><p><small>${esc(secs[e.s].name)} · Carbon saving: ${e.proof}</small></p><p>${esc(e.d)}</p><p><b>Why it helps:</b> ${esc(e.why)}</p>${e.buy?`<p>${esc(buyText(e.buy))}: ${esc(e.buy.url)}</p>`:''}<p><small>${SITE}entries/${e.id}/</small></p></div></div>`).join('');
  document.body.append(d);document.body.classList.add('printing');
}
let back=0,from='';
const STRIP='<header class="strip"><div class="in">'+'<nav aria-label="Main">'+document.querySelector('#home .logo').outerHTML+document.querySelector('#home nav.ends').innerHTML+'</nav>'+'</div></header>';
function show(id){ // Section, material, entry or any other anchor
  const e=byId.get(cur(id));
  if(e&&PAGES){location.replace(link(e));return}
  const about=id==='about';
  if(about&&PAGES){location.replace('about/');return}
  const before=/^before(-\w+)?$/.test(id);
  const green=id==='greenwashing'||GREEN.some(g=>g.id===id),greenId=id==='greenwashing'?'':id;
  if(green&&PAGES){location.replace('greenwashing/'+(greenId&&'#'+greenId));return}
  if(before&&PAGES){location.replace('before/'+(id==='before'?'':'#'+id));return}
  if(!$('page').hidden||e||about||before||green){
    if($('page').hidden){back=scrollY;from=last}
    const open=!!(e||about||before||green);$('page').hidden=!open;$('home').hidden=open;document.title=e?e.t:about?'About':before?'Before you specify':green?'Greenwashing':'Eco-conscious design';
    if(open){$('page').innerHTML=(e?entryStrip(e,''):STRIP)+(e?entryPage(e,all,'',link):before?beforePage(''):green?greenPage(GREEN,''):$('aboutpage').innerHTML);marks();scrollTo({top:0,behavior:'instant'});if(before&&id!=='before')$(id)?.scrollIntoView({behavior:'instant'});return}
    if(id===from){scrollTo({top:back,behavior:'instant'});return}
  }
  const shared=/^list=(.*)$/.exec(id);
  if(shared){clear(true);st.list=new Set(shared[1].split('.').map(cur).filter(i=>byId.has(i)));draw();results();return}
  const m=/^material-(\w+)$/.exec(id);
  if(m&&m[1] in MATS){clear();st.m=m[1];draw();results();return}
  const tag=/^tag-(.+)$/.exec(id),name=tag&&all.flatMap(e=>e.tags).find(t=>slug(t)===tag[1]);
  if(name){clear();st.tag=name;draw();results();return}
  if(/^section-\d$/.test(id))clear();
  const sec=/^section-(\d)$/.exec(id);if(sec&&$('list').classList.contains('pics')){draw();toSection(+sec[1]);return}
  if(id)$(id)?.scrollIntoView();
}
const marks=()=>document.querySelectorAll('[data-keep]').forEach(b=>{const is=saved.has(b.dataset.keep);b.setAttribute('aria-pressed',is);b.title=is?'Remove from saved':'Save';b.setAttribute('aria-label','Save')});
function say(t){$('msg').textContent=t}
const early=new Map();
async function put(col,id,add){const old=byId.get(id).was;if(add)await col.doc(id).set({saved:true});else{await col.doc(id).delete();for(const w of old)await col.doc(w).delete()}}
async function toggle(id){
  const add=!saved.has(id);add?saved.add(id):saved.delete(id);local();draw();
  if(!store){early.set(id,add);return}
  try{await put(store,id,add)}catch{say('Saved in this browser only')}
}
$('q').addEventListener('input',e=>{st.q=e.target.value;draw();results()});
$('fs').onchange=e=>{st.s=e.target.value===''?null:+e.target.value;draw();results()};
$('fm').onchange=e=>{st.m=e.target.value||null;draw();results()};
$('fav').onclick=()=>{if(st.list)clear();st.fav=!st.fav;say('');draw();results()};
$('clr').onclick=()=>{clear();results()};
// Pictures view runs as one unbroken grid. A pill at the foot of the screen names the category on screen and jumps to another
const jump=$('jump'),first=i=>all.find(e=>e.s===i&&e.ok!==false)?.el,under=()=>document.querySelector('.bar').offsetHeight;
const toSection=i=>{const el=first(i);if(el)scrollTo({top:el.getBoundingClientRect().top+scrollY-under()-6,behavior:'instant'});place()};
function place(){
  const list=$('list'),r=list.getBoundingClientRect(),top=under();
  jump.hidden=!list.classList.contains('pics')||r.top>innerHeight*.7||r.bottom<top+120;
  if(jump.hidden)return;
  const shown=secs.map((s,i)=>i).filter(i=>first(i));let now=shown[0];
  for(const i of shown)if(first(i).getBoundingClientRect().top<=top+24)now=i;
  const key=shown.join();if(jump.dataset.key!==key){jump.dataset.key=key;jump.innerHTML=shown.map(i=>`<option value="${i}">${esc(secs[i].name)}</option>`).join('')}
  jump.value=now;
}
jump.onchange=()=>toSection(+jump.value);
addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
$('rnd').onclick=()=>{location.href=link(all[Math.floor(Math.random()*all.length)])};
$('lk').onclick=async()=>{try{await navigator.clipboard.writeText(listLink());say('Link copied')}catch{say('Copying was blocked by the browser')}};
$('pr').onclick=async()=>{sheet();await Promise.all([...document.querySelectorAll('#sheet img')].map(i=>i.decode().catch(()=>{})));print()};
addEventListener('beforeprint',()=>{if(!$('sheet'))sheet()});
addEventListener('afterprint',()=>{$('sheet')?.remove();document.body.classList.remove('printing')});
$('take').onclick=async()=>{say('');for(const i of [...st.list])if(!saved.has(i))await toggle(i);if(!$('msg').textContent)say('Saved to your list')};
$('cp').onclick=async()=>{const t=listed().map(e=>`${e.n}. ${e.t}. ${e.d}`).join('\n\n');try{await navigator.clipboard.writeText(t);say('Copied')}catch{say('Copying was blocked by the browser')}};
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-m],[data-save],[data-keep],[data-copy],a[href^="#"]');if(!b)return;
  if(b.dataset.save||b.dataset.keep)toggle(b.dataset.save||b.dataset.keep);
  else if('copy' in b.dataset)copyLink(b);
  else if(b.dataset.m){const v=b.dataset.m;st.m=st.m===v?null:v;draw();results()}
  else{const id=b.getAttribute('href').slice(1);ev.preventDefault();if(id==='top'&&!$('page').hidden&&b.closest('footer')){scrollTo({top:0});return}if(location.hash.slice(1)===id)show(id);else location.hash=id}
});
// Saves made on an entry's own page show here after going back
addEventListener('pageshow',e=>{if(e.persisted&&!store){saved=stored();draw()}});
// Text moves when the web font arrives, so keep the linked section in place for a few seconds, unless the reader moves on
if(/^#(section|entry)-/.test(location.hash)){
  const o=new ResizeObserver(()=>{const h=location.hash.slice(1),n=/^section-(\d)$/.exec(h);if(n&&$('list').classList.contains('pics'))toSection(+n[1]);else document.getElementById(h)?.scrollIntoView({behavior:'instant'})}),stop=()=>o.disconnect();
  o.observe($('list'));o.observe(document.body);setTimeout(stop,5000);
  for(const t of ['wheel','touchstart','keydown','pointerdown'])addEventListener(t,stop,{once:true,passive:true});
}
swipe();
let last=location.hash.slice(1);
addEventListener('hashchange',()=>{const id=location.hash.slice(1);show(id);last=id});

const start=d=>{if(d&&typeof d==='object'){for(const k in st)if(k in d)st[k]=d[k];st.list=null;if(!(st.m in MATS))st.m=null;$('q').value=st.q||''}draw();if(location.hash&&(!d?.keep||byId.has(cur(location.hash.slice(1)))))show(location.hash.slice(1))};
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
