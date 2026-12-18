'use strict';
// Cart uses the same approved local product registry as the catalogue and PDP.
// Each selectable box variant in v7 is represented by its own product ID.
(() => {
 const KEY='mity.cart.v1', MAX=99;
 const has=id=>Object.prototype.hasOwnProperty.call(registry,id);
 const money=n=>new Intl.NumberFormat('uk-UA',{maximumFractionDigits:0}).format(n)+' грн';
 const qty=n=>Number.isFinite(Number(n))?Math.min(MAX,Math.max(1,Math.floor(Number(n)))):1;
 function product(id){
  if(!has(id))return null;
  const p=registry[id];
  let characteristics;
  if(id==='box_01')characteristics=['12 цукерок','180 г','Білий, молочний, темний шоколад','Подарункова коробка'];
  else if(p.category==='gifts')characteristics=[p.quantity+' '+(p.quantity===3||p.quantity===4?'цукерки':'цукерок')+' у наборі','Подарунковий набір'];
  else if(p.category==='candies')characteristics=['1 цукерка',p.description];
  else characteristics=['Доповнення до подарунка'];
  return {id,name:p.name,image:p.image,price:Number(p.price),characteristics,category:p.category};
 }
 let items=[],available=true;
 function decode(raw){
  let parsed;try{parsed=JSON.parse(raw||'[]')}catch{return []}
  if(!Array.isArray(parsed))return [];
  const result=new Map();
  for(const item of parsed){
   if(!item||typeof item.id!=='string'||!has(item.id)||!Number.isInteger(item.quantity)||item.quantity<1)continue;
   const p=product(item.id),prior=result.get(item.id);
   result.set(item.id,{...p,quantity:Math.min(MAX,(prior?.quantity||0)+item.quantity)});
  }
  return [...result.values()];
 }
 function reload(){try{items=decode(localStorage.getItem(KEY));available=true}catch{available=false}}
 reload();
 const get=()=>items.map(p=>({...p,characteristics:[...p.characteristics]}));
 const count=()=>items.reduce((n,p)=>n+p.quantity,0);
 const subtotal=()=>items.reduce((n,p)=>n+p.price*p.quantity,0);
 const gifts=()=>2*(items.find(p=>p.id==='box_01')?.quantity||0);
 function paintCount(){
  for(const b of all('[data-cart-link]')){
   b.querySelector('b').textContent=count();
   b.setAttribute('aria-label','Кошик: '+count()+' од.');
   b.title='Кошик ('+count()+')';
  }
 }
 function changed(){
  paintCount();
  document.dispatchEvent(new CustomEvent('mity:cart-change'));
 }
 function persist(){
  try{localStorage.setItem(KEY,JSON.stringify(items));available=true}catch{available=false}
  changed();
 }
 function checkLatest(){if(available)reload()}
 function add(id,quantity=1){
  if(!has(id))return false;
  checkLatest();
  const old=items.find(p=>p.id===id),n=qty(quantity);
  const before=old?.quantity||0,after=Math.min(MAX,before+n);
  if(after===before){notify('Досягнуто максимальної кількості: 99 од.');return false}
  if(old)old.quantity=after;else items.push({...product(id),quantity:after});
  persist();
  notify(!available?'Кошик не вдалося зберегти. Зміни доступні лише на цій сторінці.':after-before<n?'Додано до кошика. Максимум — 99 од.':'Додано до кошика');
  return true;
 }
 function setQuantity(id,n){
  checkLatest();
  const p=items.find(p=>p.id===id);if(!p){changed();return}
  p.quantity=qty(n);persist();
 }
 function remove(id){
  checkLatest();items=items.filter(p=>p.id!==id);persist();
  notify(available?'Товар вилучено з кошика':'Кошик змінено лише на цій сторінці');
 }
 function clear(){
  items=[];persist();
  notify(available?'Кошик очищено':'Кошик очищено лише на цій сторінці');
 }
 window.MityCart=Object.freeze({get,count,subtotal,gifts,add,setQuantity,remove,clear,money,qty,product,available:()=>available,MAX});
 for(const b of all('[data-cart-add]')){
  const id=b.dataset.cartAdd||b.closest('article')?.id.replace(/^pdp-card-/,'');
  if(has(id))b.setAttribute('aria-label','До кошика — '+registry[id].name);
 }
 for(const b of all('[data-cart-link]')){
  b.addEventListener('click',()=>{if(!document.body.classList.contains('cart-page'))location.href='cart.html'});
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-cart-add]');if(!b)return;
  const id=b.dataset.cartAdd||b.closest('article')?.id.replace(/^pdp-card-/,'');
  if(id)add(id);
 });
 // Keep badge and cart up to date on another tab and on browser Back/Forward.
 window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){reload();changed()}});
 window.addEventListener('pageshow',()=>{if(available)reload();changed()});
 paintCount();
})();
