(()=>{'use strict';
const graphItems=[
{key:'ri',id:'01',title:'|RU| Интеллект',category:'INTELLECTUAL HISTORY',question:'Как идеи, люди и институты складываются в историю вычислительной культуры?',process:'Люди → школы → методы → технологии.',result:'История технологий складывается из траекторий передачи знания между поколениями и институциями, а не из изолированных эпох.',route:'/research/russian-intellect/',image:'/assets/art-is-you/research/russian-intellect-current-neutral.png',alt:'Актуальная нейтральная карта исследования «Русский интеллект»',evidence:'selected-route'},
{key:'reverse',id:'02',title:'Обратный промпт',category:'MACHINE READING',question:'Что сохраняется и теряется, когда произведение переводится из изображения в текст и обратно?',process:'Оригинал → экфрасис → промпт → две системы → сопоставление.',result:'Корпус показывает диапазон машинных операций — от прерывания до нормализации, редукции и перекодировки.',route:'/research/reverse-prompt/',alt:'Кейс 04 · Слева направо — работа Полины Шелест, реконструкции Алисы AI и Kandinsky'},
{key:'field',id:'03',title:'Полевые исследования',category:'FIELD METHODS',question:'Как наблюдение территории превращается в проектное решение?',process:'Территория → наблюдение → метод → материал.',result:'Территория меняет проект через наблюдение, архив, поведение, материал и моделирование, переводя условия места в художественную форму.',route:'/research/lab/',image:'/assets/static.tildacdn.com/Arch_2019_artre003.jpeg',alt:'Arch_2019: наблюдение, найденный объект и проектная трансформация'},
{key:'prearchive',id:'04',title:'Преархив',category:'MEMORY & EVIDENCE',question:'Почему сконструированное прошлое начинает выглядеть как документ?',process:'Кейс → режим документа → механизм доверия → сопоставление.',result:'Документ может создавать прошлое, авторов, институции и материальные следы для вымышленного мира.',route:'/protoarchive/',image:'/assets/art-is-you/research/prearchive-vertical-temp.png',alt:'Документ и типология исследования «Преархив»'},
{key:'living',id:'05',title:'Живое как медиум',category:'LIVING SYSTEMS',question:'Что меняется в произведении, когда живое становится героем?',process:'Объект → модель → материал → действующая система.',result:'Сопоставление показывает изменение художественной операции с живым — от описания и моделирования к включению в материал и условия работы.',route:'/research/russian-bioart-history/',image:'./assets/living-microbial-agar-snob-2026.jpg',alt:'Микробиальное искусство на агаре: иллюстрация к авторской статье о биоарте'},
{
  "key": "quantum",
  "id": "06",
  "title": "Квантовая запутанность",
  "category": "QUANTUM TECHNOLOGIES",
  "question": "Как связаны научные школы, современные исследователи и компании, которые работают с квантовыми технологиями в России?",
  "process": "Выберите учёного, технологию или компанию, чтобы проследить связи и проверить их по источникам.",
  "result": "258 узлов · 264 связи",
  "route": "/research/quantum-technologies/",
  "image": "/research/quantum-technologies/map.png",
  "alt": "Фрагмент карты квантовых технологий"
},
{
  "key": "artakt",
  "id": "07",
  "title": "АртАкт. Слова",
  "category": "LANGUAGE ATLAS",
  "question": "Какими словами описывают вечное?",
  "process": "Исследуем язык художников, обращаясь к пяти понятиям: любви, ненависти, жизни, смерти и мечте.",
  "result": "Ранняя версия атласа: частоты и состав выборки уточняются.",
  "route": "/research/artakt-language/",
  "image": "/research/artakt-preview.svg",
  "alt": "Предпросмотр частотного атласа пяти понятий"
},
{
  "key": "dialogue-with-machine",
  "id": "08",
  "title": "Диалог с машиной",
  "category": "HUMAN–TECHNOLOGY RESEARCH",
  "question": "Где проходит граница между интеллектуальным партнёрством с ИИ и потерей самостоятельности мышления?",
  "process": "Диалог исследует влияние ИИ на мышление, решения и развитие человека.",
  "result": "Граф показывает, как меняется понимание этих вопросов в ходе диалога.",
  "route": "/research/human-ai-partnership/",
  "image": "/research/dialogue-overview.svg",
  "alt": "Единый граф за шесть дней · 65 понятий · 114 связей"
}
];
const groups={
  studies:['dialogue-with-machine','reverse','living','prearchive','field'],
  models:['ri','quantum','dataset','artakt'],
  radar:["code-radar", "smart-radar", "art-radar", "fashion-radar", "poetry-radar", "changes", "living-radar", "memory-radar", "worlds-radar", "future-radar"]
};
const catalog=new Map(graphItems.map(i=>[i.key,i]));
catalog.set('ri',{...catalog.get('ri'),title:'Русский интеллект'});
catalog.set('dataset',{
  title:'Русский датасет воскрешения',category:'DATASET',route:'/research/russian-resurrection-dataset/',
  image:'./dataset.svg',alt:'Семь датасетов от биологического до интегрального',
  question:'Из каких данных можно заново собрать человека?',
  process:'Сопоставление исторических идей, научных экспериментов и современных технологий.',
  label:'ТИПЫ ДАННЫХ',result:'Останки, кровь, работа мозга, сохранённое тело, знания, биография и цифровые следы.'
});
Object.entries({"code-radar": {"title": "Русский код", "route": "/research/radar/russkiy-kod/", "question": "Какие мечты русской культуры о человеке и мире смогут осуществиться благодаря новым технологиям?", "category": "CHANGE RADAR", "image": "./radar-art/Code.svg", "alt": "Великий русский интеллект · Счастливая семья · Счастливое детство · Русская удаль · Гостеприимство и дружелюбие · Дружба народов", "method": "ИСТОЧНИКИ", "process": "18 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}, "smart-radar": {"title": "Русское умное", "route": "/research/radar/russkoe-umnoe/", "question": "Чему сможет научиться человек, когда искусственный интеллект научится замечать и исправлять его ошибки?", "category": "CHANGE RADAR", "image": "./radar-art/Smart.svg", "alt": "Обучение · Мышление · Сомнение · Решение · Навык · Взаимное обучение", "method": "ИСТОЧНИКИ", "process": "20 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}, "art-radar": {"title": "Русское искусное", "route": "/research/radar/russkoe-iskusnoe/", "question": "Какие возможности откроются перед человеком, когда искусство станет способом исследовать и создавать будущее?", "category": "CHANGE RADAR", "image": "./radar-art/Art.svg", "alt": "Восприятие · Наука · Технологии · Общество · Соавторство · Миры", "method": "ИСТОЧНИКИ", "process": "24 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}, "fashion-radar": {"title": "Русское модное", "route": "/research/radar/russkoe-modnoe/", "question": "Каким сможет стать человек, когда одежда научится изменять свои свойства, взаимодействовать с телом и существовать в цифровом мире?", "category": "CHANGE RADAR", "image": "./radar-art/Fashion.svg", "alt": "Тело · Материя · Чувства · Идентичность · Цифровой двойник · Алгоритмы", "method": "ИСТОЧНИКИ", "process": "28 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}, "poetry-radar": {"title": "Русская поэтическая машина", "route": "/research/radar/poeticheskaya-mashina/", "question": "Какие творческие способности откроются у человека, когда искусственный интеллект станет его соавтором?", "category": "CHANGE RADAR", "image": "./radar-art/Poetry.svg", "alt": "Вдохновение · Поэзия · Музыка · Воображение · Соавторство · Индивидуальность", "method": "ИСТОЧНИКИ", "process": "16 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}, "changes": {"title": "Русское запутанное", "route": "/lectures/russkoe-zaputannoe/radar/", "question": "Что мы сможем измерить, вычислить и передать благодаря квантовым технологиям?", "category": "CHANGE RADAR", "image": "./radar-art/Quantum.svg", "alt": "Вычисления · Сенсоры · Связь · Медицина · Культура", "method": "ИСТОЧНИКИ", "process": "15 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}, "living-radar": {"title": "Русское живое", "route": "/lectures/russkoe-zhivoe/radar/", "question": "Каким сможет стать человек, когда научится изменять собственное тело и свойства живых организмов?", "category": "CHANGE RADAR", "image": "./radar-art/Living.svg", "alt": "Человек · Животные · Растения · Микроорганизмы · Экосистемы · Бионика", "method": "ИСТОЧНИКИ", "process": "26 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}, "memory-radar": {"title": "Русское бессмертное", "route": "/research/radar/russkoe-bessmertnoe/", "question": "Что мы сможем сохранить о человеке после его смерти и как отличим его слова от новых реплик цифрового двойника?", "category": "CHANGE RADAR", "image": "./radar-art/Memory.svg", "alt": "Память · Поиск · Свидетель · Двойник · Доступ · Согласие", "method": "ИСТОЧНИКИ", "process": "13 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}, "worlds-radar": {"title": "Русские миры", "route": "/research/radar/russkie-miry/", "question": "Какие миры мы сможем создавать, населять и изменять с помощью искусственного интеллекта?", "category": "CHANGE RADAR", "image": "./radar-art/Worlds.svg", "alt": "Создание · Пространство · Правила · Обитатели · Память · Автономность", "method": "ИСТОЧНИКИ", "process": "12 записей. Срез на 27 декабря 2026 года. Библиография находится во вкладке «Источники».", "result": "Выберите сектор, чтобы увидеть схему «До → После», гипотезу на 2036 год и ограничения исследования.", "cta": "Открыть радар"}}).forEach(([key,value])=>catalog.set(key,value));
catalog.set('future-radar',{
  title:'Русское будущее',category:'CHANGE RADAR',route:'/lectures/forecasts/',
  image:'/research/radar-art/Future.svg',alt:'45 технологических гипотез в трёх категориях. Выделены кандидаты на прорыв.',
  question:'Что станет возможным?',method:'ИСТОЧНИКИ',
  process:'45 технологических гипотез из доклада Газпромбанка. Горизонт прогноза — 2040 год.',
  result:'Как изменится жизнь людей, если для пересадки можно будет использовать органы животных? Кто получит возможность жить дольше?',cta:'Открыть радар'
});
groups.methods=['future-methods'];
catalog.set('future-methods',{
 title:'Проектирование будущего',category:'Методы',route:'/lectures/methods/',
 image:'/lectures/methods/anatomy/01-xenotransplantation.svg',alt:'Ксенотрансплантация. Пример обратного проектирования',
 question:'Как проектировать будущее?',process:'Выберите один из 19 методов и пройдите три шага.',
 result:'Сравните решения государства, человека, бизнеса и международных партнёров.',cta:'Открыть методы',
 related:'/lectures/forecasts/#forecast-01',relatedLabel:'Исследовать прогнозы'
});
Object.assign(catalog.get('future-radar'),{route:'/lectures/forecasts/#forecast-01',related:'/lectures/methods/',relatedLabel:'Методы проектирования'});
const sheetKeys=Object.values(groups).flat();
const seven=[
 ['Биологический','Кровь'],
 ['Нейрофизиологический','Мозг'],
 ['Криогенный','Тело'],
 ['Интеллектуальный','Знания'],
 ['Биографический','Цифровые следы'],
 ['Генетический','ДНК'],
 ['Интегральный','Совокупность данных']
];
catalog.get('dataset').alt='Семь датасетов и предмет сравнения';
catalog.get('dataset').result='Сравнение охватывает кровь, работу мозга, тело, знания, цифровые следы, ДНК и объединение данных о человеке.';

function punchFrame(i){
 const cuts=[65,83,101+18*(1+i%3)];
 return '<svg class="stock" aria-hidden="true" viewBox="0 0 960 640">'+cuts.map(x=>'<rect x="'+x+'" y="29" width="8" height="19" fill="#aaa79d"/>').join('')+'</svg>';
}
function sheet(k){
 const i=sheetKeys.indexOf(k),item=catalog.get(k);
 const matrix=()=>'<span class="matrix">'+seven.map(([n,v],j)=>`<span class="mrow"><i>0${j+1}</i><span>${n}</span><span>${v}</span></span>`).join('')+'</span>';
 const base='/assets/art-is-you/research/reverse-prompt/';
 const triptych=()=>'<span class="triptych">'+['case04-original.png','drive-originals/case04-alisa.jpeg','drive-originals/case04-kandinsky.jpeg'].map((src,n)=>`<img src="${base+src}" alt="${['Полина Шелест','Алиса AI','Kandinsky'][n]}">`).join('')+'</span>';
 const media=k==='dataset'?matrix():k==='reverse'?triptych():`<img class="original" src="${item.image}" alt="${item.alt}">`;
 return `<span class="leaf">${punchFrame(i)}<span class="sheetbody">${media}</span></span>`;
}
catalog.get('ri').question='Как советские научные школы продолжают влиять на развитие искусственного интеллекта в России?';
catalog.get('quantum').question='Как научные открытия превращаются в квантовые технологии?';
catalog.get('dataset').question='Из каких данных можно заново собрать человека?';
catalog.get('artakt').question='Какими словами описывают вечное?';
Object.assign(catalog.get('ri'),{process:'Проследите путь от научной школы к методу и его применению.',result:'Исследование прослеживает три поколения отечественной школы искусственного интеллекта. Учеником Дмитрия Поспелова был Геннадий Осипов. Его ученик Александр Панов сегодня возглавляет лабораторию когнитивных систем ИИ в российском институте AIRI.'});
Object.assign(catalog.get('quantum'),{process:'Выберите технологию и проследите её путь от лаборатории до проекта.',result:'В 2016 году «КуРэйт» продемонстрировала квантовое распределение ключей между офисами Газпромбанка на расстоянии 30 км.'});
Object.assign(catalog.get('dataset'),{process:'Сопоставьте семь подходов по тому, что удаётся сохранить и воспроизвести.',result:'Ни один из семи подходов пока не позволил доказать, что личность можно восстановить целиком.'});
Object.assign(catalog.get('artakt'),{process:'Выберите слово, чтобы увидеть, в ответах на какие вопросы оно встречается.',result:'Слово «мир» встречается в ответах по всем пяти темам.'});
const cats=document.querySelector('#cats'),titles=document.querySelector('#titles'),plate=document.querySelector('#plate'),mobile=matchMedia('(max-width:768px)');

let current,rows;
function show(n,toggle=false){
 const row=rows[n],item=catalog.get(row.dataset.key);
 if(current===n&&plate.hasChildNodes()&&!toggle)return;
 const close=mobile.matches&&toggle&&current===n&&!plate.hidden;
 current=n;
 rows.forEach((b,j)=>{
 b.classList.toggle('picked',j===n&&!close);
 b.setAttribute('aria-pressed',String(j===n&&!close));
 if(mobile.matches)b.setAttribute('aria-expanded',String(j===n&&!close));else b.removeAttribute('aria-expanded')
 });
 plate.hidden=close;
 if(close)return;
 if(mobile.matches)row.after(plate);else titles.after(plate);
 const category=groups.studies.includes(row.dataset.key)?'Эксперименты':groups.models.includes(row.dataset.key)?'Карты':row.dataset.key==='future-methods'?'Методы':'Радар';
 plate.className='projects-evolve__field';
 plate.innerHTML=`<header class="index-preview__header"><span class="index-preview__number">${String(n+1).padStart(2,'0')}</span><div class="index-preview__identity"><p>${category}</p><h2>${item.title}</h2></div></header>
 <figure class="projects-evolve__evidence landscape"><button class="sheetbutton" aria-label="Увеличить изображение">${sheet(row.dataset.key)}</button><figcaption>${item.alt}</figcaption></figure>
 <p class="question">${item.question}</p>
 <details class="proof"><summary>${row.dataset.key==='future-methods'?'Как работать с методом':item.cta?'Источники и гипотезы':item.label?'Метод и типы данных':'Метод и результат'}</summary><p>${item.process}</p><p>${item.result}</p></details>
 <a class="projects-evolve__cta" href="${item.route}">${item.cta||'Открыть исследование'} →</a>
 ${item.related?'<a class="projects-evolve__cta future-related" href="'+item.related+'">'+item.relatedLabel+' →</a>':''}`;
 const isMap=groups.models.includes(row.dataset.key);
 let zoomButton=plate.querySelector('.sheetbutton');
 if(isMap){
   const heading=plate.querySelector('h2'),link=document.createElement('a');
   link.href=item.route;
   link.className='map-title-link';
   link.textContent=item.title;
   heading.replaceChildren(link);
   const preview=document.createElement('a');
   preview.href=item.route;
   preview.className='sheetbutton map-open';
   preview.setAttribute('aria-label','Открыть карту «'+item.title+'»');
   preview.append(...Array.from(zoomButton.childNodes));
   zoomButton.replaceWith(preview);
   zoomButton.className='map-zoom';
   zoomButton.type='button';
   zoomButton.textContent='Увеличить изображение';
   plate.querySelector('figcaption').append(zoomButton);
   plate.querySelector('.projects-evolve__cta').textContent='Открыть карту →';
 }
 if(mobile.matches)plate.querySelector('.index-preview__header').remove();
 zoomButton.onclick=()=>{const d=document.querySelector('#zoom');d.querySelector('#enlarged').innerHTML=sheet(row.dataset.key);d.showModal();d.querySelector('button').onclick=()=>d.close()};
}
function align(el){
 const top=cats.getBoundingClientRect().bottom;
 if(el.getBoundingClientRect().top<top||el.getBoundingClientRect().bottom>innerHeight-24)el.scrollIntoView({block:'start'});
}
const bar=document.querySelector('.ay-menu-header');
function measure(){document.documentElement.style.setProperty('--bar',bar.offsetHeight+'px')}
if(bar){
 measure();
 if(window.ResizeObserver)new ResizeObserver(measure).observe(bar);
}
const filters=window.ART_IS_YOU_FILTERS || [
 ['radar','Радар'],['methods','Методы'],['models','Карты'],['studies','Эксперименты'],['','Все']
].map(([key,menuLabel])=>({key,menuLabel,href:'/research/'+(key?'#'+key:'')}));
function draw(){
 const focus=cats.contains(document.activeElement);
 const [hash,requested]=location.hash.slice(1).split('/'),key=hash==='future-radar'?'radar':Object.hasOwn(groups,hash)?hash:'',keys=groups[key]||['radar','methods','models','studies'].flatMap(k=>groups[k]);
 document.querySelector('#territories-title').textContent='Материалов — '+keys.length;
 cats.innerHTML=filters.map(f=>`<a href="${f.href}" ${key===f.key?'aria-current="page"':''}>${f.menuLabel} <small>${groups[f.key]?.length||catalog.size}</small></a>`).join('');
 document.querySelectorAll('.ay-menu-panel--research a').forEach(a=>{if(a.hash===(key?'#'+key:''))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 titles.classList.toggle("filtered",Boolean(key));titles.innerHTML=keys.map((k,i)=>`<button type="button" class="entry" data-key="${k}" aria-controls="plate"><small>${String(i+1).padStart(2,'0')}</small><div><span>${catalog.get(k).title}</span>${key?'':'<em>'+(groups.studies.includes(k)?'Эксперименты':groups.models.includes(k)?'Карты':k==='future-methods'?'Методы':'Радар')+'</em>'}</div></button>`).join('');
 rows=[...titles.children];current=-1;
 rows.forEach((a,i)=>{
 let hover;
 a.onmouseenter=()=>{if(!mobile.matches&&!groups.models.includes(a.dataset.key))hover=setTimeout(()=>{if(a.isConnected&&a.matches(':hover'))show(i)},160)};
 a.onmouseleave=()=>clearTimeout(hover);
 a.onfocus=()=>{if(!mobile.matches)show(i)};
 a.onclick=()=>{show(i,true);align(a)};
 a.onkeydown=e=>{
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();const next=(i+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length;show(next);rows[next].focus({preventScroll:true});align(rows[next])}}
 });
 show(Math.max(0,keys.indexOf(requested || (hash==='radar'?keys[0]:hash))));
 if(focus)cats.querySelector('[aria-current]').focus({preventScroll:true});
}
cats.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();const links=[...cats.children],i=links.indexOf(e.target);
 links[e.key==='Home'?0:e.key==='End'?links.length-1:(i+(e.key==='ArrowLeft'?links.length-1:1))%links.length].focus();
};
function navigate(){
 draw();
 if(location.hash==='#research-graph'){
   const graph=document.getElementById('research-graph');
   graph.open=true;graph.scrollIntoView();
 }else if(location.hash.includes('/') && current>=0){cats.scrollIntoView();rows[current].scrollIntoView({block:'nearest'});}else if(catalog.has(location.hash.slice(1)))rows[current].scrollIntoView();
 else cats.scrollIntoView();
}
cats.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
 e.preventDefault();
 if(a.href!==location.href)history.pushState(null,'',a.href);
 navigate();
});
draw();
addEventListener('hashchange',navigate);
if(location.hash)addEventListener('load',navigate,{once:true});
mobile.addEventListener('change',draw);
// Adapted from Lieflat Charts G6, templates/glance-gallery.html (4b4e75b).
// https://github.com/larashero3-dotcom/lieflat-charts — https://polyformproject.org/licenses/noncommercial/1.0.0/
const edges = [
  ['ri','quantum','Научные школы и технологии'],
  ['ri','dialogue-with-machine','Передача знаний между поколениями'],
  ['reverse','prearchive','Реконструкция без прямого доступа'],
  ['field','living','Активный материал'],
  ['field','prearchive','Архив и документ'],
  ['reverse','dialogue-with-machine','Машинная обработка текста'],
  ['reverse','artakt','Описание искусства словами']
];
const atlas=document.querySelector('#research-graph'),rel=document.querySelector('#relations'),info=document.querySelector('#selection'),scheme=document.querySelector('#scheme'),pairs=document.querySelector('#pairs');
const pos={quantum:[1,1],ri:[3,1],'dialogue-with-machine':[5,1],artakt:[1,3],reverse:[5,3],living:[1,5],field:[3,5],prearchive:[5,5]};
const name=k=>catalog.get(k).title,link=k=>`<a href="${catalog.get(k).route}">${name(k)} ↗</a>`;
let selected=null,asList=false;
function selectNode(key){
 selected=key;
 const attached=edges.filter(([a,b])=>[a,b].includes(key));
 const nearby=new Set(attached.flatMap(e=>e.slice(0,2)));
 rel.querySelectorAll('button').forEach(b=>{
 b.setAttribute('aria-pressed',String(key===b.value));
 b.classList.toggle('dim',!!key&&!nearby.has(b.value))
 });
 rel.querySelectorAll('.wire').forEach((el,i)=>{
 el.classList.toggle('dim',!!key&&!attached.includes(edges[i]));
 el.classList.toggle('lit',!!key&&attached.includes(edges[i]))
 });
 info.innerHTML=key?`<div class="pickedname">${link(key)}<button>Все связи ×</button></div>`+attached.map(([a,b,label])=>`<div class="connection"><span>${label}</span>${link(a===key?b:a)}</div>`).join(''):'';
 if(key)info.querySelector('button').onclick=()=>{selectNode(null);rel.querySelector('button[value="'+key+'"]').focus({preventScroll:true})};
}
function drawMap(){
 const simple=asList||mobile.matches;
 rel.className=simple?'pairlist':'network';
 scheme.setAttribute('aria-pressed',String(!simple));pairs.setAttribute('aria-pressed',String(simple));
 atlas.querySelector('.mapbar p').textContent=simple?'В середине каждой пары указано, что связывает исследования.':'Выберите исследование, чтобы выделить его прямые связи.';
 info.replaceChildren();
 if(simple){
 rel.innerHTML=edges.map(([a,b,text])=>`<div class="pair">${link(a)}<span>${text}</span>${link(b)}</div>`).join('');
 return;
 }
 rel.innerHTML=Object.entries(pos).map(([k,[x,y]])=>`<button value="${k}" style="grid-area:${y}/${x}">${name(k)}</button>`).join('')+edges.map(([a,b,text])=>{
 const [x,y]=pos[a],[u,v]=pos[b],vert=x===u;
 return `<div class="wire ${vert?'vertical':''}" style="grid-area:${vert?Math.min(y,v)+1:y}/${vert?x:Math.min(x,u)+1}/${vert?Math.max(y,v):y+1}/${vert?x+1:Math.max(x,u)}"><span>${text}</span></div>`
 }).join('');
 rel.querySelectorAll('button').forEach(b=>b.onclick=()=>selectNode(selected===b.value?null:b.value));
 selectNode(selected);
}
scheme.onclick=()=>{asList=false;drawMap()};pairs.onclick=()=>{asList=true;drawMap()};
mobile.addEventListener('change',drawMap);drawMap();

})();
