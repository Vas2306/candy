'use strict';
(() => {
 const C=window.MityCart,O=window.MityOrder;
 const byId=id=>document.getElementById('success-'+id);
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 function itemRow(p){
  const row=el('div','success-row'+(p.id==='gift_box_01'?' success-gift':''));
  if(p.id==='gift_box_01'){
   const gift=el('div','success-gift-icon');
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
   svg.innerHTML='<rect x="3" y="9" width="18" height="4" rx="1"/><path d="M5 13v8h14v-8M12 9v12M12 9C9 9 5 7 5 4c0-2 4-2 7 5 3-7 7-7 7-5 0 3-4 5-7 5Z"/>';
   gift.append(svg);row.append(gift);
  }else{
   const photo=el('img','success-photo');photo.src=C.product(p.id).image;photo.alt='';photo.width=90;photo.height=72;row.append(photo);
  }
  const desc=el('div','success-item-text'),name=el('h3','',p.name);
  desc.append(name,el('p','',p.characteristics.join(' · ')),el('p','',C.money(p.price)+' × '+p.quantity+' од.'));
  row.append(desc,el('strong','success-line-price',C.money(p.price*p.quantity)));
  return row;
 }
 function render(){
  const order=O.read();
  byId('content').hidden=!order;byId('empty').hidden=!!order;
  if(!order){byId('items').replaceChildren();byId('number').textContent='';return}
  const s=O.quote(order.delivery.method,order.items);
  byId('number').textContent=order.number;
  byId('items').replaceChildren(...order.items.map(itemRow));
  byId('subtotal').textContent=C.money(s.subtotal);
  byId('method').textContent=O.deliveries[order.delivery.method];
  byId('fee').textContent=order.delivery.fee===null?'За тарифами перевізника':C.money(order.delivery.fee);
  byId('payment').textContent=O.payments[order.payment];
  byId('total-label').textContent=order.delivery.fee===null?'Разом без доставки':'Разом';
  byId('total').textContent=C.money(order.total);
  byId('tariff-note').hidden=order.delivery.fee!==null;
 }
 // Direct navigation and refreshed/back-forward pages read only local order data.
 // This page never creates orders or changes the cart.
 render();
 window.addEventListener('pageshow',render);
 window.addEventListener('storage',e=>{if(e.key==='mity.order.v1'||e.key===null)render()});
})();
