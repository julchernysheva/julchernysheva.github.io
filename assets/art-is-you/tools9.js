(()=>{
const q=s=>document.querySelector(s),ri=q('#ri-map'),quant=q('#quantum-app'),art=q('#graph02'),ds=q('#corpus'),root=ri?.parentElement||quant||art||ds;
if(!root)return;
const paths={filter:'M3 7h5m4 0h9M3 17h10m4 0h4M8 4v6m8 4v6',search:'M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5',minus:'M5 12h14',plus:'M5 12h14M12 5v14',expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',shrink:'M10 4v6H4m10-6v6h6m-6 10v-6h6m-10 6v-6H4'};
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
let bar=document.createElement('div');bar.id='map-tools';bar.setAttribute('role','group');bar.setAttribute('aria-label','Управление картой');
let btn=(k,label,text='')=>'<button type="button" data-tool="'+k+'" title="'+label+'" aria-label="'+label+'">'+icon(k)+text+'</button>';
bar.innerHTML=btn('filter','Фильтры','Фильтры')+btn('search','Поиск','Поиск')+'<span class="space"></span>'+btn('minus','Уменьшить')+btn('plus','Увеличить')+btn('expand','На весь экран');
const entry=root.querySelector(':scope > #map-entry');
if(entry)entry.after(bar);else root.prepend(bar);
if(ri)root.classList.add('ri-tools9');
let buttons=Object.fromEntries([...bar.children].filter(e=>e.dataset.tool).map(e=>[e.dataset.tool,e]));
let state='',inner,scale=1,scroll=0;
const panel=document.createElement('div');panel.id='map-search9';panel.hidden=true;panel.innerHTML='<input type="search" aria-label="Поиск по карте"><button type="button">Найти</button><div role="status"></div>';bar.after(panel);
const input=panel.querySelector('input'),hits=panel.lastChild;
input.placeholder=ri?'Найти учёного или организацию':art?'Найти слово':ds?'Найти датасет или пример':'Найти узел';
const filter=ds?q('#tools'):art?q('#graph02 .controls'):quant?q('#quantum-app .shell>nav'):null;
if(ds){filter.querySelector('summary').hidden=true;filter.open=true}
if(filter)filter.classList.add('map-filter9');
if(ri){
 const group=document.createElement('div');group.className='map-filter9';panel.after(group);
 const choices=[['Карта','[data-mode=MAP]'],['Люди','[data-mode=PEOPLE]'],['Технологии','[data-mode=TECH]'],['Компании','[data-mode=COMPANY]'],['Выбор Ивана Оселедца','#oseledetsChoice']];
 for(let [label,sel] of choices){const b=document.createElement('button');b.type='button';b.textContent=label==='Выбор Ивана Оселедца'?'Выбор Оселедца':label;b.title=label;b.setAttribute('aria-pressed',String(label==='Карта'));b.onclick=()=>{if(!inner)return;inner.querySelector(sel)?.click();for(let t of group.children)t.setAttribute('aria-pressed',String(t===b));buttons.filter.classList.toggle('filtered',b!==group.firstChild);set('filter')};group.append(b)}
 const bind=()=>{let f=ri.querySelector('iframe');if(!f)return;
 function ready(){
 let d=f.contentDocument;if(!d?.querySelector('#app')||d===inner)return;
 inner=d;let link=d.createElement('link');link.rel='stylesheet';link.href='/assets/art-is-you/tools9-ri.css?v=map-nav-3';d.head.append(link);
 d.addEventListener('keydown',escape);d.addEventListener('click',e=>{if(e.target.closest('[data-mode],#oseledetsChoice,#entitySearchResults button,.hist-node,.modern-node'))set('')});
 const drawer=d.getElementById('drawer');
 if(drawer){
  let open=drawer.classList.contains('open');
  new MutationObserver(()=>{
   const next=drawer.classList.contains('open');
   if(next&&!open&&matchMedia('(max-width:600px)').matches)requestAnimationFrame(()=>{
    if(!drawer.classList.contains('open'))return;
    const close=drawer.querySelector('.close');
    if(!close)return;
    const frame=f.getBoundingClientRect(),control=close.getBoundingClientRect();
    const header=[...document.querySelectorAll('art-is-you-header header')].find(e=>e.getClientRects().length);
    const safeTop=Math.max(0,header?.getBoundingClientRect().bottom||0);
    if(frame.top+control.top<safeTop||frame.top+control.bottom>window.innerHeight){
     bar.scrollIntoView({block:'start',behavior:'instant'});
    }
    close.focus({preventScroll:true});
   });
   open=next;
  }).observe(drawer,{attributes:true,attributeFilter:['class']});
 }
 set(state)}
 f.addEventListener('load',ready);ready()};
 new MutationObserver(bind).observe(ri,{childList:true,subtree:true});bind()
}
let pane,svg;
if(ds||art){
 svg=q(ds?'#graph':'#network');pane=svg.parentNode;
 if(ds){pane=document.createElement('div');svg.before(pane);pane.append(svg)}
 pane.classList.add('pan9');
}
function set(mode){
 state=mode;root.dataset.mode9=state;
 for(let k of ['filter','search'])buttons[k].setAttribute('aria-expanded',String(state===k));
 panel.hidden=state!=='search';
 if(inner)inner.documentElement.dataset.mode9='';
 if(mode==='search'&&(ri||quant))hits.replaceChildren();if(mode==='search')requestAnimationFrame(()=>{input.focus({preventScroll:true})})
}
function search(){
 let key=input.value.trim().toLocaleLowerCase('ru').replaceAll('ё','е');hits.replaceChildren();
 if(!key){input.focus();return}
 if(ri||quant){
 let options=[];
 if(ri){
 const source=inner?.querySelector('#entitySearchInput');if(!source){hits.textContent='Карта загружается';return}
 source.value=input.value;source.dispatchEvent(new Event('input',{bubbles:true}));
 options=[...inner.querySelectorAll('#entitySearchResults .search-result')];
 }else{
 q('#query').value=input.value;q('#find').click();
 if(!q('#results').hidden){set('');return}
 options=[...q('#selection').querySelectorAll('button')].slice(1)
 }
 if(!options.length)hits.textContent='Совпадений нет';
 for(let option of options){
 const b=document.createElement('button');b.type='button';b.textContent=option.querySelector('.search-result-title')?.textContent||option.textContent;
 b.onclick=()=>{set('');option.click()};hits.append(b)}
 return
 }
 let nodes=[...root.querySelectorAll(ds?'#graph g[role=button]':'.word-group')];
 let found=nodes.filter(e=>(e.dataset.word||e.getAttribute('aria-label')||'').toLocaleLowerCase('ru').replaceAll('ё','е').includes(key));
 if(!found.length)hits.textContent='Совпадений нет';
 for(let node of found){let b=document.createElement('button');b.type='button';b.textContent=node.dataset.word||node.getAttribute('aria-label');b.onclick=()=>{set('');node.dispatchEvent(new MouseEvent('click',{bubbles:true}))};hits.append(b)}
}
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();search()}};panel.querySelector('button').onclick=search;
input.oninput=()=>{hits.replaceChildren();if(!input.value&&quant)q('#selection button')?.click()};
function zoom(dir){
 if(ri){inner?.getElementById(dir>0?'zoomInBtn':'zoomOutBtn')?.click();return}
 if(quant){q(dir>0?'#plus':'#minus').click();return}
 let x=(pane.scrollLeft+pane.clientWidth/2)/pane.scrollWidth,y=(pane.scrollTop+pane.clientHeight/2)/pane.scrollHeight;
 let base=svg.getBoundingClientRect().width/scale;
 scale=Math.max(.5,Math.min(3,scale+dir*.25));
 if(scale===1){svg.style.removeProperty('width');svg.style.removeProperty('max-width');svg.style.removeProperty('min-width');svg.style.removeProperty('height')}
 else{svg.style.setProperty('max-width','none','important');svg.style.setProperty('min-width','0','important');svg.style.setProperty('width',base*scale+'px','important');svg.style.setProperty('height','auto','important')}
 pane.scrollLeft=x*pane.scrollWidth-pane.clientWidth/2;pane.scrollTop=y*pane.scrollHeight-pane.clientHeight/2;
 buttons.minus.disabled=scale===.5;buttons.plus.disabled=scale===3
}
function full(){
 const on=!root.classList.contains('expanded9');
 if(on)scroll=window.scrollY;
 root.classList.toggle('expanded9',on);
 document.documentElement.classList.toggle('lock9',on);
 let b=buttons.expand;b.innerHTML=icon(on?'shrink':'expand');b.title=on?'Свернуть':'На весь экран';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(on));
 window.dispatchEvent(new Event('resize'));
 if(!on)window.scrollTo({top:scroll,behavior:'instant'});else root.scrollTop=0;
}
function escape(e){if(e.key!=='Escape'||e.defaultPrevented||document.querySelector('.map-inspector:popover-open')||inner?.querySelector('#drawer.open'))return;
 if(state){let b=buttons[state];set('');b.focus({preventScroll:true})}else if(root.classList.contains('expanded9'))full()}
document.addEventListener('keydown',escape);
bar.onclick=e=>{let k=e.target.closest('button')?.dataset.tool;if(!k)return;if(k==='expand')full();else if(k==='minus'||k==='plus')zoom(k==='plus'?1:-1);else set(state===k?'':k)};
if(filter)filter.addEventListener('click',e=>{if(e.target.closest('button')){let b=e.target.closest('button');buttons.filter.classList.toggle('filtered',!['Все','Все материалы','Обзор · 70','Все 258'].includes(b.textContent)&&b.getAttribute('aria-pressed')!=='false')}})
if(quant)new MutationObserver(()=>{buttons.filter.classList.toggle('filtered',!!filter.querySelector('#people[aria-pressed=true],#tech[aria-pressed=true],#org[aria-pressed=true]'))}).observe(filter,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
root.classList.add('unified9');set('');
})();
