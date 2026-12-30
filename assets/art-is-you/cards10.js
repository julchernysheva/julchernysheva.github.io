(()=>{
 const q=s=>document.querySelector(s),bar=q('#map-tools'),ds=q('#corpus'),art=q('#graph02'),quant=q('#quantum-app');
 if(!bar||!(ds||art||quant))return;
 const native=q('.map-filter9'),box=document.createElement('div');
 box.className='map-filter9';box.setAttribute('role','group');box.setAttribute('aria-label','Фильтры карты');
 q('#map-search9').after(box);
 const list=[...native.querySelectorAll(ds?'#filters button':art?'[data-filter]':'#home,#people,#tech,#org,#all')];
 if(!list.length)return;
 native.classList.remove('map-filter9');native.classList.add('original10');
 const sync=()=>{
  const idx=list.findIndex(b=>b.getAttribute('aria-pressed')==='true'||b.classList.contains('active'));
  [...box.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Math.max(idx,0))));
  bar.querySelector('[data-tool=filter]').classList.toggle('filtered',idx>0)
 };
 for(const [i,target] of list.entries()){
  let b=document.createElement('button');b.type='button';const full=target.textContent.trim();
  b.textContent=i?({'Действующая технология':'Технология','Художественный образ':'Образ','Научная публикация':'Публикация','Все 258':'Все'}[full]||full):'Карта';
  if(full!==b.textContent)b.title=full;
  b.onclick=()=>{q('.map-inspector:not([hidden]) :is(.back-graph,#clear-selection)')?.click();target.click();sync();b.focus({preventScroll:true})};
  box.append(b)
 }
 new MutationObserver(sync).observe(native,{subtree:true,attributes:true,attributeFilter:['aria-pressed','class']});sync();
 const pane=q(quant?'#quantum-map':'.pan9'),stage=document.createElement('div'),card=q('.detail-panel,#selection-card,#results');
 function header(){
  const top=document.createElement('div'),head=document.createElement('div');
  top.className='popup-bar';head.className='popup-head';
  const label=card.querySelector('#selected-kicker,.micro,small'),button=card.querySelector('button'),title=card.querySelector('h2');
  label.classList.add('popup-label');button.classList.add('popup-close');
  if(!quant)title.style.setProperty('font','400 var(--card-title-size, 26px)/var(--card-title-line, 30px) "IBM Plex Sans",sans-serif','important');
  top.append(label,button);head.append(title);
  const meta=card.querySelector('#card-brief,#selection-summary')||card.querySelector('p');
  if(meta)head.append(meta);
  if(art)card.firstElementChild.remove();
  card.prepend(top,head);
  card.setAttribute('aria-labelledby',title.id||(title.id='popup-title'));
  return button
 }
 let close;
 function sizeStage(){
  const left=stage.parentElement.getBoundingClientRect().left+parseFloat(getComputedStyle(stage.parentElement).paddingLeft);
  stage.style.setProperty('--stage-width',document.documentElement.clientWidth+'px');
  stage.style.setProperty('--stage-left',-left+'px');
 }
 stage.className='stage10';pane.before(stage);stage.append(pane,card);card.classList.add('map-inspector');card.setAttribute('role','dialog');
 sizeStage();new ResizeObserver(sizeStage).observe(stage.parentElement);window.addEventListener('resize',sizeStage);
 if(!quant){
  close=header();
  card.classList.add('study-card');
 }
 if(ds){
  const menu=q('#dataset-list');stage.after(menu);
  menu.querySelectorAll('small').forEach(n=>n.remove());
  const labels=['Биология','Мозг','Криохранение','Знания','Биография','Геном','Синтез'];
  menu.querySelectorAll('button').forEach((b,i)=>{const t=b.querySelector('strong');b.title=t.textContent+' датасет';t.textContent=labels[i];b.setAttribute('aria-label',labels[i]+' · '+b.title)});
  new MutationObserver(()=>{const b=menu.querySelector('[aria-pressed=true]');if(b&&menu.scrollWidth>menu.clientWidth)menu.scrollLeft+=b.getBoundingClientRect().left-menu.getBoundingClientRect().left-8}).observe(menu,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  card.querySelector('.case-return').onclick=()=>q('#dataset-list [aria-pressed=true]').click();
  q('#read-dataset').addEventListener('click',()=>card.hidden=true)
 }
 let opener;
 const targets='.map-wrap .node,#selection button,#dataset-list button,#graph [role=button],#network [role=button],.word-bubble,.frequency-index button';
 const remember=e=>{let b=e.target.closest(targets);if(b)opener=b};
 document.addEventListener('click',remember,true);document.addEventListener('keydown',remember,true);
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 let motion;
 let finishingClose=false;
 window.mapInspect=()=>{
  if(quant){
   close=header();
   close.addEventListener('click',restore);
   card.querySelector('.popup-head h2').style.setProperty('font','400 28px/32px "IBM Plex Sans",sans-serif','important');
   card.querySelector('.popup-label').style.setProperty('font','400 13px/18px "IBM Plex Mono",monospace','important');
  }
  if(ds)card.querySelector('.examples15 summary').textContent='Примеры · '+q('#case-list').children.length;

  card.querySelectorAll('details:not(#case-sources)').forEach(d=>d.open=false);
  motion?.cancel();
  card.scrollTop=0;card.tabIndex=-1;card.focus({preventScroll:true});
  const r=card.getBoundingClientRect();
  if(r.top<68||r.top>innerHeight-100)stage.scrollIntoView({block:'center',behavior:'instant'})
  if(!reducedMotion.matches)motion=card.animate({opacity:[0,1]},{duration:160,easing:'ease-out'});
 };
 function restore(){
  card.hidden=true;
  if(opener?.matches('.word-bubble'))opener=[...stage.querySelectorAll('.word-group')].find(g=>g.dataset.word===opener.dataset.word);
  if(opener&&!opener.isConnected)opener=[...stage.querySelectorAll('[role=button]')].find(g=>g.getAttribute('aria-label')===opener.getAttribute('aria-label'));
  opener?.focus({preventScroll:true})
 }
 if(close)close.addEventListener('click',restore);
 if(!quant)close.addEventListener('click',event=>{
  if(finishingClose||reducedMotion.matches||card.hidden)return;
  event.stopImmediatePropagation();
  const opacity=getComputedStyle(card).opacity;
  motion?.cancel();
  motion=card.animate({opacity:[opacity,0]},{duration:120,easing:'ease-in',fill:'forwards'});
  const closing=motion;
  closing.onfinish=()=>{
   if(motion!==closing||card.hidden)return;
   finishingClose=true;
   close.click();
   finishingClose=false;
   closing.cancel();
  };
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!card.hidden){e.preventDefault();e.stopImmediatePropagation();close.click()}},true);
})();
