'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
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
let saved=new Set(),storageOK=true;
try{
 const ids=JSON.parse(localStorage.getItem('mity.favorites')||'[]');
 saved=new Set(products.map(el=>el.id).filter(id=>ids.includes(id)));
}catch{storageOK=false}
function paint(){
 for(const btn of all('.save'))btn.setAttribute('aria-pressed',saved.has(btn.dataset.save));
 const count=$('#saved b');
 count.hidden=!saved.size;count.textContent=saved.size;
}
function toggle(id){
 if(saved.has(id))saved.delete(id);else saved.add(id);
 try{localStorage.setItem('mity.favorites',JSON.stringify([...saved]));storageOK=true}catch{storageOK=false}
 paint();
 if($('dialog').open){showList();$('#close').focus()}
 else notify(!storageOK?'Обране доступне лише до закриття сторінки.':saved.has(id)?'Додано до обраного':'Вилучено з обраного');
}
function showList(){
 const list=$('#list');
 list.textContent=saved.size?'':'В обраному поки немає товарів.';
 if(!storageOK)list.append(' Збереження після закриття сторінки недоступне.');
 for(const id of saved){
  const item=document.getElementById(id);
  const row=document.createElement('div'),go=document.createElement('button'),remove=document.createElement('button');
  go.textContent=item.querySelector('h3').textContent+' · '+item.dataset.price+' грн';
  go.onclick=()=>{$('dialog').close();item.querySelector('.photo').focus();item.scrollIntoView({block:'center'})};
  remove.textContent='×';remove.dataset.save=id;remove.setAttribute('aria-label','Вилучити '+go.textContent);
  row.append(item.querySelector('img').cloneNode(),go,remove);list.append(row);
 }
}
paint();
$('#saved').onclick=()=>{showList();$('dialog').showModal()};
$('#close').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{if(e.clientX<$('dialog').getBoundingClientRect().left)$('dialog').close()};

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
   const b=document.createElement('button');
   b.textContent=el.querySelector('h3').textContent+' · '+el.dataset.price+' грн →';
   b.onclick=()=>{location.hash=el.id;el.querySelector('.photo').focus({preventScroll:true});el.scrollIntoView({block:'center'})};
   $('.result').append(b);
  }
  code='MITY-'+Math.floor(1000+Math.random()*9000);
  area.insertAdjacentHTML('beforeend','<button id="copy">Скопіювати код '+code+'</button><p>Демонстраційний промокод. Не надає знижки й не змінює суму кошика.</p>');
  $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(code);notify('Промокод скопійовано')}catch{window.prompt('Скопіюйте промокод',code)}};
 }
 if(focus)$('#question h3').focus({preventScroll:true});
}
$('#next').onclick=()=>{step++;render(true)};
$('#prev').onclick=()=>{step--;render(true)};
$('#reset').onclick=()=>{step=0;answers=[0];render(true)};
render();
