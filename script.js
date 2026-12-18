'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
// iOS scroll shell. VisualViewport is used for height, not header coordinates.
const scrollShell = $('.site-scroll');
const iosDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const shellMedia = matchMedia('(max-width: 1023px)');
const shellActive = () => document.documentElement.classList.contains('ios-scroll-shell');
function scrollTarget(el, block='start', smooth=true){
 if(!shellActive()){el.scrollIntoView({block});return;}
 const top=el===document.body?0:scrollShell.scrollTop+el.getBoundingClientRect().top-scrollShell.getBoundingClientRect().top-(block==='center'?(scrollShell.clientHeight-el.offsetHeight)/2:12);
 scrollShell.scrollTo({top:Math.max(0,top),behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
}
function sizeShell(){
 if(!shellActive())return;
 const vv=window.visualViewport;
 const height=vv&&Math.abs(vv.scale-1)<0.02?vv.height:window.innerHeight;
 if(height>0)document.documentElement.style.setProperty('--shell-height',height+'px');
}
function syncShell(){
 const enabled=iosDevice&&shellMedia.matches;
 if(enabled===shellActive()){sizeShell();return;}
 const y=shellActive()?scrollShell.scrollTop:window.scrollY;
 document.documentElement.classList.toggle('ios-scroll-shell',enabled);
 if(enabled){sizeShell();window.scrollTo(0,0);scrollShell.scrollTo({top:y,behavior:'instant'});}
 else{document.documentElement.style.removeProperty('--shell-height');window.scrollTo({top:y,behavior:'instant'});}
}
syncShell();
if(shellMedia.addEventListener)shellMedia.addEventListener('change',syncShell);else shellMedia.addListener(syncShell);
window.addEventListener('resize',syncShell);
window.visualViewport?.addEventListener('resize',sizeShell);
window.addEventListener('pageshow',syncShell);
function shellHash(){
 if(!shellActive())return;
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 const el=document.getElementById(id||'top');
 if(el&&(!el.closest('article')||!$('#catalog-filters')))requestAnimationFrame(()=>scrollTarget(el,el.closest('article')?'center':'start',false));
}
window.addEventListener('hashchange',shellHash);
window.addEventListener('load',()=>{if(location.hash)shellHash();});
document.addEventListener('click',e=>{
 if(!shellActive()||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 const hash=a.getAttribute('href');const el=document.getElementById(hash.slice(1));if(!el)return;
 e.preventDefault();if(location.hash!==hash)history.pushState(null,'',hash);scrollTarget(el);
});
window.addEventListener('popstate',shellHash);
let timer;
function notify(message){
  clearTimeout(timer);
  $('#toast').textContent=message;
  timer=setTimeout(()=>$('#toast').textContent='',3500);
}
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#menu').textContent=open?'×':'☰';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  menu(b===$('#menu') && b.getAttribute('aria-expanded')==='false');
  if(!b)return;
  if(b.hasAttribute('data-soon'))notify(b.dataset.soon+' — розділ ще недоступний.');
  if(b.hasAttribute('data-demo'))notify('Демонстраційний режим. Замовлення не надіслано.');
  if(b.dataset.save)toggle(b.dataset.save);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && $('#nav').classList.contains('open')){menu(false);$('#menu').focus()}
});
const products=all('article');
const registry={"box_01":{"name":"Велике асорті «Мить» (12 шт.)","price":"280","image":"images/box_01.png","description":"Три види шоколаду в одній коробці для вечора у великій компанії.","category":"gifts","quantity":12},"box_02":{"name":"Ніжна мить (9 шт.)","price":"220","image":"images/box_02.png","description":"Дев’ять цукерок до чаю й довгої розмови з близькими.","category":"gifts","quantity":9},"box_03":{"name":"Комплімент (4 шт.)","price":"110","image":"images/box_03.png","description":"Чотири цукерки з атласним бантом, щоб сказати «дякую».","category":"gifts","quantity":4},"box_04":{"name":"Маленька радість (3 шт.)","price":"85","image":"images/box_04.png","description":"Три різні смаки для солодкої паузи або теплого «дякую».","category":"gifts","quantity":3},"box_05":{"name":"Теплі обійми (12 шт.)","price":"280","image":"images/box_05.webp","description":"Молочний шоколад, горіховий хрускіт і ніжні трюфелі для затишних вечорів разом.","category":"gifts","quantity":12},"box_06":{"name":"Шоколадна гармонія (12 шт.)","price":"280","image":"images/box_06.webp","description":"Виразний смак темного шоколаду, какао та ніжні акценти білого шоколаду.","category":"gifts","quantity":12},"box_07":{"name":"Солодке побачення (9 шт.)","price":"220","image":"images/box_07.webp","description":"Шоколадні сердечка, ягідні акценти й ніжні трюфелі для особливої миті вдвох.","category":"gifts","quantity":9},"box_08":{"name":"Затишний вечір (9 шт.)","price":"220","image":"images/box_08.webp","description":"Молочний шоколад, хрусткі горіхи та трюфелі, що так пасують до чашки кави.","category":"gifts","quantity":9},"box_09":{"name":"Щире дякую (4 шт.)","price":"110","image":"images/box_09.webp","description":"Чотири вишукані цукерки, щоб висловити вдячність без зайвих слів.","category":"gifts","quantity":4},"box_10":{"name":"Ягідна ніжність (4 шт.)","price":"110","image":"images/box_10.webp","description":"Білий шоколад, малиновий декор і глянцеві сердечка для солодкого настрою.","category":"gifts","quantity":4},"box_11":{"name":"Мить для себе (3 шт.)","price":"85","image":"images/box_11.webp","description":"Три шоколадні цукерки для маленької паузи та задоволення без поспіху.","category":"gifts","quantity":3},"box_12":{"name":"З любов’ю (3 шт.)","price":"85","image":"images/box_12.webp","description":"Два шоколадні сердечка й ніжна цукерка з малиновим декором — маленький знак почуттів.","category":"gifts","quantity":3},"macro_01":{"name":"Класичний трюфель (1 шт.)","price":"22","image":"images/macro_01.webp","description":"Ніжна шоколадна цукерка з какао-пудрою.","category":"candies","quantity":1},"macro_02":{"name":"Малинова ніжність (1 шт.)","price":"25","image":"images/macro_02.webp","description":"Білий шоколад із малиновим декором.","category":"candies","quantity":1},"macro_03":{"name":"Шоколадна насолода (1 шт.)","price":"24","image":"images/macro_03.webp","description":"Шоколадна цукерка з виразною текстурою стружки.","category":"candies","quantity":1},"macro_04":{"name":"Горіхове праліне (1 шт.)","price":"25","image":"images/macro_04.webp","description":"Молочний шоколад із горіховим декором.","category":"candies","quantity":1},"extra4":{"name":"Дрип-кава","price":"50","image":"images/extra4.png","description":"Додайте до набору каву, яку легко заварити просто в чашці.","category":"extras","quantity":null},"extra1":{"name":"Листовий чай","price":"50","image":"images/extra1.png","description":"Заваріть ароматний чай і порівняйте, як він смакує з різними цукерками.","category":"extras","quantity":null},"extra2":{"name":"Свічка з натурального воску","price":"50","image":"images/extra2.png","description":"Запаліть свічку, поки заварюється чай. Вечір для двох починається.","category":"extras","quantity":null},"extra3":{"name":"Дизайнерська листівка","price":"50","image":"images/extra3.png","description":"Додайте кілька теплих слів від руки до коробки з бантом.","category":"extras","quantity":null}};
// Catalog state travels as data, not a destination URL. All links stay local.
const catalogCategories=['gifts','candies','extras','all'];
const catalogQuantities=['all','3','4','9','12'];
const catalogSorts=['default','asc','desc'];
function readCatalogQuery(raw){
 const params=new URLSearchParams(raw);
 const category=catalogCategories.includes(params.get('category'))?params.get('category'):'gifts';
 const quantity=category==='gifts'&&catalogQuantities.includes(params.get('quantity'))?params.get('quantity'):'all';
 const sort=catalogSorts.includes(params.get('sort'))?params.get('sort'):'default';
 return {category,quantity,sort,q:params.get('q')||''};
}
function writeCatalogQuery(state){
 const params=new URLSearchParams();
 params.set('category',state.category);
 if(state.category==='gifts'&&state.quantity!=='all')params.set('quantity',state.quantity);
 if(state.q)params.set('q',state.q);
 if(state.sort!=='default')params.set('sort',state.sort);
 return params.toString();
}
function validCatalogContext(raw){
 if(!raw)return '';
 const params=new URLSearchParams(raw);
 if(!catalogCategories.includes(params.get('category')))return '';
 return writeCatalogQuery(readCatalogQuery(raw));
}
function catalogHref(query){return 'catalog.html'+(query?'?'+query:'');}
function productHref(id,query=''){
 const params=new URLSearchParams();params.set('id',id);
 if(query)params.set('from',query);
 return 'product.html?'+params.toString();
}
let catalogFromQuery='';
let saved=new Set(),storageOK=true;
try{
 const ids=JSON.parse(localStorage.getItem('mity.favorites')||'[]');
 saved=new Set(Object.keys(registry).filter(id=>ids.includes(id)));
}catch{storageOK=false}
function paint(){
 for(const btn of all('.save'))btn.setAttribute('aria-pressed',saved.has(btn.dataset.save));
 const count=$('#saved b');
 count.hidden=false;count.textContent=saved.size;$('#saved').setAttribute('aria-label','Обране: '+saved.size);$('#favtitle').textContent='Обране ('+saved.size+')';
}
function toggle(id){
 if(saved.has(id))saved.delete(id);else saved.add(id);
 try{localStorage.setItem('mity.favorites',JSON.stringify([...saved]));storageOK=true}catch{storageOK=false}
 paint();
 if($('dialog').open){showList();$('#close').focus()}
 else notify(!storageOK?'Обране доступне лише до закриття сторінки.':saved.has(id)?'Додано до обраного':'Вилучено з обраного');
}
function showList(){
 const list=$('#list');list.replaceChildren();$('#clear-favorites').hidden=!saved.size;$('#clear-confirm').hidden=true;
 if(!saved.size){list.innerHTML='<section class="fav-empty"><svg class="ico" aria-hidden="true"><use href="#heart"/></svg><h3>Ваше обране поки порожнє</h3><p>Зберігайте цукерки та подарункові набори, які припали вам до душі.</p><a class="btn" href="catalog.html">Перейти до каталогу</a></section>';}
 if(!saved.size&&catalogFromQuery)list.querySelector('a').href=catalogHref(catalogFromQuery);
 if(!storageOK)list.append('Збереження після закриття сторінки недоступне.');
 for(const id of saved){
  const data=registry[id],row=document.createElement('div'),go=document.createElement('a'),remove=document.createElement('button'),img=document.createElement('img'),copy=document.createElement('span'),price=document.createElement('small');
  go.href=productHref(id,catalogFromQuery);go.className='fav-go';img.src=data.image;img.alt='';copy.textContent=data.name;price.textContent=data.price+' грн';copy.append(price);go.append(img,copy);
  remove.textContent='×';remove.dataset.save=id;remove.setAttribute('aria-label','Вилучити '+data.name);row.append(go,remove);list.append(row);
 }
}
paint();
$('#saved').onclick=()=>{showList();$('dialog').showModal()};
$('#close').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{if(e.target===$('dialog')&&e.clientX<$('dialog').getBoundingClientRect().left)$('dialog').close()};
$('#clear-favorites').onclick=()=>{$('#clear-confirm').hidden=false;$('#cancel-clear').focus()};
$('#cancel-clear').onclick=()=>{$('#clear-confirm').hidden=true;$('#clear-favorites').focus()};
$('#confirm-clear').onclick=()=>{saved.clear();try{localStorage.setItem('mity.favorites','[]');storageOK=true}catch{storageOK=false}paint();showList();$('#close').focus()};
window.addEventListener('pageshow',()=>{try{saved=new Set(JSON.parse(localStorage.getItem('mity.favorites')||'[]').filter(id=>Object.prototype.hasOwnProperty.call(registry,id)));paint();if($('dialog').open)showList()}catch{}});
window.addEventListener('storage',e=>{if(e.key==='mity.favorites'){try{saved=new Set(JSON.parse(e.newValue||'[]').filter(id=>registry[id]));paint();if($('dialog').open)showList()}catch{}}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-social]');if(b)notify(b.dataset.social+' — демонстраційний контакт, посилання ще недоступне.')});

// Перші три відповіді впливають на добір, бюджет обмежує його.
const stages=[
 ['Для кого подарунок?','Оберіть, кого хочете потішити.',['Коханій людині','Чоловікові','Мамі / родині','Колезі / керівнику','Собі']],
 ['Яке враження хочете створити?','Що найважливіше в цьому подарунку?',['Естетичне захоплення','Гастрономічне відкриття','Затишок і ніжність','Солідність']],
 ['Які смаки до вподоби?','Оберіть найближчий смаковий профіль.',['Асорті','Ягоди та фрукти','Темний шоколад','Молочний шоколад і горіхи']],
 ['Який ваш бюджет?','Покажемо лише набори в межах обраної суми.',['Будь-який','До 110 грн включно','Понад 110 до 250 грн','Понад 250 грн']]
];
const tags=[['0123','013','023'],['024','02','013'],['134','13','23'],['034','02','01']];
const symbols=[
 'M12 21 3 12C-2 5 6 -1 12 6C18 -1 26 5 21 12Z',
 'M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M3 21q0 -7 9 -7t9 7Z',
 'M12 21V11M12 15Q4 15 4 9Q10 9 12 15M12 18Q20 18 20 12Q14 12 12 18M12 11Q5 6 12 2Q19 6 12 11',
 'M6 8a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M2 20q0 -6 7 -6t7 6ZM16 5q6 3 0 6M18 14Q22 15 22 20H19',
 'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z'
];
let step=0,answers=[0],code='';
function render(focus=false){
 const done=step===4;
 $('#steps').innerHTML=stages.map((_,i)=>'<span '+(i===step||done?'class="current"':'')+'>Крок '+(i+1)+' / 4</span>').join('');
 $('#prev').hidden=!step;$('#next').hidden=done;
 $('#next').disabled=answers[step]===undefined;
 $('#next').textContent=step===3?'Підібрати набори':'Далі →';
 const area=$('#question');
 if(!done){
  const [title,hint,choices]=stages[step];
  area.innerHTML='<h3 tabindex="-1">'+title+'</h3><p>'+hint+'</p><div class="choices"></div>';
  choices.forEach((name,index)=>{
   const b=document.createElement('button');
   b.textContent=name;
   if(step===0)b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbols[index]+'"/></svg>');
   b.setAttribute('aria-pressed',answers[step]===index);
   b.onclick=()=>{answers[step]=index;all('.choices button').forEach(v=>v.setAttribute('aria-pressed',v===b));$('#next').disabled=false};
   $('.choices').append(b);
  });
 }else{
  const pool=products.slice(0,4).map((el,i)=>({el,score:tags[i].reduce((sum,t,j)=>sum+Number(t.includes(answers[j])),0)})).filter(({el})=>{
   const n=Number(el.dataset.price);return [true,n<=110,n>110&&n<=250,n>250][answers[3]];
  });
  const best=Math.max(...pool.map(x=>x.score));
  const picks=pool.filter(x=>x.score===best);
  area.innerHTML='<h3 tabindex="-1">'+(picks.length?'Ваш вибір':'Збігів немає. Змініть параметри.')+'</h3><div class="result"></div>';
  for(const {el} of picks){
   const b=document.createElement('a');
   b.className='result-link';b.href='product.html?id='+encodeURIComponent(el.id);
   b.textContent=el.querySelector('h3').textContent+' · '+el.dataset.price+' грн →';
   $('.result').append(b);
  }
  code='MITY-'+Math.floor(1000+Math.random()*9000);
  area.insertAdjacentHTML('beforeend','<button id="copy">Скопіювати код '+code+'</button><p>Демонстраційний промокод. Не надає знижки й не змінює суму кошика.</p>');
  $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(code);notify('Промокод скопійовано')}catch{window.prompt('Скопіюйте промокод',code)}};
 }
 if(focus)$('#question h3').focus({preventScroll:true});
}
if($('#quiz')){
$('#next').onclick=()=>{step++;render(true)};
$('#prev').onclick=()=>{step--;render(true)};
$('#reset').onclick=()=>{step=0;answers=[0];render(true)};
render();
}

