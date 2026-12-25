// Общая часть магазина. Страница даёт IT (товары), T (тексты), META, L (язык), H (рост), bag, t(), money(), best(), sizes(), lang().
const Shop=(()=>{
const ADMIN='https://t.me/Maminaradostuz_admin', CH='https://t.me/maminaradostuz1', LAT=41.282998, LON=69.263288;
const X={
bag:['Корзина','Savat'],add:['В корзину','Savatga'],inb:['В корзине','Savatda'],menu:['Меню','Menyu'],close:['Закрыть','Yopish'],cat:['Каталог','Katalog'],dl:['Доставка и оплата','Yetkazish va to‘lov'],dls:['Доставка','Yetkazish'],szt:['Размеры','O‘lchamlar'],con:['Контакты','Aloqa'],det:['Подробнее','Batafsil'],
how:['Доставка и оплата','Yetkazib berish va to‘lov'],
r1:['Как заказать','Qanday buyurtma beriladi'],r1d:['Выберите вещь и размер, укажите имя и телефон. Заказ откроется готовым сообщением в Telegram. Администратор подтвердит наличие и время.','Kiyim va o‘lchamni tanlang, ism va telefon raqamingizni yozing. Buyurtma Telegram’da tayyor xabar bo‘lib ochiladi. Administrator mavjudligi va vaqtini tasdiqlaydi.'],
r2:['По Ташкенту','Toshkent bo‘ylab'],r2d:['Отправляем через Yandex за 30 минут. Стоимость скажет администратор при подтверждении.','Yandex orqali 30 daqiqada jo‘natamiz. Narxini administrator tasdiqlashda aytadi.'],
r3:['В другие города','Boshqa shaharlarga'],r3d:['Доставляем во все области. Срок и стоимость скажет администратор.','Barcha viloyatlarga yetkazamiz. Muddati va narxini administrator aytadi.'],
r4:['Самовывоз','Olib ketish'],r4d:['Из магазина на Нукус, 27, каждый день с 10:00 до 21:00.','Nukus, 27-uydagi do‘kondan, har kuni 10:00 dan 21:00 gacha.'],
r5:['Оплата','To‘lov'],r5d:['Картой через Payme или Click.','Karta orqali: Payme yoki Click.'],
r6:['Обмен и возврат','Almashtirish va qaytarish'],r6d:['Здесь будут условия магазина.','Bu yerda do‘kon shartlari bo‘ladi.'],
sh:['Рост, см','Bo‘yi, sm'],sa:['Возраст, лет','Yoshi'],sn2:['Возраст примерный, смотрите на рост. Если ребёнок между размерами, берите больший.','Yosh taxminiy, bo‘yiga qarang. Bola ikki o‘lcham orasida bo‘lsa, kattasini oling.'],
c1:['Адрес','Manzil'],c1d:['Ташкент, Яккасарайский район, улица Нукус, 27','Toshkent, Yakkasaroy tumani, Nukus ko‘chasi, 27'],c2:['Каждый день с 10:00 до 21:00','Har kuni 10:00 dan 21:00 gacha'],c3:['Связаться','Bog‘lanish'],c4:['Написать в Telegram','Telegram’ga yozish'],c5:['Как доехать','Qanday borish'],route:['Построить маршрут','Yo‘l ko‘rsatish'],visit:['Мы на карте','Biz xaritada'],
foot:['Mamina Radost, детская и подростковая одежда от 0 до 16 лет','Mamina Radost, 0 dan 16 yoshgacha bolalar va o‘smirlar kiyimi'],
demo:['Это пример сайта. Товары, цены и размеры взяты из Telegram-канала магазина 25 декабря, наличие не проверялось. Фотографии обработаны.','Bu sayt namunasi. Mahsulot, narx va o‘lchamlar 25-dekabr kuni do‘konning Telegram kanalidan olingan, mavjudligi tekshirilmagan. Suratlar qayta ishlangan.'],
size1:['Размер','O‘lcham'],pick:['Выберите размер','O‘lchamni tanlang'],fits:['Для роста','Bo‘yi'],fits2:['подойдёт','uchun mos:'],ask:['Спросить о наличии','Mavjudligini so‘rash'],askm:['Здравствуйте! Есть ли в наличии:','Assalomu alaykum! Shu mahsulot bormi:'],orig:['Фото в канале магазина','Do‘kon kanalidagi surat'],src:['Живое фото','Haqiqiy surat'],
empty:['В корзине пока пусто','Savat hozircha bo‘sh'],toCat:['Перейти в каталог','Katalogga o‘tish'],check:['Оформить заказ','Buyurtma berish'],bk:['Назад','Orqaga'],form:['Оформление','Rasmiylashtirish'],
name:['Имя','Ism'],ph:['Телефон','Telefon'],way:['Как получить','Qanday olasiz'],w1:['Доставка по Ташкенту','Toshkent bo‘ylab yetkazish'],w1s:['Yandex, за 30 минут','Yandex, 30 daqiqada'],w2:['Доставка в другой город','Boshqa shaharga yetkazish'],w3:['Заберу в магазине','Do‘kondan olib ketaman'],w3s:['Нукус, 27, с 10:00 до 21:00','Nukus, 27, 10:00–21:00'],ad:['Адрес','Manzil'],pay:['Оплата','To‘lov'],note:['Комментарий','Izoh'],opt:['необязательно','ixtiyoriy'],
e1:['Напишите имя','Ismingizni yozing'],e2:['Нужен номер полностью','Raqamni to‘liq yozing'],e3:['Напишите адрес','Manzilni yozing'],
sendo:['Отправить заказ в Telegram','Buyurtmani Telegram’ga yuborish'],sno:['Откроется чат с администратором, сообщение уже будет написано.','Administrator bilan chat ochiladi, xabar tayyor bo‘ladi.'],
done:['Заказ собран','Buyurtma tayyor'],done2:['Нажмите «Отправить» в открывшемся чате Telegram. Администратор подтвердит наличие и время.','Ochilgan Telegram chatida «Yuborish» tugmasini bosing. Administrator mavjudligi va vaqtini tasdiqlaydi.'],again:['Открыть Telegram ещё раз','Telegram’ni yana ochish'],copy:['Скопировать заказ','Buyurtmani nusxalash'],copied:['Скопировано','Nusxalandi'],clear:['Очистить корзину и продолжить','Savatni tozalash va davom etish'],
hi:['Здравствуйте! Хочу заказать:','Assalomu alaykum! Buyurtma bermoqchiman:']};
const q=(s,r=document)=>r.querySelector(s), it=id=>IT.find(i=>i.id==id), img=i=>META[i.id]?`img/h${i.id}.webp`:`img/p${i.id}.webp`, esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const total=()=>bag.reduce((a,b)=>a+it(b.id).p,0);
let step='list', cur=null, sel=0; const f={name:'',ph:'+998 ',way:'w1',ad:'',pay:'Payme',note:''};
const GR=[[86,'1,5'],[92,'2'],[98,'3'],[104,'4'],[110,'5'],[116,'6'],[122,'7'],[128,'8'],[134,'9'],[140,'10'],[146,'11'],[152,'12']];

function init(){ Object.assign(T,X); try{const s=JSON.parse(localStorage.mrbag||'[]');s.forEach(b=>it(b.id)&&bag.push(b))}catch{}
  document.body.insertAdjacentHTML('beforeend',`<dialog class="x" id="x-prod" aria-label="Товар"></dialog><dialog class="x side" id="x-cart" aria-label="Корзина"></dialog><dialog class="x side" id="x-menu" aria-label="Меню"></dialog>`);
  document.querySelectorAll('dialog.x').forEach(d=>d.addEventListener('click',e=>{if(e.target==d)d.close()}));
  document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const [k,v]=b.dataset.x.split(':');(A[k]||(()=>{}))(v,b,e)}) }
