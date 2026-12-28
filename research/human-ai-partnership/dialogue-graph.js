let nodes=day3Nodes,edgePairs=day3Edges,currentDay=3,selected=null,activeLayer="dialogue",allLinks=false;
const chart=echarts.init(document.getElementById('graph'));
const compact=matchMedia('(max-width:700px)');
const wide=matchMedia('(min-width:1150px)'),reduceMotion=matchMedia('(prefers-reduced-motion:reduce)');
const concepts=document.querySelector('#concepts'),popup=document.querySelector('#quote-popup');
const quoteQuestion={adaptation:1,reversibility:4,performance:14,autonomy:27,diversity:29,complexity:24,sparring:17,friction:31,manipulation:32,blindspots:35,responsibility:20,evidence:10};
const systemQuestions={"adaptation": "В какой момент взаимодействие человека с интерфейсом перестаёт быть управлением технологией и становится адаптацией к ней?", "reversibility": "Если человек технически может отключить умную систему, но уже утратил навыки самостоятельного управления, сохраняет ли он контроль?", "performance": "Можно ли считать технологию успешной, если она повышает производительность человека, но снижает его самостоятельность?", "autonomy": "Что для человека важнее сохранить в эпоху ИИ: самостоятельность мышления или свободу выбора?", "diversity": "Достаточно ли разнообразия источников внутри одной системы ИИ, или человек должен иметь независимые от неё способы получения знаний?", "complexity": "Если ИИ становится главным посредником между человеком и окружающим миром, что человек рискует перестать замечать?", "sparring": "Если ИИ определяет, какие вопросы человек должен себе задавать, не начинает ли он управлять самим направлением человеческого мышления?", "friction": "Должен ли ИИ намеренно создавать интеллектуальные противоречия и оспаривать мнение человека, даже когда способен сразу дать правильный ответ?", "manipulation": "Первая задаёт вопросы, чтобы ты проверила собственные убеждения. Вторая задаёт вопросы, чтобы ты пришла к нужному ей выводу. Как человек может понять, с какой из этих систем он взаимодействует?", "blindspots": "Какие слепые зоны способен обнаружить ИИ, но не способен обнаружить другой человек?", "responsibility": "Если человек принимает рекомендацию ИИ, но не способен самостоятельно оценить её правильность, можно ли считать это решение действительно человеческим?", "evidence": "По каким критериям мы оценим результат: действительно ли человек приобрёл новые знания, а не просто воспроизвёл услышанное?"};
Object.entries(day1Dialogue).forEach(([id,d])=>{systemQuestions[id]=d.question});
day3Nodes.forEach(n=>{systemQuestions[n.id]=n.question});
day4Nodes.forEach(n=>{systemQuestions[n.id]=n.question});
day5Nodes.forEach(n=>{systemQuestions[n.id]=n.question});
day6Nodes.forEach(n=>{systemQuestions[n.id]=n.question});
day7Nodes.forEach(n=>{systemQuestions[n.id]=n.question});

const themes=[
 {ids:['preferences','sparring','sovereignty'],text:'Цели: формирование желаний → интеллектуальный спарринг → право окончательного решения.'},
 {ids:['augmentation','performance','selfgrowth'],text:'Развитие: когнитивная опора → результат и способность → превосходство над собой.'},
 {ids:['trust','diversity','assessment'],text:'Автономия: доверие и проверка → множество источников → независимая экспертиза.'},
 {ids:['agency','complexity','boundaries'],text:'Границы: двойная агентность → сложность мира → границы возможностей.'},
 {ids:['revision','friction','refusal'],text:'Право отказаться: взаимный пересмотр → когнитивное сопротивление → право отказаться.'},
 {ids:['validation','assessment','individuality','sparring','external-evidence','independent-review','independent-from-self','hybrid-review','shared-model','human-choice'],text:'Независимость суждения: внешнее свидетельство → независимый эксперт → человек и ИИ в экспертизе → способ использования ИИ. Связи — исследовательская гипотеза.'},
 {ids:['preferences','agency','autonomy','external-evidence','independent-review','hybrid-review',...day5Nodes.map(n=>n.id)],text:'Мечта и интуиция: выбор цели → интуитивное суждение → независимая экспертиза. Связи показывают развитие вопроса, а не доказывают причинность.'},
 {ids:['autonomy','sparring','performance','evidence','selfgrowth','assessment','hybrid-review','agency','dreaming','adopted-dream',...day6Nodes.map(n=>n.id)],text:'Измерение самостоятельности: адаптация → аргументация → продольная оценка → самостоятельное решение → проверка навыка. Это рабочая гипотеза.'},
 {ids:['ancestor','agency','responsibility','hybrid-review','mutual-opposition','cognitive-subject','sovereignty',...day7Nodes.map(n=>n.id)],text:'Межвидовая этика: человек как предшественник → принцип «не навреди» → совместные правила → независимый арбитраж → вопрос равноправия. Это рабочая гипотеза.'}];
