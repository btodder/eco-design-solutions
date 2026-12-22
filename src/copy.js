async function copyLink(b){
  const s=b.parentElement.querySelector('.said');
  try{await navigator.clipboard.writeText(location.href);s.textContent='Link copied'}catch{s.textContent='Copying was blocked by the browser'}
}
