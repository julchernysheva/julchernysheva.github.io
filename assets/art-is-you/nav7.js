(()=>{
const menu=document.querySelector('.mo-switch'),toggle=menu.querySelector('summary');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;toggle.focus()}});
document.addEventListener('click',e=>{if(menu.open&&(!menu.contains(e.target)||e.target.closest('a')))menu.open=false});
menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false});
const host=document.querySelector('.ri-application');
if(host){function style(){const f=host.querySelector('iframe');if(!f)return;const add=()=>{const d=f.contentDocument;if(!d?.head||d.getElementById('maps-card-css'))return;const close=d.querySelector('#drawer .close');if(close)close.textContent='Закрыть ×';const l=d.createElement('link');l.id='maps-card-css';l.rel='stylesheet';l.href='/assets/art-is-you/nav7-ri.css?v=18';d.head.append(l)};f.addEventListener('load',add);add()}
new MutationObserver(style).observe(host,{childList:true});style()}
})();
(()=>{
 const footer=document.querySelector('#ay-series.map-bottom + footer.ay-site-footer');
 if(!footer)return;
 const media=matchMedia('(max-width:760px)');
 function matchType(){
  const h=footer.querySelector('.ay-site-footer__profile h2');
  if(!h)return;
  h.style.setProperty('font','400 '+(media.matches?'26px/30px':'32px/36px')+' "IBM Plex Sans",sans-serif','important');
  h.style.setProperty('letter-spacing','-.025em','important');
  h.style.setProperty('margin','0','important')
 }
 matchType();media.addEventListener('change',matchType);
 new MutationObserver(matchType).observe(footer,{childList:true,subtree:true})
})();