// Catalog: preserve original group order until an explicit price sort.
if ($('#catalog-filters')) {
 const search=$('#catalog-search'), sort=$('#catalog-sort');
 const groups=['gifts','candies','extras'].map(id=>document.getElementById(id));
 const entries=groups.flatMap(group=>[...group.querySelectorAll('article')].map(el=>({el,group,grid:el.parentElement,price:Number(el.dataset.price),quantity:el.querySelector('h3').textContent.match(/\((\d+) шт\./)?.[1]||'',text:el.querySelector('h3').textContent+' '+el.querySelector('.info p').textContent})));
 const sorted=$('#sorted-results'), empty=$('#catalog-empty');
 let category='gifts',quantity='all';
 function restoreState(){
  const raw=history.state&&typeof history.state.mityCatalogQuery==='string'?history.state.mityCatalogQuery:location.search;
  const initial=readCatalogQuery(raw);
  category=initial.category;quantity=initial.quantity;search.value=initial.q;sort.value=initial.sort;
 }
 function rememberState(keepHash=false){
  catalogFromQuery=writeCatalogQuery({category,quantity,sort:sort.value,q:search.value});
  const state={...(history.state&&typeof history.state==='object'?history.state:{}),mityCatalogQuery:catalogFromQuery};
  // replaceState avoids creating a history entry for every typed character.
  // Some local-file browsers restrict query rewrites: state-only fallback preserves the entry.
  const nextURL=catalogHref(catalogFromQuery)+(keepHash?location.hash:'');
  try{history.replaceState(state,'',nextURL);}catch{try{history.replaceState(state,'');}catch{}}
  for(const entry of entries)for(const link of entry.el.querySelectorAll('a.photo,.info h3 a'))link.setAttribute('href',productHref(entry.el.id,catalogFromQuery));
 }
 restoreState();
 const normalize=s=>s.toLocaleLowerCase('uk').normalize('NFC').replace(/[’ʼ‘`]/g,"'").trim();
 function update(keepHash=false){
  const words=normalize(search.value).split(/\s+/).filter(Boolean);
  const matches=entries.filter(e=>(category==='all'||e.group.id===category)&&(category!=='gifts'||quantity==='all'||e.quantity===quantity)&&words.every(w=>normalize(e.text).includes(w)));
  const visible=new Set(matches);const sorting=sort.value!=='default';
  // Restore DOM nodes, not copies: favorites and original product IDs survive.
  entries.forEach(e=>{e.grid.append(e.el);e.el.hidden=!visible.has(e)});
  groups.forEach(g=>g.hidden=sorting||!matches.some(e=>e.group===g));
  if(sorting){matches.sort((a,b)=>sort.value==='asc'?a.price-b.price:b.price-a.price);matches.forEach(e=>sorted.querySelector('.grid').append(e.el));}
  sorted.hidden=!sorting||!matches.length;
  $('#sort-note').hidden=!sorting||!matches.length;
  $('#flavor-dashboard').hidden=!matches.some(e=>e.group.id==='candies');
  empty.hidden=matches.length!==0;$('#delivery-banner').hidden=!matches.length;
  $('#catalog-count').textContent='Знайдено товарів: '+matches.length;
  $('#filter-quantity').hidden=category!=='gifts';
  all('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
  all('[data-quantity]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.quantity===quantity)));
  rememberState(keepHash);
 }
 function reset(target=category,keepHash=false){category=target;quantity='all';search.value='';sort.value='default';update(keepHash);}
 search.addEventListener('input',()=>update());sort.addEventListener('change',()=>update());
 all('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;quantity='all';update()}));
 all('[data-quantity]').forEach(b=>b.addEventListener('click',()=>{quantity=b.dataset.quantity;update()}));
 $('#catalog-reset').onclick=()=>{reset();search.focus()};
 $('#empty-reset').onclick=()=>{reset();search.focus()};
 $('#empty-gifts').onclick=()=>{reset('gifts');search.focus()};
 function reveal(id){const e=entries.find(e=>e.el.id===id);if(e){if(e.el.hidden)reset(e.group.id,true);return e.el;}}
 // Favorites may point to a product hidden by the current filters.

 function followHash(){const el=reveal(location.hash.slice(1));if(el)requestAnimationFrame(()=>{all('.fav-highlight').forEach(x=>x.classList.remove('fav-highlight'));el.classList.add('fav-highlight');el.querySelector('.photo').focus({preventScroll:true});scrollTarget(el,'center');setTimeout(()=>el.classList.remove('fav-highlight'),4000)});}
 window.addEventListener('hashchange',followHash);
 window.addEventListener('popstate',()=>{restoreState();update(true);});
 update(true);if(location.hash)followHash();
}

// Native FAQ accordion; the shared name attribute works in modern browsers,
// and this listener also supports older iOS/WebKit implementations.
const faqItems=all('#faq details');
for(const item of faqItems){
 item.querySelector('summary').addEventListener('click',()=>{
  if(!item.open)for(const other of faqItems)if(other!==item)other.open=false;
 });
 item.addEventListener('toggle',()=>{
  if(item.open)for(const other of faqItems)if(other!==item)other.open=false;
 });
}

// One back-to-top control for either the document or the iOS scroll shell.
const backToTop=$('.back-to-top');
if(backToTop){
 const scrollPosition=()=>shellActive()?scrollShell.scrollTop:window.scrollY;
 const updateBackToTop=()=>{backToTop.hidden=scrollPosition()<120;};
 let pending=false;
 const scheduleBackToTop=()=>{
  if(pending)return;
  pending=true;
  requestAnimationFrame(()=>{pending=false;updateBackToTop();});
 };
 window.addEventListener('scroll',scheduleBackToTop,{passive:true});
 scrollShell?.addEventListener('scroll',scheduleBackToTop,{passive:true});
 window.addEventListener('resize',scheduleBackToTop,{passive:true});
 window.addEventListener('pageshow',scheduleBackToTop);
 backToTop.addEventListener('click',()=>{
  const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
  // Move focus to the header before the floating control is hidden.
  $('header .logo')?.focus({preventScroll:true});
  if(shellActive())scrollShell.scrollTo({top:0,behavior});
  else window.scrollTo({top:0,behavior});
 });
 updateBackToTop();
}
