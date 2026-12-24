{
async function copyLink(b){
  const s=b.parentElement.querySelector('.said');
  try{await navigator.clipboard.writeText(location.href);s.textContent='Link copied'}catch{s.textContent='Copying was blocked by the browser'}
}
// Swipe left for the next entry, right for the previous one. Touches near the screen edge are left to the phone's own back gesture,
// and mostly vertical or two-finger movements are ordinary scrolling and zooming
function swipe(){
  let at=null,busy=false;
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The old entry slides off the way the finger moved and the new one follows it in from the other side
  const slide=(from,to,done)=>{const m=document.querySelector('main.page');if(!m||still()){done?.();return}
    const at=x=>({transform:`translateX(${x*100}%)`,opacity:x?0:1});
    const run=m.animate([at(from),at(to)],{duration:done?160:220,easing:done?'ease-in':'ease-out',fill:done?'forwards':'none'});if(done)run.finished.then(done,()=>{})};
  const arrive=()=>{let d=0;try{d=+sessionStorage.getItem('eco-swipe');sessionStorage.removeItem('eco-swipe')}catch{}busy=false;if(d)slide(-d*.35,0)};
  arrive();
  // Coming back with the phone's back gesture restores the old page as it was left, so clear the slide-off
  addEventListener('pageshow',e=>{if(e.persisted){busy=false;document.querySelector('main.page')?.getAnimations().forEach(a=>a.cancel())}});
  addEventListener('touchstart',e=>{const t=e.touches[0];at=e.touches.length===1&&t.clientX>30&&t.clientX<innerWidth-30&&!(window.visualViewport?.scale>1.01)?[t.clientX,t.clientY,Date.now()]:null},{passive:true});
  addEventListener('touchcancel',()=>{at=null},{passive:true});
  addEventListener('touchend',e=>{
    if(!at||e.touches.length)return;const t=e.changedTouches[0],dx=t.clientX-at[0],dy=t.clientY-at[1],ms=Date.now()-at[2];at=null;
    if(Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy)||ms>800)return;
    const d=dx<0?-1:1,a=document.querySelectorAll('.turn a')[dx<0?1:0];if(busy||!a?.offsetParent)return;busy=true;
    slide(0,d*.35,()=>{
      // A link within this one file swaps the page in place; a link to another file loads a new page, which calls arrive itself
      if(a.getAttribute('href').startsWith('#'))addEventListener('hashchange',()=>setTimeout(arrive),{once:true});
      try{sessionStorage.setItem('eco-swipe',d)}catch{}
      a.click();
    });
  },{passive:true});
}
// An entry's own page: keep it on the shortlist, copy its address
const KEY='eco-saved',b=document.querySelector('[data-keep]'),id=b.dataset.keep,was=document.body.dataset.was;
const read=()=>{try{const s=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));if(was&&s.delete(was))s.add(id);return s}catch{return new Set()}};
const mark=()=>{const is=read().has(id);b.setAttribute('aria-pressed',is);b.querySelector('span').textContent=is?'Saved':'Save'};
b.onclick=()=>{const s=read();s.has(id)?s.delete(id):s.add(id);try{localStorage.setItem(KEY,JSON.stringify([...s]))}catch{document.querySelector('.said').textContent='This browser is blocking saved entries'}mark()};
document.querySelector('[data-copy]').onclick=e=>copyLink(e.currentTarget);
addEventListener('pageshow',mark);
swipe();
}
