(()=>{document.querySelectorAll('.image-slider').forEach(root=>{const slides=[...root.querySelectorAll('.slider-item')],track=root.querySelector('.slider-track');let i=0;const show=n=>{i=(n+slides.length)%slides.length;slides.forEach((s,j)=>s.hidden=j!==i);root.querySelector('.slider-counter').textContent=(i+1)+' / '+slides.length;};root.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>show(i+Number(b.dataset.step))));track.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();show(e.key==='Home'?0:e.key==='End'?slides.length-1:i+(e.key==='ArrowRight'?1:-1));}});let start=null;
function beginSwipe(e){start=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null}
function endSwipe(e){
 const p=start;start=null;if(!p||e.touches.length||!e.changedTouches.length)return;
 const t=e.changedTouches[0],dx=t.clientX-p[0],dy=t.clientY-p[1];
 if(Math.abs(dx)>Math.max(55,Math.abs(dy)*1.3))show(i+(dx<0?1:-1));
}
function bindSwipe(node){
 node.addEventListener('touchstart',beginSwipe,{passive:true});
 node.addEventListener('touchcancel',()=>{start=null},{passive:true});
 node.addEventListener('touchend',endSwipe,{passive:true});
}
bindSwipe(track);show(0);});})();