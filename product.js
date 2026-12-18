'use strict';
// Product data is local; common favorites and navigation live in script.js.
const pdpQuickHTML="<button type=\"button\" data-demo aria-label=\"Швидке замовлення через Viber\" title=\"Viber\"><svg class=\"messenger-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11a8.8 8.8 0 0 1-9.2 9H9l-4.3 2v-4.6A8.6 8.6 0 0 1 3 11C3 5.7 6.6 2.6 12 2.6S21 5.7 21 11Z\"/><path d=\"m8 7.2 1.5-.4 1.6 2.8-1.2 1.1a7 7 0 0 0 3.3 3.3l1.1-1.2 2.8 1.6-.4 1.5c-.2.6-.7.8-1.3.7-4.8-.8-8.1-4.1-8.9-8.2-.1-.6.2-1.1.8-1.2Z\"/><path d=\"M13 6.5a4.6 4.6 0 0 1 4.4 4.4M13 9a2.1 2.1 0 0 1 1.9 1.9\"/></svg></button><button type=\"button\" data-demo aria-label=\"Швидке замовлення через Telegram\" title=\"Telegram\"><svg class=\"messenger-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"currentColor\"><path d=\"M21.7 3.5 2.8 10.8c-1.3.5-1.3 1.2-.2 1.5l4.9 1.5 1.9 5.8c.2.6.1.8.8.8.5 0 .8-.2 1-.4l2.7-2.6 5 3.7c.9.5 1.5.2 1.7-.8l3.2-15.1c.3-1.3-.5-1.9-1.4-1.5ZM9.3 13.5l9.6-6.2c.4-.2.7-.1.4.2l-7.9 7.2-.3 3.2-1.8-4.4Z\"/></svg></button>";
(() => {
 const productParams=new URLSearchParams(location.search);
 const idParam=productParams.get('id');
 catalogFromQuery=validCatalogContext(productParams.get('from'));
 if(catalogFromQuery){
  $('#pdp-catalog-link').href=catalogHref(catalogFromQuery);
  $('#nav a[href="catalog.html"]').href=catalogHref(catalogFromQuery);
  $('#pdp-not-found a').href=catalogHref(catalogFromQuery);
 }
 const id=idParam===null?'box_01':idParam;
 if(!Object.prototype.hasOwnProperty.call(registry,id)){
  $('#pdp-not-found').hidden=false;
  document.title='Товар не знайдено — Мить';
  return;
 }
 const product=registry[id];
 const mainSet=id==='box_01';
 const names={gifts:'Подарункові набори',candies:'Крафтові цукерки',extras:'Доповнення до подарунка'};
 const name=product.name;
 const category=product.category;
 const unitPrice=Number(product.price);
 const allIds=Object.keys(registry);
 const photos=mainSet?[
  {src:'images/product/01_main.webp',alt:'Велике асорті «Мить» — коробка з 12 цукерками'},
  {src:'images/product/02_close-up.webp',alt:'Цукерки та трюфель крупним планом'},
  {src:'images/product/03_lifestyle.webp',alt:'Подарунковий набір за чашкою кави'}
 ]:[{src:product.image,alt:name}];
 const setDetails=[
  ['Артикул','2601008878'],['Маса нетто','180 г'],['Кількість','12 цукерок'],
  ['Шоколад','Білий, молочний, темний'],['Виготовлення','Під замовлення, 1–2 дні'],
  ['Пакування','Подарункова коробка з атласним бантом'],['Термін придатності','30 днів'],
  ['Зберігання','18 ± 3 °C, відносна вологість не більше 75%']
 ];
 const giftFAQ=[
  ['Чи входить подарункове пакування у вартість?','Так, коробка з атласним бантом включена у вартість.'],
  ['Скільки цукерок у наборі?','12 цукерок із трьох видів шоколаду. За акцією — ще 2 у подарунок.'],
  ['Коли виготовляють цукерки та який термін придатності?','Виготовлення за 1–2 дні до відправлення. Термін придатності — 30 днів.'],
  ['Як зберігати та подавати цукерки?','Зберігайте за температури 18 ± 3 °C та відносної вологості не більше 75%. Якщо зберігали в холодильнику, дістаньте за 15–20 хвилин до подачі.'],
  ['Як отримати й оплатити замовлення?','Нова пошта й Укрпошта — за тарифами перевізників, ROZETKA — 49 грн. Від 1200 грн доставка безкоштовна. Онлайн-оплата карткою або післяплата — демонстраційні умови.']
 ];
 const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const productURL=value=>escape(productHref(value,catalogFromQuery));
 const amount=value=>new Intl.NumberFormat('uk-UA',{maximumFractionDigits:0}).format(value)+' грн';
 const svgIcon=id=>'<svg aria-hidden="true" class="ico"><use href="#'+id+'"></use></svg>';
 document.title=name+' — Мить';
 $('#pdp-catalog-link').href=catalogHref(catalogFromQuery||'category='+category);
 $('#pdp-crumb-name').textContent=name;
 $('#pdp-meta').textContent=names[category]+(mainSet?' · Артикул 2601008878':'');
 $('#pdp-name').textContent=name;
 const subtitle=mainSet?'12 цукерок · 180 г · Подарункова коробка':(product.quantity?(product.quantity===1?'1 цукерка':product.quantity+(product.quantity>=2&&product.quantity<=4?' цукерки':' цукерок')):'')+(category==='gifts'?' · Подарунковий набір':'');
 $('#pdp-subtitle').textContent=subtitle;
 $('#pdp-subtitle').hidden=!subtitle;
 $('#pdp-description').textContent=mainSet?'Асорті з білого, молочного та темного шоколаду з різними начинками. Подарункова коробка з атласним бантом уже включена у вартість.':product.description;
 $('#pdp-price').textContent=amount(unitPrice);
 $('#pdp-offer').hidden=!mainSet;
 $('#pdp-benefits').hidden=!mainSet;
 $('#pdp-time').hidden=!mainSet;
 $('#pdp-save').dataset.save=id;
 $('#pdp-save').setAttribute('aria-label','До обраного — '+name);
 $('#pdp-quick-buttons').innerHTML=pdpQuickHTML;
 // Only real, distinct products of the same gift-box quantity are options.
 const variants=category==='gifts'?allIds.filter(key=>registry[key].category==='gifts'&&registry[key].quantity===product.quantity):[];
 if(variants.length>1){
  $('#pdp-variants').hidden=false;
  $('#pdp-variant-heading').textContent='Варіанти набору ('+product.quantity+' шт.)';
  const ordered=[id,...variants.filter(key=>key!==id)];
  $('#pdp-variant-grid').innerHTML=ordered.map(key=>{
   const p=registry[key],selected=key===id;
   const contents='<img src="'+escape(p.image)+'" alt=""><span><strong>'+escape(p.name.replace(/ \(\d+ шт\.\)$/,''))+'</strong><b>'+amount(Number(p.price))+'</b></span>';
   return selected?'<span class="pdp-variant current" aria-current="true">'+contents+'<span class="pdp-variant-check" aria-label="Вибрано">✓</span></span>':'<a class="pdp-variant" href="'+productURL(key)+'">'+contents+'</a>';
  }).join('');
 }
 // Gallery: do not manufacture additional images for other catalog items.
 const multi=photos.length>1;
 const thumbs=$('#pdp-thumbs');
 if(multi)thumbs.innerHTML=photos.map((photo,index)=>'<button type="button" data-pdp-photo="'+index+'" aria-label="Фото '+(index+1)+': '+escape(photo.alt)+'" aria-pressed="false"><img src="'+escape(photo.src)+'" alt=""></button>').join('');
 ['#pdp-prev','#pdp-next','#pdp-photo-count','#pdp-thumbs','#pdp-zoom-prev','#pdp-zoom-next','#pdp-zoom-count'].forEach(selector=>{$(selector).hidden=!multi;});
 const zoom=$('#pdp-zoom');
 const zoomImage=$('#pdp-zoom-image');
 const zoomViewport=$('#pdp-zoom-viewport'),zoomPicture=$('#pdp-zoom-picture'),zoomToggle=$('#pdp-zoom-toggle');
 let photoIndex=0,zoomTrigger=null,zoomScale=1,drag=null,ignorePictureClick=false;
 function layoutZoom(center={x:.5,y:.5}){
  if(!zoom.open)return;
  const ratio=zoomImage.naturalWidth&&zoomImage.naturalHeight?zoomImage.naturalWidth/zoomImage.naturalHeight:1;
  zoomViewport.style.aspectRatio=String(ratio);
  // Keep the viewport size independent of the enlarged image.
  const width=zoomViewport.getBoundingClientRect().width;
  if(width)zoomViewport.style.height=Math.round(width/ratio)+'px';
  const bounds=zoomViewport.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  const fitWidth=Math.min(bounds.width,bounds.height*ratio);
  zoomPicture.style.width=Math.round(fitWidth*zoomScale)+'px';
  zoomPicture.style.height=Math.round(fitWidth/ratio*zoomScale)+'px';
  // Scroll to the selected point. Overflow is confined to the photo viewport.
  zoomViewport.scrollLeft=zoomScale===1?0:Math.max(0,zoomPicture.offsetLeft+zoomPicture.offsetWidth*center.x-zoomViewport.clientWidth/2);
  zoomViewport.scrollTop=zoomScale===1?0:Math.max(0,zoomPicture.offsetTop+zoomPicture.offsetHeight*center.y-zoomViewport.clientHeight/2);
 }
 function setZoomScale(scale,center){
  zoomScale=scale===2?2:1;
  const expanded=zoomScale===2;
  zoomViewport.dataset.zoomed=String(expanded);
  const label=expanded?'Зменшити фото до 100%':'Збільшити фото до 200%';
  for(const button of [zoomPicture,zoomToggle]){
   button.setAttribute('aria-pressed',String(expanded));button.setAttribute('aria-label',label);button.title=label;
  }
  zoomToggle.textContent=expanded?'200%':'100%';
  layoutZoom(center);
 }
 function showZoomPhoto(photo){
  zoomImage.src=photo.src;zoomImage.alt=photo.alt;
  setZoomScale(1);
 }
 zoomImage.addEventListener('load',()=>layoutZoom());
 zoomToggle.onclick=()=>setZoomScale(zoomScale===1?2:1);
 zoomPicture.addEventListener('click',event=>{
  if(ignorePictureClick){ignorePictureClick=false;return;}
  const bounds=zoomPicture.getBoundingClientRect();
  const center=event.detail&&bounds.width&&bounds.height?{
   x:Math.min(1,Math.max(0,(event.clientX-bounds.left)/bounds.width)),
   y:Math.min(1,Math.max(0,(event.clientY-bounds.top)/bounds.height))
  }:{x:.5,y:.5};
  setZoomScale(zoomScale===1?2:1,center);
 });
 // Touch devices use native two-axis scrolling. Desktop supports mouse drag as well.
 zoomViewport.addEventListener('pointerdown',event=>{
  if(zoomScale!==2||event.pointerType!=='mouse'||event.button!==0)return;
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:zoomViewport.scrollLeft,top:zoomViewport.scrollTop,moved:false};
 });
 zoomViewport.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  if(!drag.moved&&Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<5)return;
  if(!drag.moved){drag.moved=true;zoomPicture.setPointerCapture?.(event.pointerId);}
  event.preventDefault();
  zoomViewport.scrollLeft=drag.left-(event.clientX-drag.x);
  zoomViewport.scrollTop=drag.top-(event.clientY-drag.y);
 });
 function finishDrag(event){
  if(!drag||drag.id!==event.pointerId)return;
  if(drag.moved){ignorePictureClick=true;setTimeout(()=>{ignorePictureClick=false;},0);}
  if(zoomPicture.hasPointerCapture?.(event.pointerId))zoomPicture.releasePointerCapture(event.pointerId);
  drag=null;
 }
 zoomViewport.addEventListener('pointerup',finishDrag);
 zoomViewport.addEventListener('pointercancel',finishDrag);
 zoomViewport.addEventListener('pointerleave',event=>{if(drag&&!drag.moved)finishDrag(event);});
 window.addEventListener('resize',()=>layoutZoom());
 window.visualViewport?.addEventListener('resize',()=>layoutZoom());
 function showPhoto(next){
  photoIndex=(next+photos.length)%photos.length;
  const photo=photos[photoIndex];
  $('#pdp-image').src=photo.src;$('#pdp-image').alt=photo.alt;
  $('#pdp-photo-count').textContent=(photoIndex+1)+' / '+photos.length;
  if(zoom.open)showZoomPhoto(photo);
  $('#pdp-zoom-count').textContent=(photoIndex+1)+' / '+photos.length;
  all('[data-pdp-photo]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.pdpPhoto)===photoIndex)));
 }
 function openZoom(trigger){
  zoomTrigger=trigger;showZoomPhoto(photos[photoIndex]);
  if(typeof zoom.showModal==='function')zoom.showModal();
  else zoom.setAttribute('open','');
  layoutZoom();$('#pdp-zoom-close').focus();
 }
 function closeZoom(){
  if(!zoom.open)return;
  if(typeof zoom.close==='function')zoom.close();
  else{zoom.removeAttribute('open');setZoomScale(1);drag=null;zoomTrigger?.focus({preventScroll:true});}
 }
 $('#pdp-prev').onclick=()=>showPhoto(photoIndex-1);
 $('#pdp-next').onclick=()=>showPhoto(photoIndex+1);
 $('#pdp-zoom-prev').onclick=()=>showPhoto(photoIndex-1);
 $('#pdp-zoom-next').onclick=()=>showPhoto(photoIndex+1);
 $('#pdp-image-button').onclick=()=>openZoom($('#pdp-image-button'));
 $('#pdp-enlarge').onclick=()=>openZoom($('#pdp-enlarge'));
 $('#pdp-zoom-close').onclick=closeZoom;
 zoom.addEventListener('close',()=>{setZoomScale(1);drag=null;zoomTrigger?.focus({preventScroll:true});});
 zoom.addEventListener('click',event=>{if(event.target===zoom)closeZoom();});
 thumbs.addEventListener('click',event=>{const b=event.target.closest('[data-pdp-photo]');if(b)showPhoto(Number(b.dataset.pdpPhoto));});
 const gallery=$('#pdp-gallery');
 function galleryKeys(event){
  if(!multi)return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();showPhoto(photoIndex+(event.key==='ArrowLeft'?-1:1));}
 }
 gallery.addEventListener('keydown',galleryKeys);
 zoom.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeZoom();}else galleryKeys(event);});
 // Swipes supplement (not replace) the labeled gallery controls.
 let touchStart=null;
 gallery.addEventListener('touchstart',event=>{if(event.touches.length===1&&event.target.closest('#pdp-image-button'))touchStart={x:event.touches[0].clientX,y:event.touches[0].clientY};else touchStart=null;},{passive:true});
 gallery.addEventListener('touchend',event=>{if(!multi||!touchStart)return;const t=event.changedTouches[0];const dx=t.clientX-touchStart.x,dy=t.clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){if(event.cancelable)event.preventDefault();showPhoto(photoIndex+(dx<0?1:-1));}},{passive:false});
 showPhoto(0);
 // Quantity and subtotal use the same 1–99 limit as the cart.
 const qty=$('#pdp-qty'),minus=$('#pdp-minus'),plus=$('#pdp-plus');
 const maxQty=99;
 function clampQty(value){const n=Number(value);return Number.isFinite(n)?Math.min(maxQty,Math.max(1,Math.floor(n))):1;}
 function updateQty(value){
  const n=clampQty(value),text=String(n);
  if(qty.value!==text)qty.value=text;
  $('#pdp-total').textContent=amount(unitPrice*n);
  minus.disabled=n<=1;plus.disabled=n>=maxQty;
 }
 minus.onclick=()=>updateQty(clampQty(qty.value)-1);
 plus.onclick=()=>updateQty(qty.value===''?1:clampQty(qty.value)+1);
 qty.addEventListener('input',()=>{
  if(qty.value===''){
   // Allow selecting/deleting the old value while entering a new number.
   $('#pdp-total').textContent='—';minus.disabled=true;plus.disabled=false;
  }else updateQty(qty.value);
 });
 qty.addEventListener('change',()=>updateQty(qty.value));
 qty.addEventListener('blur',()=>updateQty(qty.value));
 updateQty(1);
 const cartButton=$('.pdp-cart');
 cartButton.disabled=false;
 cartButton.setAttribute('aria-label','До кошика — '+name);
 cartButton.addEventListener('click',()=>{updateQty(qty.value);MityCart.add(id,clampQty(qty.value));});
 // All panels exist once; only the active one is visible, including on keyboard navigation.
 const panel=key=>$('#pdp-panel-'+key);
 if(mainSet){
  panel('description').innerHTML='<div class="pdp-editorial"><div><h2>Мить для близьких</h2><p class="pdp-lead">Увага не потребує приводу.</p><p>Асорті крафтових шоколадних цукерок — маленький подарунок для близької людини або приємна мить для себе. Три види шоколаду та різні начинки — у подарунковій коробці з атласним бантом.</p><p>Виготовляємо під замовлення за 1–2 дні до відправлення, без консервантів і замінників молочного жиру.</p><h3>Рекомендації до подачі</h3><p>Смакуйте з кавою або чаєм. Якщо цукерки зберігалися в холодильнику, дістаньте їх за 15–20 хвилин до подачі.</p></div><img src="images/product/03_lifestyle.webp" alt="Подарунковий набір «Мить» за чашкою кави" loading="lazy"></div>';
 }else{
  // There is no second, approved editorial photo for this SKU.
  panel('description').innerHTML='<div class="pdp-text"><h2>Опис товару</h2><p>'+escape(product.description)+'</p><p class="pdp-note">Додаткові відомості про товар потребують уточнення.</p></div>';
 }
 const knownSpecs=mainSet?setDetails:[['Назва',name],['Категорія',names[category]],...(product.quantity?[['Кількість',product.quantity+' шт.']]:[]),['Ціна',amount(unitPrice)]];
 const titleSpecs=category==='gifts'?'Характеристики набору':'Характеристики товару';
 panel('specs').innerHTML='<div class="pdp-specs"><h2>'+titleSpecs+'</h2><table><tbody>'+knownSpecs.map(([k,v])=>'<tr><th scope="row">'+escape(k)+'</th><td>'+escape(v)+'</td></tr>').join('')+'</tbody></table>'+(!mainSet?'<p class="pdp-note">Маса, точний склад, умови виготовлення та зберігання не підтверджені для цього товару.</p>':'')+'</div>';
 panel('composition').innerHTML=mainSet?'<div class="pdp-text"><h2>Склад та алергени</h2><p>Білий, молочний та темний шоколад, різні начинки. Без консервантів і замінників молочного жиру.</p><div class="pdp-allergens"><strong>Алергени</strong><p>Молоко, соєвий лецитин, горіхи.</p></div><p class="pdp-note">Точний склад начинок і харчова цінність потребують уточнення.</p><h3>Умови зберігання</h3><p>Зберігати за температури 18 ± 3 °C та відносної вологості повітря не більше 75%. Термін придатності — 30 днів.</p></div>':'<div class="pdp-text"><h2>Склад та алергени</h2><p>Точний склад, алергени та умови зберігання цього товару потребують уточнення. Дані великого асорті не переносяться на інші товари.</p></div>';
 panel('delivery').innerHTML='<div class="pdp-text"><h2>Доставка й оплата</h2><table class="pdp-delivery-table"><tbody><tr><th scope="row">Нова пошта</th><td>За тарифами перевізника</td></tr><tr><th scope="row">Укрпошта</th><td>За тарифами перевізника</td></tr><tr><th scope="row">ROZETKA</th><td>49 грн</td></tr></tbody></table><p class="pdp-lead">Безкоштовна доставка від 1200 грн.</p><p>Оплата карткою або післяплата. На навчальному сайті замовлення не надсилаються й оплата не здійснюється.</p></div>';
 if(mainSet){
  $('#pdp-tab-reviews').textContent='Відгуки (2)';
  panel('reviews').innerHTML='<h2>Відгуки</h2><p class="pdp-panel-note">Демонстраційні відгуки для навчального проєкту</p><div class="pdp-review-grid"><blockquote>Дуже гарне пакування — подарунок уже готовий. Сподобалося різноманіття цукерок.</blockquote><blockquote>Приємне доповнення до кави. Особливо сподобалося, що в наборі різні види шоколаду.</blockquote></div>';
 }else panel('reviews').innerHTML='<div class="pdp-text"><h2>Відгуки</h2><p>Для цього товару відгуків поки немає.</p></div>';
 const faq=mainSet?giftFAQ:[
  ...(product.quantity?[['Скільки цукерок у товарі?',product.quantity+' шт.']]:[]),
  ['Де дізнатися точний склад?','Дані про склад та алергени цього товару потребують уточнення.'],
  ['Як отримати й оплатити замовлення?','Нова пошта й Укрпошта — за тарифами перевізників; ROZETKA — 49 грн. Від 1200 грн — безкоштовна доставка. На навчальному сайті оплата не здійснюється.']
 ];
 panel('faq').innerHTML='<div id="pdp-faq" class="pdp-faq"><h2>Поширені запитання</h2>'+faq.map(([q,a],i)=>'<details name="pdp-faq-group"'+(i===0?' open':'')+'><summary>'+escape(q)+'<svg class="faq-chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></summary><div class="faq-answer"><p>'+escape(a)+'</p></div></details>').join('')+'</div>';
 const faqs=all('#pdp-faq details');
 for(const detail of faqs){
  detail.querySelector('summary').addEventListener('click',()=>{if(!detail.open)for(const other of faqs)if(other!==detail)other.open=false;});
  detail.addEventListener('toggle',()=>{if(detail.open)for(const other of faqs)if(other!==detail)other.open=false;});
 }
 const tabs=all('.pdp-tabs [role="tab"]');
 function activateTab(index,focus=false){
  tabs.forEach((tab,i)=>{const active=i===index;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;});
  if(focus)tabs[index].focus({preventScroll:true});
  if(focus&&tabs[index].getBoundingClientRect){
   const list=$('.pdp-tabs'),a=tabs[index].getBoundingClientRect(),b=list.getBoundingClientRect();
   if(a.left<b.left||a.right>b.right)list.scrollLeft+=a.left-b.left-12;
  }
 }
 tabs.forEach((tab,index)=>{
  tab.onclick=()=>activateTab(index);
  tab.addEventListener('keydown',event=>{
   let next=index;
   if(event.key==='ArrowRight')next=(index+1)%tabs.length;
   else if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=tabs.length-1;
   else return;
   event.preventDefault();activateTab(next,true);
  });
 });
 activateTab(0);
 // The approved item cards are reused here without fictitious review or stock data.
 function card(key,recommend=false){
  const p=registry[key];
  const url=productURL(key);
  return '<article id="pdp-card-'+key+'" data-price="'+escape(p.price)+'"><a class="photo" href="'+url+'"><img loading="lazy" src="'+escape(p.image)+'" alt="'+escape(p.name)+'"></a>'+(recommend?'<span class="pdp-recommend-label">Радимо до набору</span>':'')+'<button type="button" class="save" data-save="'+key+'" aria-label="До обраного — '+escape(p.name)+'" aria-pressed="false">'+svgIcon('heart')+'</button><div class="info"><h3><a href="'+url+'">'+escape(p.name)+'</a></h3><p>'+escape(p.description)+'</p><div class="buy"><strong>'+amount(Number(p.price))+'</strong><button type="button" class="btn" data-cart-add aria-label="До кошика — ' +escape(p.name)+'">'+svgIcon('cart')+' До кошика</button></div><div class="quick">Швидке замовлення: <span>'+pdpQuickHTML+'</span></div></div></article>';
 }
 if(category!=='extras'){
  $('#pdp-cross').hidden=false;
  $('#pdp-cross-grid').innerHTML=['extra4','extra1','extra2','extra3'].map(key=>card(key,category==='gifts'&&key==='extra3')).join('');
 }
 let related=mainSet?['box_02','box_07','box_03','box_04']:allIds.filter(key=>key!==id&&registry[key].category===category&&!variants.includes(key)).slice(0,4);
 if(!related.length)related=allIds.filter(key=>key!==id&&registry[key].category===category).slice(0,4);
 if(related.length){
  $('#pdp-related').hidden=false;
  $('#pdp-related-grid').innerHTML=related.map(key=>card(key)).join('');
 }
 paint();
 $('#pdp-content').hidden=false;
})();