const A={cart:()=>cart(),menu:()=>menu(),close:(v,b)=>b.closest('dialog').close(),go:v=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());q('#'+v)?.scrollIntoView({behavior:'smooth'})},
  lang:v=>{lang(+v)},prod:v=>product(v),size:v=>{sel=+v;paintProd()},put:()=>{if(!sel){q('#x-prod .x-need').hidden=false;return}add(cur.id,sel);q('#x-prod').close();cart()},
  del:v=>{bag.splice(+v,1);sync()},form:()=>{step='form';paintCart();q('#x-cart').scrollTop=0},list:()=>{step='list';paintCart()},send:()=>send(),
  copy:(v,b)=>{navigator.clipboard?.writeText(text()).then(()=>b.textContent=t('copied'))},clear:()=>{bag.length=0;step='list';sync();q('#x-cart').close()}};

function add(id,s){ const i=it(id); if(!s){product(id);return false} if(!bag.some(b=>b.id==id&&b.s==s))bag.push({id,s}); sync(); return true }
function refresh(){ try{localStorage.mrbag=JSON.stringify(bag)}catch{} document.querySelectorAll('[data-x=cart]').forEach(b=>b.textContent=t('bag')+(bag.length?' '+bag.length:'')); if(q('#x-cart').open)paintCart() }

