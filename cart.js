'use strict';
(() => {
 const C=window.MityCart, byId=id=>document.getElementById(id);
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const E=Object.fromEntries(['items','empty','filled','count','storage-note','gift','gift-title','gift-cost','subtotal','shipping-label','shipping','total','total-note','progress','progress-text','progress-current','clear','clear-confirm','cancel-clear','confirm-clear','copy','copy-fallback','copy-text','cross-grid','demo-form','success'].map(k=>[k,byId('cart-'+k)]));
 const shipping=()=>window.MityOrder.quote(document.querySelector('input[name="cart-delivery"]:checked')?.value||'rozetka');
 const totalText=s=>s.rate===null?C.money(s.subtotal)+' + доставка':C.money(s.subtotal+s.rate);
 const icon=markup=>{const node=document.createElementNS('http://www.w3.org/2000/svg','svg');node.setAttribute('class','ico');node.setAttribute('viewBox','0 0 24 24');node.setAttribute('aria-hidden','true');node.innerHTML=markup;return node};
 const rows=new Map();
 function createRow(p){
  const row=el('div','cart-row');row.dataset.id=p.id;
  const product=el('div','cart-product'),photo=el('a','cart-image'),img=el('img'),desc=el('div','cart-desc'),name=el('a','',p.name),details=el('p','',p.characteristics.join(' · '));
  photo.href=name.href=productHref(p.id);photo.setAttribute('aria-label','Переглянути '+p.name);
  img.src=p.image;img.alt='';img.width=112;img.height=90;photo.append(img);desc.append(name,details);product.append(photo,desc);
  const unit=el('div','cart-unit');unit.append(el('span','cart-mobile-label','Ціна за од.'),el('span','',C.money(p.price)));
  const step=el('div','cart-stepper'),minus=el('button','','−'),plus=el('button','','+'),input=el('input');
  minus.type=plus.type='button';minus.setAttribute('aria-label','Зменшити кількість — '+p.name);plus.setAttribute('aria-label','Збільшити кількість — '+p.name);
  input.type='number';input.min='1';input.max=String(C.MAX);input.step='1';input.inputMode='numeric';input.value=String(p.quantity);input.setAttribute('aria-label','Кількість — '+p.name);
  const current=()=>C.get().find(x=>x.id===p.id)?.quantity||1;
  minus.addEventListener('click',()=>C.setQuantity(p.id,current()-1));plus.addEventListener('click',()=>C.setQuantity(p.id,current()+1));
  input.addEventListener('input',()=>{if(input.value!=='')C.setQuantity(p.id,input.value)});
  input.addEventListener('change',()=>{input.value=String(C.qty(input.value||current()));C.setQuantity(p.id,input.value)});
  input.addEventListener('blur',()=>{if(input.value==='')input.value=String(current())});
  step.append(minus,input,plus);
  const quantityWrap=el('div','cart-quantity');quantityWrap.append(el('span','cart-mobile-label','Кількість'),step);
  const total=el('div','cart-line-total'),sum=el('span');total.append(el('span','cart-mobile-label','Сума'),sum);
  const remove=el('button','cart-remove');remove.type='button';remove.title='Вилучити товар';remove.setAttribute('aria-label','Вилучити '+p.name);
  remove.append(icon('<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>'));
  remove.addEventListener('click',()=>{const position=[...rows.keys()].indexOf(p.id);C.remove(p.id);const list=[...rows.values()];(list[Math.min(position,list.length-1)]?.remove||E.empty.querySelector('.btn')).focus({preventScroll:true})});
  row.append(product,unit,quantityWrap,total,remove);
  return {row,input,minus,plus,sum,remove};
 }
 function closeConfirmation(){E['clear-confirm'].hidden=true;E.clear.setAttribute('aria-expanded','false')}
 function sync(){
  const items=C.get(),empty=items.length===0;
  E.empty.hidden=!empty;E.filled.hidden=empty;E['storage-note'].hidden=C.available();
  E.count.textContent='Позицій: '+items.length+' · Одиниць товару: '+C.count();
  const ids=new Set(items.map(p=>p.id));
  for(const [id,r] of rows){if(!ids.has(id)){r.row.remove();rows.delete(id)}}
  for(const p of items){
   let r=rows.get(p.id);if(!r){r=createRow(p);rows.set(p.id,r);E.items.append(r.row)}
   if(r.input.value!==String(p.quantity))r.input.value=String(p.quantity);
   r.minus.disabled=p.quantity<=1;r.plus.disabled=p.quantity>=C.MAX;r.sum.textContent=C.money(p.price*p.quantity);
  }
  const gifts=C.gifts();
  E.gift.hidden=!gifts;E['gift-cost'].hidden=!gifts;E['gift-title'].textContent=gifts===2?'+2 крафтові цукерки у подарунок':'+ Крафтові цукерки у подарунок ('+gifts+' шт.)';
  syncTotals();
  if(!locked)E.success.hidden=true;E['copy-fallback'].hidden=true;
  if(empty){closeConfirmation();E['demo-form'].reset()}
 }
 function syncTotals(){
  const s=shipping();
  E.subtotal.textContent=C.money(s.subtotal);
  E['shipping-label'].textContent='Доставка · '+s.name;
  E.shipping.textContent=s.rate===null?'За тарифами':C.money(s.rate);
  E.total.textContent=totalText(s);
  E['total-note'].hidden=s.rate!==null;
  E.progress.value=Math.min(1200,s.subtotal);
  E['progress-current'].textContent=C.money(s.subtotal);
  E['progress-text'].textContent=s.free?'Безкоштовна доставка доступна':'До безкоштовної доставки залишилося '+C.money(1200-s.subtotal);
  all('[data-rate]').forEach(el=>{el.textContent=s.free?'Безкоштовно':el.dataset.rate==='rozetka'?'49 грн':'За тарифами'});
 }
 for(const radio of all('input[name="cart-delivery"]'))radio.addEventListener('change',()=>{syncTotals();if(!locked)E.success.hidden=true;E['copy-fallback'].hidden=true});
 E.clear.setAttribute('aria-controls','cart-clear-confirm');E.clear.setAttribute('aria-expanded','false');
 E.clear.addEventListener('click',()=>{E['clear-confirm'].hidden=false;E.clear.setAttribute('aria-expanded','true');E['cancel-clear'].focus()});
 E['cancel-clear'].addEventListener('click',()=>{closeConfirmation();E.clear.focus()});
 E['confirm-clear'].addEventListener('click',()=>{C.clear();E.empty.querySelector('.btn').focus({preventScroll:true})});
 E['clear-confirm'].addEventListener('keydown',e=>{if(e.key==='Escape'){closeConfirmation();E.clear.focus()}});
 function copyText(){
  const s=shipping(),items=C.get();
  const lines=['Мить — перелік товарів',''];
  items.forEach((p,i)=>lines.push((i+1)+'. '+p.name,'   '+p.characteristics.join(' · '),'   '+C.money(p.price)+' × '+p.quantity+' = '+C.money(p.price*p.quantity)));
  if(C.gifts())lines.push('Акційні крафтові цукерки — '+C.gifts()+' шт., 0 грн');
  lines.push('','Вартість товарів: '+C.money(s.subtotal),'Доставка ('+s.name+'): '+(s.rate===null?'за тарифами перевізника':C.money(s.rate)),'Разом: '+totalText(s),'','Демонстраційний перелік. Замовлення не надіслано.');
  return lines.join('\n');
 }
 E.copy.addEventListener('click',async()=>{
  if(!C.count())return;
  const text=copyText();
  try{await navigator.clipboard.writeText(text);notify('Перелік скопійовано');return}catch{}
  E['copy-fallback'].hidden=false;E['copy-text'].value=text;E['copy-text'].focus();E['copy-text'].select();
  let copied=false;try{copied=document.execCommand('copy')}catch{}
  if(copied){E['copy-fallback'].hidden=true;E.copy.focus();notify('Перелік скопійовано')}
  else notify('Виділіть і скопіюйте перелік вручну');
 });
 for(const id of ['extra4','extra1','extra2','extra3']){
  const p=registry[id],a=el('article'),link=el('a','photo'),img=el('img'),info=el('div','info'),h=el('h3'),title=el('a','',p.name),buy=el('div','buy'),price=el('strong','',C.money(Number(p.price))),add=el('button','btn','До кошика');
  a.id='cart-cross-'+id;link.href=title.href=productHref(id);img.src=p.image;img.alt=p.name;img.loading='lazy';link.append(img);
  h.append(title);info.append(h);buy.append(price,add);info.append(buy);
  add.type='button';add.dataset.cartAdd=id;add.setAttribute('aria-label','До кошика — '+p.name);
  a.append(link,info);E['cross-grid'].append(a);
 }
 const form=E['demo-form'],submit=byId('cart-submit');
 let submitting=false,locked=false;
 function checkoutError(message){
  E.success.textContent=message;E.success.hidden=false;E.success.focus({preventScroll:true});
 }
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(submitting||locked)return;
  if(!C.count()){notify('Ваш кошик порожній. Додайте товар перед оформленням.');return}
  // Native required/pattern validation plus explicit whitespace/phone checks.
  // The contacts are demo fields only: they are never serialized or saved.
  if(!form.reportValidity())return;
  for(const field of form.querySelectorAll('input[required]:not([type="radio"])')){
   if(!field.value.trim()||(field.type==='tel'&&field.value.replace(/\D/g,'').length<7)){field.setCustomValidity('Заповніть поле коректними демонстраційними даними.');field.reportValidity();return}
  }
  const method=document.querySelector('input[name="cart-delivery"]:checked')?.value;
  const payment=form.querySelector('input[name="cart-payment"]:checked')?.value;
  submitting=true;submit.disabled=true;E.success.hidden=true;
  try{
   const result=window.MityOrder.checkout(method,payment);
   if(result.ok){
    form.reset();
    location.href='success.html';
    return;
   }
   if(result.reason==='empty')notify('Ваш кошик порожній. Додайте товар перед оформленням.');
   else if(result.reason==='changed')checkoutError('Кошик змінився в іншій вкладці. Перевірте його склад і спробуйте ще раз.');
   else if(result.reason==='options')checkoutError('Оберіть спосіб доставки та оплати.');
   else if(result.reason==='rollback'){
    locked=true;
    checkoutError('Не вдалося завершити збереження. Кошик не очищено. Не повторюйте оформлення, доки не перевірите останнє локальне замовлення та доступ до сховища браузера.');
   }else checkoutError('Не вдалося зберегти демозамовлення у браузері. Кошик не очищено. Дозвольте локальне збереження та спробуйте ще раз.');
  }finally{
   // On successful checkout the cart is empty; the form stays disabled on this
   // page until navigation or until a later cart update brings it back.
   submitting=false;submit.disabled=locked||!C.count();
  }
 });
 form.addEventListener('input',e=>{e.target.setCustomValidity?.('');if(!locked)E.success.hidden=true});
 document.addEventListener('mity:cart-change',()=>{if(!submitting&&!locked)submit.disabled=!C.count()});
 document.addEventListener('mity:cart-change',sync);
 sync();
 submit.disabled=!C.count();
})();