const daySymbol=['circle','diamond','roundRect','triangle','path://M5,0 L15,0 L20,10 L15,20 L5,20 L0,10 Z','path://M0,0 L20,0 L20,5 L5,20 L0,20 Z','path://M7,0 L13,0 L13,7 L20,7 L20,13 L13,13 L13,20 L7,20 L7,13 L0,13 L0,7 L7,7 Z'],dayColors=[INK,MUTED,BLUE,MUTED,INK,BLUE,INK];
const featured=new Set([...themes.slice(0,5).flatMap(t=>t.ids),'external-evidence','hybrid-review','human-choice','dreaming','intuitive-choice','human-expert','expert-competence','adaptation-ai','longitudinal-thought','unassisted-growth','thinking-indicators','think-independently','elder-sibling','nonharm','no-priority','self-defense','joint-rulemaking','independent-arbitration','power-parity']);
const overviewNodes=[...([day1Nodes,day2Nodes,day3Nodes].flatMap((day,i)=>{const marks=themes.slice(0,5).map(t=>t.ids[i]),rest=day.filter(n=>!marks.includes(n.id));let j=0,k=0;return Array.from({length:12},(_,p)=>[0,2,4,7,9].includes(p)?((id)=>day.find(n=>n.id===id))(marks[j++]):rest[k++]).map(n=>({...n,day:i+1}));})),...day4Nodes.map(n=>({...n,day:4})),...day5Nodes.map(n=>({...n,day:5})),...day6Nodes.map(n=>({...n,day:6})),...day7Nodes.map(n=>({...n,day:7}))];
const overviewLinks=[...day1Edges,...day2Edges,...day3Edges,...day4Edges,...day5Edges,...day6Edges,...day7Edges];const overviewCross=[...themes.slice(0,5).flatMap((t,i)=>t.ids.slice(1).map((id,j)=>({source:t.ids[j],target:id,theme:i}))),...[{"source":"validation","target":"external-evidence","theme":5},{"source":"assessment","target":"hybrid-review","theme":5},{"source":"individuality","target":"shared-model","theme":5},{"source":"sparring","target":"human-choice","theme":5}],...[{"source":"preferences","target":"adopted-dream","theme":6},{"source":"agency","target":"dreaming","theme":6},{"source":"autonomy","target":"intuitive-choice","theme":6},{"source":"external-evidence","target":"intuition-priority","theme":6},{"source":"independent-review","target":"human-expert","theme":6},{"source":"hybrid-review","target":"expert-competence","theme":6}],...[{"source":"autonomy","target":"adaptation-criterion","theme":7},{"source":"sparring","target":"mutual-opposition","theme":7},{"source":"performance","target":"unassisted-growth","theme":7},{"source":"evidence","target":"argument-origin","theme":7},{"source":"selfgrowth","target":"longitudinal-thought","theme":7},{"source":"assessment","target":"thinking-indicators","theme":7},{"source":"hybrid-review","target":"hypothesis-quality","theme":7},{"source":"agency","target":"cognitive-subject","theme":7},{"source":"dreaming","target":"dream-indicators","theme":7},{"source":"adopted-dream","target":"think-independently","theme":7}],...[{"source":"ancestor","target":"elder-sibling","theme":8},{"source":"agency","target":"no-priority","theme":8},{"source":"responsibility","target":"nonharm","theme":8},{"source":"hybrid-review","target":"mixed-council","theme":8},{"source":"mutual-opposition","target":"inter-intellect-dialogue","theme":8},{"source":"cognitive-subject","target":"third-intellect","theme":8},{"source":"sovereignty","target":"joint-rulemaking","theme":8}]];let overviewTheme=-1,dayFilter=0;
const dayEdgesByDay=[day1Edges,day2Edges,day3Edges,day4Edges,day5Edges,day6Edges,day7Edges];
const dayNames=['Интеллектуальное партнёрство','Самостоятельность мышления','Самоопределение и развитие','Независимость суждения · 24 декабря 2026','Мечта и интуиция · 25 декабря 2026','Измерение самостоятельности мышления · 26 декабря 2026','Сосуществование интеллектов · 28 декабря 2026'];
const indicesForDay=day=>overviewNodes.map((n,i)=>n.day===day?i:-1).filter(i=>i>=0);
function themeButtons(){document.querySelectorAll('#overview-themes button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.theme)===overviewTheme)));document.querySelector('#overview-insight').textContent=overviewTheme>=0?themes[overviewTheme].text:dayFilter?'День '+dayFilter+' · остальные дни приглушены':themes.length+' гипотез · '+overviewCross.length+' связей между днями';}
function overviewRelated(){const id=nodes[selected]?.id,ids=new Set();if(dayFilter)nodes.filter(n=>n.day===dayFilter).forEach(n=>ids.add(n.id));if(overviewTheme>=0)themes[overviewTheme].ids.forEach(x=>ids.add(x));else if(!allLinks&&id){ids.add(id);[...overviewLinks,...overviewCross.map(l=>[l.source,l.target])].forEach(([a,b])=>{if(a===id||b===id){ids.add(a);ids.add(b)}});const t=themes.find(t=>t.ids.includes(id));if(t)t.ids.forEach(x=>ids.add(x));}return ids}
function overviewLabelPosition(i,n,small){const angle=2*Math.PI*i/n,x=Math.cos(angle),y=Math.sin(angle);if(small)return Math.abs(x)>.60?(x>0?'left':'right'):(y>0?'top':'bottom');return Math.abs(y)>.88?(y>0?'bottom':'top'):(x>0?'right':'left');}
function drawOverview(){const small=compact.matches,focused=dayFilter>0||overviewTheme>=0||!allLinks&&selected!==null,near=overviewRelated(),id=nodes[selected]?.id;
 const cross=overviewCross.map(l=>{const on=overviewTheme>=0?l.theme===overviewTheme:dayFilter>0?nodes.find(n=>n.id===l.source).day===dayFilter||nodes.find(n=>n.id===l.target).day===dayFilter:!focused||near.has(l.source)&&near.has(l.target);return {source:l.source,target:l.target,lineStyle:{width:on?1.9:1,color:BLUE,opacity:on?.97:.10,curveness:.12}}});
 const within=overviewLinks.map(([source,target])=>{const on=focused&&overviewTheme<0&&!allLinks&&(source===id||target===id);const inDay=dayFilter>0&&nodes.find(n=>n.id===source).day===dayFilter;return {source,target,lineStyle:{width:on?1.8:inDay?1.3:1,color:on?BLUE:RULE,opacity:on?.95:inDay?.95:focused?.12:.65,curveness:.28}}});
 chart.setOption({animationDuration:reduceMotion.matches?0:280,animationDurationUpdate:reduceMotion.matches?0:220,tooltip:{show:true,confine:true,formatter:p=>p.dataType==='node'?p.name:''},series:[{type:'graph',layout:'circular',circular:{rotateLabel:false},left:small?35:100,right:small?35:100,top:small?38:65,bottom:small?38:65,roam:false,
 data:nodes.map((n,i)=>({id:n.id,name:n.name,symbol:daySymbol[n.day-1],symbolSize:small?(featured.has(n.id)?11:7):(featured.has(n.id)?15:10),itemStyle:{color:overviewTheme>=0&&near.has(n.id)||!allLinks&&n.id===id?BLUE:dayColors[n.day-1],opacity:focused&&!near.has(n.id)?.18:1,borderColor:PAPER,borderWidth:n.id===id?2:0},label:{show:small?featured.has(n.id)&&focused&&near.has(n.id):focused?near.has(n.id):featured.has(n.id),position:overviewLabelPosition(i,nodes.length,small),distance:small?4:7,color:INK,fontFamily:'Source Sans 3',fontSize:small?10:12,lineHeight:13,fontWeight:500,backgroundColor:small?PAPER:'transparent',padding:small?[1,2]:0,formatter:()=>!small&&n.day===4?n.name:n.name.split(' ').join('\n')}})),labelLayout:{hideOverlap:dayFilter!==4||small},links:[...within,...cross],emphasis:{focus:'adjacency',lineStyle:{color:BLUE,opacity:1,width:2},label:{show:true,color:INK}},blur:{itemStyle:{opacity:.12},lineStyle:{opacity:.08}}}]});
}

function connectedIds(){if(currentDay===0)return overviewRelated();const id=nodes[selected]?.id,ids=new Set(id?[id]:[]);if(id)edgePairs.forEach(([a,b])=>{if(a===id)ids.add(b);if(b===id)ids.add(a)});return ids}
function makeLinks(){const id=nodes[selected]?.id;return edgePairs.map(([source,target])=>{const focused=!allLinks&&id,related=source===id||target===id;return {source,target,lineStyle:{width:focused&&related?1.9:1.15,color:focused&&related?BLUE:RULE,opacity:focused?(related?.95:.23):.88,curveness:.28}}})}
function draw(){
 if(currentDay===0){drawOverview();return;}
 const related=connectedIds(),id=nodes[selected]?.id;
 chart.setOption({animationDuration:reduceMotion.matches?0:280,animationDurationUpdate:reduceMotion.matches?0:220,animationEasing:'quadraticOut',
 tooltip:{show:false},
 series:[{type:'graph',layout:'circular',circular:{rotateLabel:false},
 left:compact.matches?24:wide.matches?83:125,right:compact.matches?24:wide.matches?83:125,top:40,bottom:40,roam:false,
 data:nodes.map((n,i)=>({id:n.id,name:n.name,value:1,symbol:daySymbol[currentDay-1],symbolSize:compact.matches?28:18,
 itemStyle:{color:n.id===id?BLUE:fill[n.group],borderWidth:n.id===id?2:0,borderColor:PAPER,opacity:!allLinks&&id&&!related.has(n.id)?.42:1},
 label:compact.matches?{show:true,position:'inside',formatter:String(i+1),fontSize:12,color:fill[n.group]===INK||fill[n.group]===BLUE?PAPER:INK}:
 {show:true,position:i<3||i>8?'right':'left',distance:8,color:INK,fontFamily:'Source Sans 3',fontSize:wide.matches?12:14,fontWeight:600,formatter:()=>n.name.split(' ').join('\n') }})),
 links:makeLinks(),emphasis:{focus:'adjacency',lineStyle:{color:BLUE,opacity:1,width:2},itemStyle:{borderColor:BLUE,borderWidth:2},label:{show:true,color:INK,fontSize:14,fontWeight:700}},blur:{itemStyle:{opacity:.12},lineStyle:{opacity:.08}},lineStyle:{curveness:.28}}]});
}
function rebuildConcepts(){
 concepts.replaceChildren();const picker=document.querySelector("#idea-picker");picker.replaceChildren(new Option("Выбрать идею", ""));let optgroup=null;
 nodes.forEach((n,i)=>{
 if(dayFilter&&n.day!==dayFilter)return;
 if(!optgroup||Number(optgroup.dataset.day)!==n.day){optgroup=document.createElement("optgroup");optgroup.label="День "+n.day;optgroup.dataset.day=n.day;picker.append(optgroup)}if(optgroup)optgroup.append(new Option(n.name,String(i)));
 if(currentDay===0&&!dayFilter&&(i===0||nodes[i-1].day!==n.day)){const heading=document.createElement("div");heading.className="overview-group";heading.textContent="ДЕНЬ "+n.day;concepts.append(heading);}
 const b=document.createElement('button');b.type='button';b.dataset.index=i;b.setAttribute('aria-pressed','false');
 const dot=document.createElement('span');dot.className='dot day-dot-'+(n.day||currentDay);dot.style.background=currentDay===0?dayColors[n.day-1]:fill[n.group];
 const label=document.createElement('span');label.className='label'; label.textContent=(compact.matches?String(dayFilter?indicesForDay(dayFilter).indexOf(i)+1:i+1)+'. ':'')+n.name;
 const chev=document.createElement('span');chev.className='chev';chev.textContent='↗';chev.setAttribute('aria-hidden','true');
 b.append(dot,label,chev);b.addEventListener('click',()=>selectConcept(i));concepts.append(b);
 });
}
function animateLayer(){const el=document.querySelector(activeLayer==='dialogue'?'#dialogue-layer':'#research-layer');el.classList.remove('entering');void el.offsetWidth;el.classList.add('entering')}
function setLayer(layer){
 activeLayer=layer;
 document.querySelector('#dialogue-layer').hidden=layer!=='dialogue';
 document.querySelector('#research-layer').hidden=layer!=='research';
 document.querySelectorAll('.popup-tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.layer===layer)));
 animateLayer();
}
function selectConcept(i){if(currentDay===0){allLinks=false;overviewTheme=-1;themeButtons();document.querySelector("#all-links").setAttribute("aria-pressed","false")}showQuote(i)}
function showQuote(i,preserveLayer=false){
 if(i<0||i>=nodes.length)return;
 selected=i;const n=nodes[i];document.querySelector("#idea-picker").value=String(i);
 if((!popup.open&&!preserveLayer)||!n.quote&&activeLayer==='dialogue')activeLayer=n.quote?'dialogue':'research';
 document.querySelector('#popup-description').textContent=n.desc;
 document.querySelector('#popup-terms').textContent=n.terms;
 setLayer(activeLayer);
 const related=connectedIds();[...concepts.querySelectorAll("button")].forEach(b=>{const j=Number(b.dataset.index);b.setAttribute('aria-pressed',String(j===i));b.classList.toggle('related',!allLinks&&j!==i&&related.has(nodes[j].id))});
 document.querySelector('#popup-title').textContent=n.name;
 const q=document.querySelector('#popup-quote'),source=document.querySelector('#popup-source'),status=document.querySelector('#popup-status');
 q.hidden=!n.quote;source.hidden=!n.quote;status.hidden=!!n.quote;document.querySelector('#popup-question-block').hidden=!systemQuestions[n.id];document.querySelector('#popup-question').textContent=systemQuestions[n.id]||'';
 q.textContent=n.quote?'«'+n.quote+'»':'';
 source.textContent=n.quote?((n.day||currentDay)===7?'Юлия Чернышева · День 7 · 28.12.2026 · редакция ответа':(n.day||currentDay)===6?'Юлия Чернышева · День 6 · 26.12.2026 · редакция ответа':(n.day||currentDay)===5?'Юлия Чернышева · День 5 · 25.12.2026 · редакция ответа':(n.day||currentDay)===4?'Юлия Чернышева · День 4 · 24.12.2026 · редакция ответа':(n.day||currentDay)===3?'Юлия Чернышева · День 3 · редакция устной речи':(n.day||currentDay)===1?'Юлия Чернышева · День 1 · редакция устной речи':'Юлия Чернышева · День 2 · ответ '+quoteQuestion[n.id]+' · редакция устной речи'):'';
 const inDay=dayFilter&&n.day===dayFilter,dayIndices=inDay?indicesForDay(dayFilter):[],dayPos=dayIndices.indexOf(i);document.querySelector('#popup-index').textContent=inDay?(dayPos+1)+' / '+dayIndices.length:(i+1)+' / '+nodes.length;
 document.querySelector('#prev-quote').disabled=inDay?dayPos===0:i===0;document.querySelector('#next-quote').disabled=inDay?dayPos===dayIndices.length-1:i===nodes.length-1;
 if(!popup.open){if(wide.matches)popup.setAttribute('open','');else popup.showModal()}
 draw();animateLayer();
}
function pluralRu(n,forms){const v=n%100,k=n%10;return forms[v>=11&&v<=14?2:k===1?0:k>=2&&k<=4?1:2]}
function setDay(day){
 if(popup.open)popup.close();
 document.querySelectorAll('.daynav button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.day)===day)));
 document.querySelector('#day-layout').hidden=day===-1;document.querySelector('#dynamics').hidden=day!==-1;
 if(day===-1){currentDay=-1;return;}
 const wasOverview=currentDay===0;currentDay=0;dayFilter=day===0?0:day;overviewTheme=-1;allLinks=true;selected=null;
 document.querySelector('#day-layout').dataset.mode='overview';document.querySelector('#overview-themes').hidden=false;document.querySelector('#overview-insight').hidden=false;document.querySelector('#overview-legend').hidden=false;document.querySelector('#daily-legend').hidden=true;
 nodes=overviewNodes;edgePairs=[...overviewLinks,...overviewCross.map(l=>[l.source,l.target])];
 document.querySelector('#all-links').setAttribute('aria-pressed','true');
 document.querySelector('#day-heading').textContent=dayFilter?dayNames[dayFilter-1]:'Единый граф · семь дней';
 document.querySelector('#day-count').textContent=dayFilter?indicesForDay(dayFilter).length+' понятий / '+dayEdgesByDay[dayFilter-1].length+' связей внутри дня':overviewNodes.length+' '+pluralRu(overviewNodes.length,['понятие','понятия','понятий'])+' / '+(overviewLinks.length+overviewCross.length)+' '+pluralRu(overviewLinks.length+overviewCross.length,['связь','связи','связей']);
 themeButtons();rebuildConcepts();if(!wasOverview)chart.resize();if(wide.matches)showQuote(dayFilter?indicesForDay(dayFilter)[0]:0);else draw();
}
document.querySelectorAll('[data-jump-day]').forEach(b=>b.addEventListener('click',()=>{setDay(Number(b.dataset.jumpDay));showQuote(nodes.findIndex(n=>n.id===b.dataset.jumpNode));document.querySelector('.daynav').scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'})}));
document.querySelectorAll('.daynav button').forEach(b=>b.addEventListener('click',()=>setDay(Number(b.dataset.day))));
document.querySelectorAll('.popup-tabs button').forEach(b=>b.addEventListener('click',()=>setLayer(b.dataset.layer)));
document.querySelector('#idea-picker').addEventListener('change',e=>{if(e.target.value!=='')selectConcept(Number(e.target.value))});
document.querySelector('#overview-themes').addEventListener('click',e=>{const b=e.target.closest('button[data-theme]');if(!b)return;const t=Number(b.dataset.theme);if(dayFilter)setDay(0);overviewTheme=t;allLinks=false;themeButtons();document.querySelector('#all-links').setAttribute('aria-pressed','false');const id=themes[overviewTheme].ids[0];showQuote(nodes.findIndex(n=>n.id===id))});
document.querySelector('#all-links').addEventListener('click',()=>{if(currentDay===0){overviewTheme=-1;themeButtons()}allLinks=!allLinks;document.querySelector('#all-links').setAttribute('aria-pressed',String(allLinks));if(selected!==null){const related=connectedIds();[...concepts.querySelectorAll("button")].forEach(b=>{const j=Number(b.dataset.index);b.classList.toggle('related',!allLinks&&j!==selected&&related.has(nodes[j].id))})}draw()});
document.querySelector('#close-popup').addEventListener('click',()=>popup.close());
document.querySelector('#prev-quote').addEventListener('click',()=>showQuote(selected-1));
document.querySelector('#next-quote').addEventListener('click',()=>showQuote(selected+1));
popup.addEventListener('click',e=>{if(!wide.matches&&e.target===popup){const r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()}});
popup.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();if(!document.querySelector('#prev-quote').disabled)showQuote(selected-1)}else if(e.key==='ArrowRight'){e.preventDefault();if(!document.querySelector('#next-quote').disabled)showQuote(selected+1)}});
chart.on('click',p=>{if(p.dataType==='node')selectConcept(nodes.findIndex(n=>n.id===p.data.id))});
compact.addEventListener('change',()=>{if(currentDay===-1)return;chart.resize();rebuildConcepts();draw()});
wide.addEventListener('change',()=>{if(currentDay===-1)return;if(popup.open)popup.close();chart.resize();if(wide.matches)showQuote(selected??(dayFilter?indicesForDay(dayFilter)[0]:0),true);else draw()});
addEventListener('resize',()=>chart.resize());
setDay(0);