/* ---- карточка ---- */
function product(id){ cur=it(id); sel=best(cur)||(cur.s.length==1?cur.s[0]:0); paintProd(); const d=q('#x-prod'); if(!d.open)d.showModal(); d.scrollTop=0 }
function paintProd(){ const i=cur,b=best(i),m=encodeURIComponent(`${t('askm')} ${i.n[L]}${sel?', '+sel+' '+t('cm'):''}\n${CH}/${i.id}`);
  q('#x-prod').innerHTML=`<button class="x-x" data-x="close" aria-label="${t('close')}">×</button><div class="x-prod"><div class="ph"><img src="${img(i)}" class="${META[i.id]?'':'full'}" alt="${i.n[L]}"></div><div class="tx"><h2>${i.n[L]}</h2><div class="pr">${money(i.p)}${i.o?`<s>${money(i.o)}</s>`:''}</div>
  <div>${t('size1')}${i.l?`, ${i.l[L]}`:''}</div><div class="x-sz">${i.s.map(s=>`<button data-x="size:${s}" aria-pressed="${s==sel}">${s} ${t('cm')}</button>`).join('')}</div><p class="x-small" style="margin:0">${b?`${t('fits')} ${H} ${t('cm')} ${t('fits2')} ${b} ${t('cm')}`:''}</p><p class="x-need" style="color:#a3203f" hidden>${t('pick')}</p>
  <div class="bt"><button class="x-go" data-x="put">${t('add')}</button><a class="x-go alt" href="${ADMIN}?text=${m}" target="_blank" rel="noopener">${t('ask')}</a></div>
  <dl class="x-rows"><div><dt>${t('dls')}</dt><dd>${t('r2d')}</dd></div><div><dt>${t('pay')}</dt><dd>${t('r5d')}</dd></div><div><dt>${t('src')}</dt><dd><a href="${CH}/${i.id}" target="_blank" rel="noopener">${t('orig')}</a></dd></div></dl></div></div>` }

