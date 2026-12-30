// An entry's own page: keep it on the shortlist, copy its address
const KEY='eco-saved',b=document.querySelector('[data-keep]'),id=b.dataset.keep,was=document.body.dataset.was;
const read=()=>{try{const s=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));for(const w of (was||'').split(' '))if(s.delete(w))s.add(id);return s}catch{return new Set()}};
const mark=()=>{const is=read().has(id);b.setAttribute('aria-pressed',is);b.title=is?'Remove from saved':'Save';b.setAttribute('aria-label','Save')};
b.onclick=()=>{const s=read();s.has(id)?s.delete(id):s.add(id);try{localStorage.setItem(KEY,JSON.stringify([...s]))}catch{document.querySelector('.said').textContent='This browser is blocking saved entries'}mark()};
document.querySelector('[data-copy]').onclick=e=>copyLink(e.currentTarget);
addEventListener('pageshow',mark);
swipe();
