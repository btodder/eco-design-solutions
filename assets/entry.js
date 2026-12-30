{
async function copyLink(b){
  const s=b.parentElement.querySelector('.said');
  try{await navigator.clipboard.writeText(location.href);s.textContent='Link copied'}catch{s.textContent='Copying was blocked by the browser'}
}
// Swipe left for the next entry, right for the previous one. The entry follows the finger. Touches at the left edge are left
// to the phone's back gesture; mostly vertical or two-finger movements are ordinary scrolling and zooming
function swipe(){
  let at=null,busy=false;
  const page=()=>document.querySelector('main.page');
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Positions are fractions of the screen width
  const slide=(from,to,done)=>{const m=page();if(!m||still()){done?.();return}
    const at=x=>({transform:`translateX(${x*100}%)`});
    const run=m.animate([at(from),at(to)],{duration:260,easing:'cubic-bezier(.25,.8,.35,1)',fill:done?'forwards':'none'});m.style.transform='';if(done)run.finished.then(done,()=>{})};
  // Start the arrival after the first frame is on screen, so it is not over before the new page shows
  const arrive=()=>{let d=0;try{d=+sessionStorage.getItem('eco-swipe');sessionStorage.removeItem('eco-swipe')}catch{}busy=false;const m=page();if(!d||!m||still())return;
    m.style.transform=`translateX(${-d*100}%)`;requestAnimationFrame(()=>requestAnimationFrame(()=>slide(-d,0)))};
  const link=dx=>{const a=document.querySelectorAll('.turn a')[dx<0?1:0];return a?.offsetParent?a:null};
  const drop=()=>{if(at?.x){slide(at.x/innerWidth,0)}at=null};
  arrive();
  // Coming back with the phone's back gesture restores the old page as it was left, so clear the slide-off
  addEventListener('pageshow',e=>{if(e.persisted){busy=false;const m=page();if(m){m.getAnimations().forEach(a=>a.cancel());m.style.transform=''}}});
  addEventListener('touchstart',e=>{const t=e.touches[0];drop();
    if(!busy&&e.touches.length===1&&t.clientX>30&&page()?.offsetParent&&!(window.visualViewport?.scale>1.01))at={px:t.clientX,py:t.clientY,x:0,drag:false}},{passive:true});
  addEventListener('touchmove',e=>{
    if(!at)return;if(e.touches.length>1){drop();return}
    const t=e.touches[0],dx=t.clientX-at.px,dy=t.clientY-at.py;
    if(!at.drag){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;if(Math.abs(dx)<2*Math.abs(dy)){at=null;return}at.drag=true}
    // With no entry that way the page only gives a little
    at.x=link(dx)?dx:dx/4;if(!still())page().style.transform=`translateX(${at.x}px)`;
  },{passive:true});
  addEventListener('touchcancel',drop,{passive:true});
  addEventListener('touchend',e=>{
    if(!at||e.touches.length)return;const t=e.changedTouches[0],dx=t.clientX-at.px,dy=t.clientY-at.py,a=link(dx);
    if(!a||Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy)){drop();return}
    const d=dx<0?-1:1,from=at.x/innerWidth;at=null;busy=true;
    slide(from,d,()=>{
      // A link within this one file swaps the page in place; a link to another file loads a new page, which calls arrive itself
      if(a.getAttribute('href').startsWith('#'))addEventListener('hashchange',()=>setTimeout(()=>{page()?.getAnimations().forEach(x=>x.cancel());arrive()}),{once:true});
      try{sessionStorage.setItem('eco-swipe',d)}catch{}
      a.click();
    });
  },{passive:true});
}
// An entry's own page: keep it on the shortlist, copy its address
const KEY='eco-saved',b=document.querySelector('[data-keep]'),id=b.dataset.keep,was=document.body.dataset.was;
const read=()=>{try{const s=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));for(const w of (was||'').split(' '))if(s.delete(w))s.add(id);return s}catch{return new Set()}};
const mark=()=>{const is=read().has(id);b.setAttribute('aria-pressed',is);b.title=is?'Remove from saved':'Save';b.setAttribute('aria-label','Save')};
b.onclick=()=>{const s=read();s.has(id)?s.delete(id):s.add(id);try{localStorage.setItem(KEY,JSON.stringify([...s]))}catch{document.querySelector('.said').textContent='This browser is blocking saved entries'}mark()};
document.querySelector('[data-copy]').onclick=e=>copyLink(e.currentTarget);
addEventListener('pageshow',mark);
swipe();
}