/* ---- корзина и оформление ---- */
function cart(){ if(step=='done'||!bag.length)step='list'; paintCart(); const d=q('#x-cart'); if(!d.open)d.showModal() }
const bar=(h,b)=>`<div class="x-bar">${b?`<button class="x-ln" data-x="${b}">${t('bk')}</button>`:`<h2>${h}</h2>`}<button class="x-ln" data-x="close">${t('close')}</button></div>`;
function paintCart(){ const d=q('#x-cart'); let h;
  if(step=='list') h=bag.length?`${bar(t('bag'))}<div class="x-body"><ul class="x-list">${bag.map((b,k)=>{const i=it(b.id);return`<li><img src="img/p${i.id}.webp" alt=""><div><b>${i.n[L]}</b><div class="pr">${money(i.p)}</div><div class="o"><label>${t('size1')} <select data-k="${k}" aria-label="${t('size1')}">${i.s.map(s=>`<option value="${s}"${s==b.s?' selected':''}>${s} ${t('cm')}</option>`).join('')}</select></label><button class="x-ln" data-x="del:${k}">${t('del')}</button></div></div></li>`}).join('')}</ul></div><div class="x-foot"><div class="x-sum"><span>${t('sum')}</span><span>${money(total())}</span></div><button class="x-go" data-x="form">${t('check')}</button></div>`
    :`${bar(t('bag'))}<div class="x-body"><p style="margin-bottom:20px">${t('empty')}</p><button class="x-go" data-x="go:all">${t('toCat')}</button></div>`;
  if(step=='form'){ const rd=(n,v,l,s)=>`<label class="rd"><input type="radio" name="${n}" value="${v}"${f[n]==v?' checked':''}><div>${l}${s?`<span>${s}</span>`:''}</div></label>`;
    h=`${bar('', 'list')}<form class="x-in" style="min-height:0;flex:1" novalidate><div class="x-body"><h2 style="font:var(--x-sub);margin-bottom:24px">${t('form')}</h2><div class="x-f">
    <div><label class="i" for="x1">${t('name')}</label><input id="x1" type="text" name="name" autocomplete="name" value="${esc(f.name)}"><div class="er">${t('e1')}</div></div>
    <div><label class="i" for="x2">${t('ph')}</label><input id="x2" type="tel" name="ph" autocomplete="tel" inputmode="tel" value="${esc(f.ph)}"><div class="er">${t('e2')}</div></div>
    <fieldset><legend>${t('way')}</legend>${rd('way','w1',t('w1'),t('w1s'))}${rd('way','w2',t('w2'))}${rd('way','w3',t('w3'),t('w3s'))}</fieldset>
    <div id="xad"${f.way=='w3'?' hidden':''}><label class="i" for="x3">${t('ad')}</label><input id="x3" type="text" name="ad" autocomplete="street-address" value="${esc(f.ad)}"><div class="er">${t('e3')}</div></div>
    <fieldset><legend>${t('pay')}</legend>${rd('pay','Payme','Payme')}${rd('pay','Click','Click')}</fieldset>
    <div><label class="i" for="x4">${t('note')} <span style="font-weight:400;color:var(--x-soft)">${t('opt')}</span></label><textarea id="x4" name="note" rows="2">${esc(f.note)}</textarea></div></div></div>
    <div class="x-foot"><div class="x-sum"><span>${t('sum')}</span><span>${money(total())}</span></div><button class="x-go">${t('sendo')}</button><small>${t('sno')}</small></div></form>` }
  if(step=='done') h=`${bar(t('done'))}<div class="x-body"><p>${t('done2')}</p><pre class="x-pre">${esc(text())}</pre><div style="display:grid;gap:10px"><a class="x-go" href="${link()}" target="_blank" rel="noopener">${t('again')}</a><button class="x-go alt" data-x="copy">${t('copy')}</button><a class="x-go alt" href="tel:+998998389300">+998 99 838 93 00</a><button class="x-ln" data-x="clear">${t('clear')}</button></div></div>`;
  d.innerHTML=`<div class="x-in">${h}</div>`;
  d.querySelectorAll('select[data-k]').forEach(s=>s.onchange=()=>{bag[+s.dataset.k].s=+s.value;sync()});
  const F=q('form',d); if(F){ F.oninput=e=>{f[e.target.name]=e.target.value;e.target.closest('.bad')?.classList.remove('bad');if(e.target.name=='way')q('#xad').hidden=f.way=='w3'}; F.onsubmit=e=>{e.preventDefault();send()} } }
function send(){ const d=q('#x-cart'),bad=[]; if(f.name.trim().length<2)bad.push('#x1'); if(f.ph.replace(/\D/g,'').length<12)bad.push('#x2'); if(f.way!='w3'&&f.ad.trim().length<4)bad.push('#x3');
  ['#x1','#x2','#x3'].forEach(s=>q(s,d).parentNode.classList.toggle('bad',bad.includes(s))); if(bad.length){q(bad[0],d).focus();return}
  window.open(link(),'_blank','noopener'); step='done'; paintCart(); d.scrollTop=0 }
const text=()=>[t('hi'),...bag.map((b,k)=>{const i=it(b.id);return`${k+1}. ${i.n[L]}, ${b.s} ${t('cm')}, ${money(i.p)}\n${CH}/${i.id}`}),`${t('sum')}: ${money(total())}`,'',`${t('name')}: ${f.name.trim()}`,`${t('ph')}: ${f.ph.trim()}`,`${t(f.way)}${f.way=='w3'?'':': '+f.ad.trim()}`,`${t('pay')}: ${f.pay}`,...(f.note.trim()?[`${t('note')}: ${f.note.trim()}`]:[])].join('\n');
const link=()=>ADMIN+'?text='+encodeURIComponent(text());