// v10: pointer-controlled magnification in the original main photo only.
// Never changes gallery dimensions, photo URLs, clicks, keyboard navigation or touch gestures.
(() => {
 const button=document.getElementById('pdp-image-button');
 const image=document.getElementById('pdp-image');
 const content=document.getElementById('pdp-content');
 const dialog=document.getElementById('pdp-zoom');
 if(!document.body.classList.contains('product-page')||!button||!image||!content||content.hidden||!dialog)return;
 const SCALE=2.5;
 const hoverMedia=matchMedia('(any-hover: hover) and (any-pointer: fine)');
 const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
 let pointer=null,frame=0;
 function deactivate(forget=true){
  if(forget)pointer=null;
  if(frame){cancelAnimationFrame(frame);frame=0}
  button.classList.remove('pdp-hover-zoom');
 }
 // The original photo is object-fit:contain (some boxes are 5:4, others square).
 // Find the actual fitted photo and clamp the translated, scaled pixels so no
 // empty margins are exposed when that axis can fill the original viewport.
 function offset(point,extent,fitted,origin){
  const source=clamp(point,origin,origin+fitted);
  const desired=point-SCALE*source;
  const min=extent-SCALE*(origin+fitted);
  const max=-SCALE*origin;
  return min<=max?clamp(desired,min,max):(min+max)/2;
 }
 function render(){
  frame=0;
  if(!pointer||!hoverMedia.matches||dialog.open){deactivate();return}
  const rect=button.getBoundingClientRect();
  if(!rect.width||!rect.height||pointer.x<rect.left||pointer.x>rect.right||pointer.y<rect.top||pointer.y>rect.bottom){
   deactivate();return
  }
  const hit=document.elementFromPoint(pointer.x,pointer.y);
  if(!hit||!button.contains(hit)){deactivate();return}
  if(!image.complete||!image.naturalWidth||!image.naturalHeight){deactivate(false);return}
  const fit=Math.min(rect.width/image.naturalWidth,rect.height/image.naturalHeight);
  const width=image.naturalWidth*fit,height=image.naturalHeight*fit;
  const x=offset(pointer.x-rect.left,rect.width,width,(rect.width-width)/2);
  const y=offset(pointer.y-rect.top,rect.height,height,(rect.height-height)/2);
  button.style.setProperty('--pdp-hover-x',x.toFixed(3)+'px');
  button.style.setProperty('--pdp-hover-y',y.toFixed(3)+'px');
  button.classList.add('pdp-hover-zoom');
 }
 function schedule(){if(pointer&&!frame)frame=requestAnimationFrame(render)}
 function track(event){
  // Hybrid devices may have a mouse attached; touch and pen input still use
  // the existing gallery behavior, without touch-action or pointer capture changes.
  if(event.pointerType!=='mouse'||!hoverMedia.matches||dialog.open){deactivate();return}
  pointer={x:event.clientX,y:event.clientY};schedule();
 }
 button.addEventListener('pointerenter',track,{passive:true});
 button.addEventListener('pointermove',track,{passive:true});
 button.addEventListener('pointerleave',()=>deactivate(),{passive:true});
 button.addEventListener('pointercancel',()=>deactivate(),{passive:true});
 button.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse')deactivate()},{passive:true});
 // Leave the original click-to-open zoom dialog entirely in charge of clicks.
 button.addEventListener('click',()=>deactivate());
 image.addEventListener('load',()=>{deactivate(false);schedule()});
 image.addEventListener('error',()=>deactivate(false));
 // The gallery reuses this image element when a different photo is selected.
 // Follow src/srcset (including cached loads) without touching the gallery logic.
 const photoChanges=new MutationObserver(()=>{deactivate(false);schedule()});
 photoChanges.observe(image,{attributes:true,attributeFilter:['src','srcset','sizes']});
 const dialogChanges=new MutationObserver(()=>{if(dialog.open)deactivate()});
 dialogChanges.observe(dialog,{attributes:true,attributeFilter:['open']});
 const onMediaChange=()=>{if(!hoverMedia.matches)deactivate()};
 if(hoverMedia.addEventListener)hoverMedia.addEventListener('change',onMediaChange);
 else hoverMedia.addListener(onMediaChange);
 window.addEventListener('resize',schedule,{passive:true});
 window.addEventListener('scroll',schedule,{passive:true,capture:true});
 window.addEventListener('blur',()=>deactivate());
 window.addEventListener('pageshow',()=>deactivate());
 window.addEventListener('pagehide',()=>deactivate());
})();
