async function copyLink(b){
  const s=b.parentElement.querySelector('.said');
  try{await navigator.clipboard.writeText(location.href);s.textContent='Link copied'}catch{s.textContent='Copying was blocked by the browser'}
}
// Swipe left for the next entry, right for the previous one. Touches near the screen edge are left to the phone's own back gesture,
// and mostly vertical or two-finger movements are ordinary scrolling and zooming
function swipe(){
  let at=null;
  addEventListener('touchstart',e=>{const t=e.touches[0];at=e.touches.length===1&&t.clientX>30&&t.clientX<innerWidth-30&&!(window.visualViewport?.scale>1.01)?[t.clientX,t.clientY,Date.now()]:null},{passive:true});
  addEventListener('touchcancel',()=>{at=null},{passive:true});
  addEventListener('touchend',e=>{
    if(!at||e.touches.length)return;const t=e.changedTouches[0],dx=t.clientX-at[0],dy=t.clientY-at[1],ms=Date.now()-at[2];at=null;
    if(Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy)||ms>800)return;
    const a=document.querySelectorAll('.turn a')[dx<0?1:0];if(a?.offsetParent)a.click();
  },{passive:true});
}