/* ---- меню и разделы ---- */
function menu(){ paintMenu(); q('#x-menu').showModal() }
function paintMenu(){ q('#x-menu').innerHTML=`<div class="x-in">${bar(t('menu'))}<div class="x-body x-menu">${[['all','cat'],['x-how','dl'],['x-size','szt'],['x-con','con']].map(([a,k])=>`<button class="m" data-x="go:${a}">${t(k)}</button>`).join('')}<div class="lang"><button data-x="lang:0" aria-pressed="${!L}">RU</button><button data-x="lang:1" aria-pressed="${!!L}">UZ</button></div><p>${t('c1d')}</p><p>${t('c2')}</p><a class="x-ln" href="tel:+998998389300">+998 99 838 93 00</a><a class="x-ln" href="${ADMIN}" target="_blank" rel="noopener">${t('c4')}</a></div></div>` }
function paint(){ if(q('#x-menu').open)paintMenu(); if(q('#x-prod').open)paintProd();
  const old=q('#shopx iframe'), row=(a,b)=>`<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`;
  q('#shopx').innerHTML=`<section id="x-how"><h2>${t('how')}</h2><dl class="x-rows">${row('r1','r1d')}${row('r2','r2d')}${row('r3','r3d')}${row('r4','r4d')}${row('r5','r5d')}${row('r6','r6d')}</dl></section>
  <section id="x-size" style="padding-top:0"><h2>${t('szt')}</h2><div class="x-tab" tabindex="0"><table><tr><th scope="row">${t('sh')}</th>${GR.map(g=>`<td>${g[0]}</td>`).join('')}</tr><tr><th scope="row">${t('sa')}</th>${GR.map(g=>`<td>${g[1]}</td>`).join('')}</tr></table></div><p class="x-note">${t('sn2')}</p></section>
  <section id="x-con" style="padding-top:0"><h2>${t('con')}</h2><div class="x-place"><img src="img/magazin.webp" width="816" height="760" loading="lazy" alt="${t('c1d')}"><div class="mp"></div><div class="x-con"><div><h3>${t('c1')}</h3><p>${t('c1d')}</p><p>${t('c2')}</p></div><div class="t"><h3>${t('c3')}</h3><a class="x-ln" href="tel:+998998389300">+998 99 838 93 00</a><a class="x-ln" href="tel:+998996049333">+998 99 604 93 33</a><a class="x-ln" href="${ADMIN}" target="_blank" rel="noopener">${t('c4')}</a><a class="x-ln" href="https://www.instagram.com/maminaradost.uz/" target="_blank" rel="noopener">Instagram</a></div><div class="t"><h3>${t('c5')}</h3><a class="x-ln" href="https://yandex.uz/maps/?rtext=~${LAT},${LON}&rtt=auto" target="_blank" rel="noopener">${t('route')}, Yandex</a><a class="x-ln" href="https://maps.google.com/maps?q=${LAT},${LON}" target="_blank" rel="noopener">${t('route')}, Google</a></div></div></div></section>
  <footer><div><p>${t('foot')}</p><p>${t('demo')}</p></div></footer>`;
  const m=old||Object.assign(document.createElement('iframe'),{title:'Mamina Radost, Нукус 27',loading:'lazy',src:`https://yandex.uz/map-widget/v1/?ll=${LON}%2C${LAT}&z=16&pt=${LON},${LAT},pm2vvm`}); q('#shopx .mp').replaceWith(m); refresh() }

/* ---- загрузка: пока рисуется логотип, вещи уже готовятся ---- */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const pre=(src)=>new Promise(r=>{const m=new Image();m.onload=()=>(m.decode?m.decode().catch(()=>{}):Promise.resolve()).then(()=>r(m));m.onerror=()=>r(null);m.src=src});
async function pool(list,n,fn){const a=list.slice();await Promise.all(Array.from({length:n},async()=>{while(a.length)await fn(a.shift())}))}
const ready=(work,min=2900,max=9000)=>Promise.race([Promise.all([work,wait(min)]),wait(max)]);
const later=l=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(()=>pool(l,3,pre));
return{init,add,refresh,paint,product,cart,pre,pool,ready,later}})();
