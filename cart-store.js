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
 // Checkout: store the last demo order before clearing the persisted cart.
 // No contact fields are accepted by this interface.
 const ORDER_KEY='mity.order.v1';
 const deliveries=Object.freeze({nova:'Нова пошта',ukr:'Укрпошта',rozetka:'ROZETKA'});
 const payments=Object.freeze({card:'Карткою (демо)',cod:'Післяплата (демо)'});
 const validOption=(options,value)=>Object.prototype.hasOwnProperty.call(options,value);
 function quote(method,list=get()){
  if(!validOption(deliveries,method))return null;
  const subtotal=list.reduce((n,p)=>n+p.price*p.quantity,0);
  const free=subtotal>=1200,rate=free?0:method==='rozetka'?49:null;
  return {name:deliveries[method],rate,subtotal,free};
 }
 function number(previous){
  let result;
  do{
   let token;
   try{
    if(typeof crypto!=='undefined'&&typeof crypto.getRandomValues==='function')token=Array.from(crypto.getRandomValues(new Uint8Array(10)),n=>n.toString(16).padStart(2,'0')).join('');
   }catch{}
   if(!token)token=Array.from({length:20},()=>Math.floor(Math.random()*16).toString(16)).join('');
   result='MITY-'+Date.now().toString(36).toUpperCase()+'-'+token.toUpperCase();
  }while(result===previous);
  return result;
 }
 function normalizeOrder(raw){
  let o;try{o=JSON.parse(raw||'null')}catch{return null}
  if(!o||typeof o.number!=='string'||!/^MITY-[0-9A-Z]+-[0-9A-F]{20}$/.test(o.number)||!Array.isArray(o.items)||!o.items.length||!o.delivery||!validOption(deliveries,o.delivery.method)||!validOption(payments,o.payment))return null;
  const ids=new Set();let gift=0,expectedGift=0;
  const list=[];
  for(const p of o.items){
   if(!p||typeof p.id!=='string'||ids.has(p.id)||typeof p.name!=='string'||!p.name.trim()||!Array.isArray(p.characteristics)||!p.characteristics.every(c=>typeof c==='string')||!Number.isSafeInteger(p.price)||p.price<0||!Number.isInteger(p.quantity)||p.quantity<1)return null;
   if(p.id==='gift_box_01'){
    if(p.price!==0||p.quantity>198)return null;gift=p.quantity;
   }else{
    if(!has(p.id)||p.quantity>MAX)return null;
    if(p.id==='box_01')expectedGift=p.quantity*2;
   }
   ids.add(p.id);list.push({id:p.id,name:p.name,characteristics:[...p.characteristics],price:p.price,quantity:p.quantity});
  }
  if(gift!==expectedGift||list.every(p=>p.id==='gift_box_01'))return null;
  const s=quote(o.delivery.method,list);
  if(o.delivery.fee!==s.rate||!Number.isSafeInteger(o.total)||o.total!==s.subtotal+(s.rate??0))return null;
  return {number:o.number,items:list,delivery:{method:o.delivery.method,fee:o.delivery.fee},payment:o.payment,total:o.total};
 }
 function readOrder(){
  try{return normalizeOrder(localStorage.getItem(ORDER_KEY))}catch{return null}
 }
 function checkout(method,payment){
  if(!validOption(deliveries,method)||!validOption(payments,payment))return {ok:false,reason:'options'};
  if(!available)return {ok:false,reason:'storage'};
  let cartRaw,previousRaw;
  try{
   cartRaw=localStorage.getItem(KEY);
   previousRaw=localStorage.getItem(ORDER_KEY);
  }catch{return {ok:false,reason:'storage'}}
  const snapshot=decode(cartRaw);
  // Do not silently order stale contents if a different tab has changed them.
  if(JSON.stringify(snapshot)!==JSON.stringify(items)){
   items=snapshot;available=true;changed();
   return {ok:false,reason:items.length?'changed':'empty'};
  }
  if(!snapshot.length)return {ok:false,reason:'empty'};
  const list=snapshot.map(p=>({id:p.id,name:p.name,characteristics:[...p.characteristics],price:p.price,quantity:p.quantity}));
  const giftCount=2*(snapshot.find(p=>p.id==='box_01')?.quantity||0);
  if(giftCount)list.push({id:'gift_box_01',name:'Акційні крафтові цукерки',characteristics:['Подарунок до великого асорті «Мить»'],price:0,quantity:giftCount});
  const s=quote(method,list);
  const order={number:number(normalizeOrder(previousRaw)?.number),items:list,delivery:{method,fee:s.rate},payment,total:s.subtotal+(s.rate??0)};
  const payload=JSON.stringify(order);
  let written=false,reason='storage';
  try{
   localStorage.setItem(ORDER_KEY,payload);written=true;
   if(localStorage.getItem(ORDER_KEY)!==payload)throw new Error('Order verification failed');
   if(localStorage.getItem(KEY)!==cartRaw){reason='changed';throw new Error('Cart changed')}
   // A successful setItem is required before any in-memory clear or navigation.
   localStorage.setItem(KEY,'[]');
  }catch{
   // A failed storage write leaves the cart intact. Restore the previous order
   // when possible, without replacing an order written by another tab.
   if(written){
    try{
     if(localStorage.getItem(ORDER_KEY)===payload){
      if(previousRaw===null)localStorage.removeItem(ORDER_KEY);
      else localStorage.setItem(ORDER_KEY,previousRaw);
     }
    }catch{return {ok:false,reason:'rollback'}}
   }
   if(reason==='changed'){reload();changed()}
   return {ok:false,reason};
  }
  items=[];available=true;changed();
  return {ok:true,order};
 }
 window.MityOrder=Object.freeze({quote,checkout,read:readOrder,deliveries,payments});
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
