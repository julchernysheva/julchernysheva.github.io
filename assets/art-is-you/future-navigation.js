(()=>{
 const nav=document.querySelector('.future-nav');
 const radar=document.querySelector('#fc-detail');
 const target=nav.querySelector('a[href="'+(radar?'/lectures/methods/':'/lectures/forecasts/')+'"]');
 const base=target.href;
 const link=document.createElement('a');
 link.className='future-switch';
 nav.closest('main').append(link);
 function sync(){
  const source=radar?radar.querySelector('a[href*="/methods/#m"]'):document.querySelector('.method:not([hidden]) .radref a');
  target.href=source ? source.pathname+source.hash : base;
  link.hidden=!source;
  if(!source)return;
  link.href=target.href;
  link.textContent=radar?'Перейти к методу '+source.textContent.replace(/^Метод /,'').replace('↗','→'):'← Вернуться на радар · прогноз '+source.hash.split('-').pop();
 }
 const observer=new MutationObserver(sync);
 if(radar)observer.observe(radar,{childList:true,subtree:true});
 else document.querySelectorAll('.method').forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['hidden']}));
 sync();
})();