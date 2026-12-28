'use strict';
const $=s=>document.querySelector(s);
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const safe=escapeHTML;
const icons={
 home:'<path d="M2 11 12 3l10 8M4.5 9v12h5v-7h5v7h5V9"/>',
 catalog:'<path d="m3.3 10 2.2-5h13l2.2 5M3 10h18l1 3v5H2v-5l1-3ZM4 18v2.5M20 18v2.5M5 14h3m8 0h3"/>',
 favorites:'<path d="M20.85 5.3a5.35 5.35 0 0 0-7.6.1L12 6.7l-1.25-1.3a5.35 5.35 0 0 0-7.6-.1c-2.22 2.24-2.04 5.7.12 8L12 21.5l8.73-8.2c2.16-2.3 2.34-5.76.12-8Z"/>',
 mine:'<circle cx="12" cy="7.5" r="4.6"/><path d="M3 21v-1a9.5 6 0 0 1 18 0v1Z"/>',
 compare:'<path d="M4 20v-9h3v9H4Zm6.5 0V3h3v17h-3Zm6.5 0V7h3v13h-3Z"/>',
 plus:'<path d="M3.5 12h17M12 3.5v17"/>',
 down:'<path d="m5 9 7 7 7-7"/>',
 filter:'<path d="M2 5h10m4 0h6M2 12h3m4 0h13M2 19h12m4 0h4"/><circle cx="14" cy="5" r="2"/><circle cx="7" cy="12" r="2"/><circle cx="16" cy="19" r="2"/>',
 search:'<circle cx="10.6" cy="10.6" r="8"/><path d="m16.5 16.5 5.3 5.3"/>',
 pin:'<path d="M12 22S4.5 15.1 4.5 9.5a7.5 7.5 0 0 1 15 0C19.5 15.1 12 22 12 22Z"/><circle cx="12" cy="9.5" r="2.6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 reset:'<path d="M3 5v6h6M3.5 11A8.5 8.5 0 1 1 6 18"/>'
};
function icon(k){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`}
const text={
 home:['Главная','Home'],catalog:['Каталог','Catalog'],favorites:['Избранное','Favorites'],compare:['Сравнение','Compare'],mine:['Мои авто','My cars'],
 sell:['Продать авто','Sell a car'],slogan:['Найди машину под свой характер','Find the car that fits your style'],
 footer:['Демоверсия · Объявления и фото хранятся в этом браузере','Demo · Your listings and photos stay in this browser'],
 top:['Наверх','Back to top'],all:['Все','All'],used:['С пробегом','Used'],new:['Новые','New'],condition:['Состояние','Condition'],
 advanced:['Расширенный поиск','More filters'],collapse:['Скрыть фильтры','Fewer filters'],reset:['Сбросить','Reset'],show:['Показать автомобили','Show cars'],found:['Показать','Show'],showEmpty:['Нет совпадений','No matches'],
 brand:['Марка','Make'],model:['Модель','Model'],minPrice:['Цена от, ₽','Min price, ₽'],maxPrice:['Цена до, ₽','Max price, ₽'],minYear:['Год от','Year from'],maxYear:['Год до','Year to'],
 city:['Город','City'],gear:['Коробка','Transmission'],fuel:['Топливо','Fuel'],drive:['Привод','Drivetrain'],body:['Кузов','Body type'],maxMileage:['Пробег до, км','Max mileage, km'],
 manual:['МКПП','Manual'],auto:['АКПП','Auto'],robot:['Робот','AMT'],cvt:['Вариатор','CVT'],petrol:['Бензин','Petrol'],diesel:['Дизель','Diesel'],electric:['Электро','Electric'],hybrid:['Гибрид','Hybrid'],gas:['Газ','LPG'],
 front:['Передний','FWD'],rear:['Задний','RWD'],awd:['Полный','AWD'],sedan:['Седан','Sedan'],suv:['Внедорожник','SUV'],coupe:['Купе','Coupe'],hatch:['Хэтчбек','Hatchback'],wagon:['Универсал','Wagon'],minivan:['Минивэн','Minivan'],pickup:['Пикап','Pickup'],convertible:['Кабриолет','Convertible'],liftback:['Лифтбек','Liftback'],
 moscow:['Москва','Moscow'],spb:['Санкт-Петербург','Saint Petersburg'],kazan:['Казань','Kazan'],ekb:['Екатеринбург','Yekaterinburg'],nvs:['Новосибирск','Novosibirsk'],other:['Другой город','Other city'],
 popular:['Популярные марки','Popular makes'],title:['Автомобили в продаже','Cars for sale'],sort:['Сортировка','Sort by'],recent:['Сначала новые','Latest listings'],cheap:['Сначала дешевле','Lowest price'],expensive:['Сначала дороже','Highest price'],newest:['Новее по году','Newest model year'],least:['Меньше пробег','Lowest mileage'],
 km:['км','km'],hp:['л.с.','hp'],l:['л','L'],price:['Цена, ₽','Price, ₽'],year:['Год выпуска','Year'],power:['Мощность, л.с.','Power, hp'],mileage:['Пробег, км','Mileage, km'],volume:['Объём, л','Engine size, L'],
 demo:['Демонстрационное объявление. Цена и характеристики условные, изображения созданы для макета.','Sample listing. Price and specifications are illustrative. Images were generated for this demo.'],
 demoContact:['У этого примера нет продавца.','This sample listing has no seller.'],contact:['Контакт продавца','Seller contact'],reveal:['Показать контакт','Show contact'],hideContact:['Скрыть контакт','Hide contact'],
 noContact:['Контакт не указан.','No contact provided.'],details:['Характеристики','Specifications'],description:['Описание','Description'],close:['Закрыть','Close'],edit:['Редактировать','Edit'],delete:['Удалить','Delete'],cancel:['Отмена','Cancel'],save:['Сохранить','Save changes'],sellTitle:['Добавить объявление','Add a listing'],
 local:['Здесь видны ваши объявления на этом устройстве. Они не публикуются в интернете.','These listings are only visible on this device. They are not posted online.'],
 localNote:['Это локальная версия. Объявление, контакты и фотографии сохранятся только в этом браузере.','This is a local demo. Listing details, contact information and images stay in this browser.'],
 photos:['Фотографии','Photos'],choose:['Выбрать фото','Choose photos'],picNote:['До 5 фото в формате JPG, PNG или WebP. Первое станет обложкой.','Up to 5 JPG, PNG or WebP photos. The first is the cover.'],
 noPic:['Нет фотографии','No photo'],badPic:['Выберите до 5 фотографий JPG, PNG или WebP до 15 МБ каждая.','Choose up to 5 JPG, PNG or WebP photos, up to 15 MB each.'],processing:['Подготовка фото…','Preparing images…'],delPic:['Убрать фото','Remove photo'],optional:['необязательно','optional'],
 confirm:['Удалить объявление?','Delete listing?'],deleted:['Объявление удалено','Listing deleted'],saved:['Объявление сохранено','Listing saved'],undo:['Восстановить его не получится.','This cannot be undone.'],needFields:['Проверьте марку, модель и город.','Check make, model and city.'],
 favAdd:['Добавить в избранное','Add to favorites'],favRemove:['Убрать из избранного','Remove from favorites'],inFav:['Добавлено в избранное','Added to favorites'],outFav:['Убрано из избранного','Removed from favorites'],
 toCompare:['Сравнить','Compare'],compared:['В сравнении','Comparing'],outCompare:['Убрано из сравнения','Removed from comparison'],maxCompare:['Можно сравнить до четырёх автомобилей. Уберите один из списка.','You can compare four cars at once. Remove one first.'],
 removeCompare:['Убрать из сравнения','Remove from comparison'],differences:['Только отличия','Differences only'],clearCompare:['Очистить список','Clear list'],oneCompare:['Добавьте ещё один автомобиль из каталога, чтобы сравнить характеристики.','Choose another car in the catalog to compare its specifications.'],
 empty:['Ничего не найдено','No matches'],emptyHint:['Измените параметры поиска или сбросьте фильтры.','Adjust your search or reset the filters.'],emptyFav:['Здесь пока нет автомобилей','No favorites yet'],favHint:['Нажмите на сердце на карточке, чтобы сохранить автомобиль.','Tap the heart on a listing to save it.'],emptyMine:['У вас пока нет объявлений','You have no listings yet'],mineHint:['Добавьте свой автомобиль и посмотрите, как он выглядит в каталоге.','Add your car to see how it looks in the catalog.'],
 emptyCompare:['Выберите автомобили для сравнения','Choose cars to compare'],compareHint:['Нажмите «Сравнить» на карточках двух, трёх или четырёх автомобилей.','Use Compare on two, three or four listings.'],back:['В каталог','Browse cars'],
 invalidPrice:['Минимальная цена выше максимальной. Проверьте диапазон.','The minimum price exceeds the maximum. Check the range.'],invalidYear:['Начальный год позже конечного. Проверьте диапазон.','The starting year exceeds the ending year. Check the range.'],
 storage:['Браузер не смог сохранить данные. Изменения останутся до закрытия страницы.','Storage is unavailable or full. Changes will last until you leave this page.'],
 noSave:['Не удалось сохранить. Освободите место в браузере или уменьшите число фото.','Unable to save. Free some browser storage or remove photos.'],
 change:['Изменить объявление','Edit listing'],newOne:['Новый','New'],photo:['Фото','Photo'],yourCity:['Название города','City name'],inBrowser:['Ваше объявление','Your listing']
};
const storageKey='apex-auto-v04:';
function read(k,d){try{return JSON.parse(localStorage.getItem(storageKey+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem(storageKey+k,JSON.stringify(v));return true}catch{return false}}
let en=read('en',false)===true;
const t=k=>Object.hasOwn(text,k)?text[k][+en]:k;
const number=n=>new Intl.NumberFormat(en?'en-GB':'ru-RU').format(n);
const money=n=>number(n)+' ₽';
const yearNow=new Date().getFullYear();
const years=Array.from({length:yearNow-1899},(_,i)=>String(yearNow-i));
const locations=['moscow','spb','kazan','ekb','nvs'];
const choices={type:['used','new'],gear:['auto','manual','robot','cvt'],fuel:['petrol','diesel','electric','hybrid','gas'],drive:['front','rear','awd'],body:['sedan','suv','coupe','hatch','wagon','minivan','pickup','convertible','liftback']};
const orderList=['recent','cheap','expensive','newest','least'];
const sorts={cheap:(a,b)=>a.price-b.price,expensive:(a,b)=>b.price-a.price,newest:(a,b)=>b.year-a.year,least:(a,b)=>a.mileage-b.mileage};
const primaryKeys=['brand','model','minPrice','maxPrice','minYear','maxYear'];
const secondaryKeys=['body','fuel','drive','maxMileage'];
const comparisonKeys=['price','year','mileage','type','power','volume','gear','fuel','drive','body','city'];
const cityName=c=>locations.includes(c)?t(c):c;
Object.assign(text,{
 login:['Войти','Sign in'],register:['Регистрация','Register'],mine:['Кабинет','Account'],listings:['Мои объявления','My listings'],
 seller:['Продавец','Seller'],profile:['Настройки профиля','Profile settings'],name:['Имя продавца','Seller name'],
 email:['Электронная почта','Email'],pass:['Пароль','Password'],newPassword:['Новый пароль','New password'],oldPassword:['Текущий пароль','Current password'],
 logout:['Выйти','Sign out'],signup:['Создать аккаунт','Create account'],have:['Уже есть аккаунт? Войти','Already registered? Sign in'],
 authHint:['Пароль от 8 до 128 символов. Используйте отдельный пароль для тестов.','Use a separate test password of 8 to 128 characters.'],
 pwdHint:['Чтобы изменить пароль, заполните оба поля. Остальные сеансы завершатся.','Fill in both password fields to change it. Other sessions will end.'],
 bad_credentials:['Неверная почта или пароль.','Incorrect email or password.'],email_exists:['Эта почта уже зарегистрирована.','Email is already registered.'],
 invalid_fields:['Проверьте заполненные поля.','Check your entries.'],invalid_password:['Проверьте длину пароля.','Check the password length.'],
 invalid_email:['Проверьте адрес почты.','Check your email address.'],try_later:['Слишком много попыток. Повторите позже.','Too many attempts. Try later.'],
 login_required:['Сеанс истёк. Войдите снова.','Session expired. Please sign in again.'],error:['Не удалось выполнить запрос. Проверьте подключение к серверу.','Request failed. Check your server connection.'],
 not_found:['Объявление не найдено','Listing not found'],forbidden:['Нет доступа к объявлению.','Listing access denied.'],
 too_large:['Слишком большой объём фото.','Images exceed the size limit.'],
 localNote:['Имя продавца, фотографии и указанный контакт увидят все посетители этого сервера.','Visitors to this server can see your name, photos and the contact you provide.'],
 footer:['Локальная версия 0.4 · Демоавтомобили вымышлены','Local version 0.4 · Sample listings are fictional'],
 local:['Ваши автомобили в каталоге','Your cars in the catalog'],updated:['Профиль обновлён','Profile updated'],
 saveListing:['Опубликовать','Publish'],zoom:['Открыть фото','Enlarge photo'],gallery:['Галерея','Gallery'],
 switchPhoto:['Другое фото','Change photo'],setCover:['Сделать обложкой','Set cover'],failed:['Обновить страницу','Reload page']
});
let user=null,inventory=[],vehicleId=null,photoIndex=0;
const allCars=()=>inventory, car=id=>inventory.find(c=>c.id===id);
const favorites=new Set(),compared=new Set();
const scope=k=>k+'-'+(user?.id||'guest');
const msg=e=>Object.hasOwn(text,e.message)?t(e.message):t('error');
async function api(url,method='GET',data){
 const res=await fetch('/api'+url,{method,headers:data?{'Content-Type':'application/json'}:{},credentials:'same-origin',body:data?JSON.stringify(data):undefined});
 const out=await res.json();
 if(!res.ok){
  if(out.error==='login_required'){user=null;favorites.clear();compared.clear();inventory.forEach(c=>c.mine=false);renderNav()}
  throw Error(out.error||'error');
 }
 return out;
}
async function sync(){
 const [who,market]=await Promise.all([api('/me'),api('/cars')]);
 user=who.user;inventory=market.cars;
 const saved=user?(await api('/favorites')).ids:read(scope('favorites'),[]);
 favorites.clear();compared.clear();
 for(const id of saved)if(car(id))favorites.add(id);
 for(const id of read(scope('compare'),[]))if(car(id))compared.add(id);
 diffs=false;
}
function accountView(){
 const profile=$('#profile');
 profile.hidden=mode!=='mine'||!user;
 profile.innerHTML=profile.hidden?'':`<div class="row"><div><h2>${safe(user.name)}</h2><p class="muted">${safe(user.email)}</p></div><div class="actions"><button class="soft" id="settings">${t('profile')}</button><button id="logout" class="outline">${t('logout')}</button></div></div><div class="actions"><button class="red" data-sell>${icon('plus')}${t('sellTitle')}</button><button class="soft" data-go="favorites">${icon('favorites')}${t('favorites')} · ${favorites.size}</button></div>`;
}
function auth(kind='login',after='mine'){
 const profile=kind==='profile',register=kind==='register';
 const f=(k,n,type,auto,required=true)=>`<label>${t(k)}<input name="${n}" type="${type}" autocomplete="${auto}" ${required?'required':''} ${type==='password'?'minlength="8" maxlength="128"':type==='text'?'maxlength="60"':'maxlength="254"'} value="${profile&&n==='name'?safe(user.name):''}"></label>`;
 modal(t(kind),`<form id="access">
 ${profile||register?f('name','name','text','name'):''}
 ${profile?f('oldPassword','currentPassword','password','current-password',false)+f('newPassword','newPassword','password','new-password',false):f('email','email','email','username')+f('pass','password','password',register?'new-password':'current-password')}
 <p class="note">${t(profile?'pwdHint':'authHint')}</p><p class="error" role="alert"></p>
 <button type="submit" class="red">${t(profile?'save':register?'signup':'login')}</button>
 ${profile?'':`<button type="button" class="textButton" id="switchAuth">${t(register?'have':'signup')}</button>`}
 </form>`);
 if(!profile)$('#switchAuth').onclick=()=>auth(register?'login':'register',after);
 const form=$('#access');
 form.onsubmit=async e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form)),btn=form.querySelector('button[type=submit]');
  btn.disabled=true;
  try{
   if(profile&&!!data.newPassword!==!!data.currentPassword)throw Error('pwdHint');
   await api(profile?'/me':'/auth/'+kind,profile?'PATCH':'POST',data);
   await sync();dialog.close();go('mine');
   if(after==='sell')editListing();
   if(profile)toast(t('updated'));
  }catch(e){form.querySelector('.error').textContent=msg(e)}
  finally{btn.disabled=false}
 };
}
async function signOut(){
 try{
  await api('/auth/logout','POST');user=null;favorites.clear();compared.clear();
  inventory.forEach(c=>c.mine=false);go('home');await sync();render();
 }catch(e){toast(msg(e))}
}
function openCar(c){
 if(!c)return toast(t('not_found'));
 history.replaceState({mode,y:window.scrollY},'',location.href);
 history.pushState({from:mode},'','/cars/'+c.id);
 vehicleId=c.id;photoIndex=0;render();window.scrollTo(0,0);
}
function route(){
 vehicleId=location.pathname.split('/cars/')[1]||null;photoIndex=0;
 mode=vehicleId?'catalog':history.state?.mode||'home';
 if(mode==='mine'&&!user)mode='home';
 render();
 if(!vehicleId)window.scrollTo(0,history.state?.y||0);
}
function vehicleView(){
 const show=!!vehicleId;
 $('#vehicle').hidden=!show;$('#results').hidden=show;
 if(!show){$('#vehicle').innerHTML='';return}
 $('#hero').hidden=true;$('#searchBox').hidden=true;
 const c=car(vehicleId);
 if(!c){$('#vehicle').innerHTML=`<h2>${t('not_found')}</h2><button data-go="catalog" class="soft">${t('back')}</button>`;return}
 detail(c);
}
function galleryItems(c){
 if(c.demo)return [`<div class="pic" style="${photoStyle(c.idx)}"></div>`,...(c.idx===0?['<div class="pic heroShot"></div>']:[])];
 return c.photos.map(url=>`<img src="${pictureSrc(url)}" alt="${safe(titleFor(c))}">`);
}
function gallery(c,big=false){
 const shots=galleryItems(c);
 if(!shots.length)return visual(c);
 const n=photoIndex%shots.length;
 return `<div class="slideshow ${big?'big':''}"><button type="button" class="stage" data-zoom="${big?'close':'open'}" aria-label="${t(big?'close':'zoom')}">${shots[n]}</button>
 ${!big&&c.demo&&c.idx<3&&n===0?favButton(c):''}
 ${shots.length>1?`<span class="pager">${n+1} / ${shots.length}</span><div class="carousel">${shots.map((shot,i)=>`<button data-photo="${i}" aria-label="${t('photo')} ${i+1}" aria-pressed="${i===n}">${shot}</button>`).join('')}</div>`:''}</div>`;
}
function zoom(c){
 dialog.classList.add('wide');modal(titleFor(c),gallery(c,true));
}
function changePhoto(i){
 photoIndex=i;const c=car(vehicleId);
 if(dialog.open)dialog.querySelector('.modalContent').innerHTML=gallery(c,true);
 else $('#gallery').innerHTML=gallery(c);
}
document.addEventListener('keydown',e=>{
 if(!vehicleId||!['ArrowRight','ArrowLeft'].includes(e.key)||dialog.open&&!dialog.classList.contains('wide'))return;
 const c=car(vehicleId);if(!c)return;
 const n=galleryItems(c).length;
 if(n>1){e.preventDefault();changePhoto((photoIndex+n+(e.key==='ArrowRight'?1:-1))%n)}
});
window.addEventListener('popstate',()=>{if(dialog.open)dialog.close();route()});

let mode='home',state={},sort='recent',advanced=false,diffs=false;
const uniq=a=>[...new Set(a)].sort((a,b)=>a.localeCompare(b,en?'en':'ru'));
let flashId;
function toast(message){
 const box=$('#toast');clearTimeout(flashId);
 box.textContent=message;box.hidden=false;
 flashId=setTimeout(()=>box.hidden=true,3200);
}
function options(items,selected,label=k=>t(k),prompt=''){
 return (prompt?`<option value="">${safe(prompt)}</option>`:'')+items.map(v=>`<option value="${safe(v)}"${String(v)===String(selected)?' selected':''}>${safe(label(v))}</option>`).join('');
}
function select(name,items,value,caption,label,placeholder,required=false){
 return `<span class="selectWrap"><select id="${name}" name="${name}" aria-label="${safe(caption)}" class="${value?'applied':''}" ${required?'required':''}>${options(items,value,label,placeholder)}</select>${icon('down')}</span>`;
}
function renderNav(){
 $('#nav').innerHTML=['home','catalog','favorites','compare','mine'].map(k=>{
   const n=k==='favorites'?favorites.size:k==='compare'?compared.size:0;
   return `<button data-go="${k}" ${mode===k?'class="active" aria-current="page"':''}>${icon(k)}${t(k==='mine'&&!user?'login':k)}${n?`<b>${n}</b>`:''}</button>`;
 }).join('');
}
function filterField(k){
 const cars=allCars(),v=state[k]||'';
 const items=k==='brand'?uniq(cars.map(c=>c.brand)):k==='model'?uniq(cars.filter(c=>!state.brand||c.brand===state.brand).map(c=>c.model)):k==='city'?uniq(cars.map(c=>c.city)):k.endsWith('Year')?years:choices[k];
 if(items)return select(k,items,v,t(k),k==='city'?cityName:['brand','model'].includes(k)?s=>s:undefined,t(k));
 return `<input type="text" inputmode="numeric" name="${k}" id="${k}" autocomplete="off" maxlength="16" aria-label="${t(k)}" placeholder="${t(k)}" value="${v?number(+v):''}" class="${v?'applied':''}">`;
}
function renderFilters(){
 $('#tabs').innerHTML=['all','used','new'].map(k=>`<button type="button" data-tab="${k}" aria-pressed="${(state.type||'all')===k}">${t(k)}</button>`).join('');
 $('.reset').innerHTML=icon('reset')+t('reset');
 $('#basic').innerHTML=primaryKeys.map(filterField).join('');
 $('#where').innerHTML=filterField('city');
 $('#gearbox').innerHTML=filterField('gear');
 $('#extra').innerHTML=secondaryKeys.map(filterField).join('');
 $('#extra').hidden=!advanced;
 const extras=secondaryKeys.filter(k=>state[k]).length;
 $('#expand').setAttribute('aria-expanded',advanced);
 $('#expand').innerHTML=icon('filter')+t(advanced?'collapse':'advanced')+(!advanced&&extras?' ('+extras+')':'');
 const emblems=[['BMW',394,539,46,46],['Porsche',561,539,40,46],['Toyota',737,542,52,38],['Audi',911,544,62,32],['Mercedes-Benz',1084,538,44,46],['Lada',1317,545,57,32]];
 $('#brands').innerHTML=`<h3>${t('popular')}</h3>`+emblems.map(([b,x,y,w,h])=>`<button type="button" data-brand="${b}" aria-pressed="${state.brand===b}"><i class="emblem" aria-hidden="true" style="width:${w*.92}px;height:${h*.92}px;background-size:1413.12px 942.08px;background-position:${-x*.92}px ${-y*.92}px"></i>${b}</button>`).join('');
}
function invalid(){
 if(state.minPrice&&state.maxPrice&&+state.minPrice>+state.maxPrice)return 'invalidPrice';
 if(state.minYear&&state.maxYear&&+state.minYear>+state.maxYear)return 'invalidYear';
 return '';
}
function matches(c){
 for(const k of ['type','brand','model','gear','fuel','drive','body','city'])if(state[k]&&state[k]!==c[k])return false;
 for(const [k,p,d] of [['minPrice','price',1],['maxPrice','price',-1],['minYear','year',1],['maxYear','year',-1],['maxMileage','mileage',-1]])
  if(state[k]&&(c[p]-Number(state[k]))*d<0)return false;
 return true;
}
function displayValue(c,k){
 switch(k){
 case 'year':return c.year;
 case 'price':return money(c.price);
 case 'mileage':return number(c.mileage)+' '+t('km');
 case 'power':return number(c.power)+' '+t('hp');
 case 'volume':return c.volume?String(c.volume).replace('.',en?'.':',')+' '+t('l'):'—';
 case 'city':return cityName(c.city);
 case 'type':return t(c.type==='new'?'newOne':'used');
 default:return t(c[k]);
 }
}

// The imagery comes from two embedded, offline sprite sheets.
function photoStyle(idx){
 const first=idx<3;
 const [width,height,x,y,w,h]=first?[1536,1024,[88,552,1015][idx],688,438,186]:
   [1774,887,4+((idx-3)%3)*591,5+Math.floor((idx-3)/3)*295,583,285];
 return `background-image:var(--${first?'reference':'fleet'});background-size:${width*100/w}% ${height*100/h}%;background-position:${x*100/(width-w)}% ${y*100/(height-h)}%`;
}
const isOwn=c=>!!c.mine;
const titleFor=c=>c.brand+' '+c.model;
const pictureSrc=s=>typeof s==='string'&&/^\/api\/photos\/[a-f0-9-]{36}$/.test(s)?s:typeof s==='string'&&/^data:image\/(?:jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(s)?s:'';
function favButton(c){
 const on=favorites.has(c.id),label=t(on?'favRemove':'favAdd');
 return `<button type="button" class="like" data-fav="${safe(c.id)}" aria-label="${label} · ${safe(titleFor(c))}" title="${label}" aria-pressed="${on}">${icon('favorites')}</button>`;
}
function visual(c,index=0){
 const alt=safe(titleFor(c));
 const photo=pictureSrc(c.photos?.[index]);
 const picture=c.demo?`<div role="img" aria-label="${alt}" class="pic" style="${photoStyle(c.idx)}"></div>`:
 photo?`<img src="${photo}" alt="${alt}">`:`<span class="noImage">${icon('catalog')}${t('noPic')}</span>`;
 return `<div class="carPhoto${isOwn(c)?' local':''}">${picture}${favButton(c)}</div>`;
}
function compareButton(c){
 const on=compared.has(c.id);
 return `<button type="button" class="compareBtn" aria-pressed="${on}" aria-label="${t(on?'removeCompare':'toCompare')} · ${safe(titleFor(c))}" data-compare="${safe(c.id)}">${icon(on?'check':'compare')}${t(on?'compared':'toCompare')}</button>`;
}
function listingCard(c){
 const info=['year','volume','power','fuel','gear','mileage'].filter(k=>k!=='volume'||c.volume).map(k=>`<span>${safe(displayValue(c,k))}</span>`).join('');
 return `<article class="card">
   ${visual(c)}
   <div class="body">
    <h3><button data-open="${safe(c.id)}">${safe(titleFor(c))}</button></h3>
    <div class="spec">${info}</div>
    <div class="price">${money(c.price)}</div>
    <div class="cardBottom"><span>${icon('pin')}${safe(cityName(c.city))}</span>${compareButton(c)}</div>
   </div>
 </article>`;
}
function emptyState(){
 const [symbol,head,hint]=({
  favorites:['favorites','emptyFav','favHint'],mine:['mine','emptyMine','mineHint'],compare:['compare','emptyCompare','compareHint']
 })[mode]||['search','empty','emptyHint'];
 const action=mode==='mine'?`<button class="red" data-sell>${icon('plus')}${t('sellTitle')}</button>`:isCatalog()?`<button class="soft" data-reset>${t('reset')}</button>`:`<button class="soft" data-go="catalog">${t('back')}</button>`;
 return `<div class="panel empty">${icon(symbol)}<h3>${t(head)}</h3><p>${t(hint)}</p>${action}</div>`;
}
function comparison(){
 const list=Array.from(compared).map(car).filter(Boolean);
 if(!list.length){$('#cards').innerHTML=emptyState();return}
 $('#info').innerHTML=`<div class="compareTools">${list.length<2?`<span>${t('oneCompare')}</span>`:`<label><input id="diff" type="checkbox" ${diffs?'checked':''}>${t('differences')}</label>`}<button class="textButton" data-go="catalog">${t('back')}</button><button class="textButton" id="clearCompare">${icon('close')}${t('clearCompare')}</button></div>`;
 const keys=comparisonKeys.filter(k=>list.length<2||!diffs||new Set(list.map(c=>displayValue(c,k))).size>1);
 $('#cards').innerHTML=`<div class="panel tableBox" tabindex="0">
 <table style="min-width:calc(min(185px,30vw) + ${list.length*167}px)">
 <thead><tr><th>${t('model')}</th>${list.map(c=>`<th scope="col"><div class="row"><button class="modelName" data-open="${safe(c.id)}">${safe(titleFor(c))}</button><button class="iconButton" data-compare="${safe(c.id)}" aria-label="${t('removeCompare')} · ${safe(titleFor(c))}">${icon('close')}</button></div></th>`).join('')}</tr></thead>
 <tbody>${keys.map(k=>`<tr><th scope="row">${t(k==='type'?'condition':k).split(',')[0]}</th>${list.map(c=>`<td>${safe(displayValue(c,k))}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${list.length+1}">${en?'Identical specifications':'Характеристики совпадают'}</td></tr>`}</tbody></table></div>`;
}
const isCatalog=()=>mode==='home'||mode==='catalog';
function results(){
 const cars=allCars();
 const base=cars.filter(matches);
 const filtered=Object.values(state).some(Boolean);
 $('.reset').hidden=!filtered;
 $('#filterError').textContent=t(invalid());
 $('#show').innerHTML=icon('search')+(filtered?(base.length?t('found')+' '+base.length+(en?(base.length===1?' car':' cars'):' авто'):t('showEmpty')):t('show'));
 $('#title').textContent=t(isCatalog()?'title':mode==='mine'?'listings':mode);
 $('#info').innerHTML='';
 if(mode==='compare')return comparison();
 const list=mode==='mine'?cars.filter(c=>c.mine&&user):mode==='favorites'?cars.filter(c=>favorites.has(c.id)):base;
 if(mode==='mine'&&list.length)$('#info').textContent=t('local');
 if(sorts[sort])list.sort(sorts[sort]);
 $('#cards').innerHTML=list.length?list.map(listingCard).join(''):emptyState();
}
function render(){
 document.documentElement.lang=en?'en':'ru';
 document.title='APEX AUTO — '+t('title');
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 document.querySelectorAll('[data-language]').forEach(el=>el.setAttribute('aria-pressed',el.lang===document.documentElement.lang));
 $('#sell').innerHTML=icon('plus')+t('sell');
 $('#heading').innerHTML=en?'Your next <em>car awaits.</em>':'Твой следующий <em>автомобиль.</em>';
 $('#hero').hidden=!isCatalog();$('#searchBox').hidden=!isCatalog();
 $('#order').hidden=mode==='compare';
 $('#order').innerHTML=`<label for="sort">${t('sort')}</label>`+select('sort',orderList,sort,t('sort'));
 renderNav();renderFilters();results();accountView();vehicleView();
}
function go(next,scroll=true){
 if(next==='mine'&&!user)return auth();
 if(vehicleId){vehicleId=null;history.pushState({mode:next},'','/')}
 mode=next;
 history.replaceState({mode},'','/');
 render();
 if(!scroll)return;
 if(next==='catalog')$('#filters').scrollIntoView({block:'start'});
 else window.scrollTo(0,0);
}
function reset(){
 state={};sort='recent';advanced=false;render();
}
async function toggleSet(k,id){
 const group=k==='favorites'?favorites:compared;
 const removing=group.has(id);
 if(!removing&&k==='compare'&&group.size===4){
  const msg=t('maxCompare');
  toast(msg);
  return;
 }
 if(user&&k==='favorites'){
  try{await api('/favorites/'+id,removing?'DELETE':'PUT')}
  catch(e){if(e.message==='login_required')auth();else toast(msg(e));return}
 }
 removing?group.delete(id):group.add(id);
 if(group.size<2)diffs=false;
 const ok=(user&&k==="favorites")||write(scope(k),[...group]);
 const notice=ok?t(k==='favorites'?(removing?'outFav':'inFav'):(removing?'outCompare':'compared')):t('storage');
 if($('#modal').open){
  if($('#detailMessage'))$('#detailMessage').textContent=ok?'':notice;
 }else if(!removing||k!==mode)toast(notice);
 renderNav();
 if(mode===k)results();
 accountView();
 const c=car(id);
 document.querySelectorAll(k==='favorites'?'[data-fav]':'[data-compare]').forEach(btn=>{
  if((btn.dataset.fav||btn.dataset.compare)===id){
   const active=btn===document.activeElement;
   const box=document.createElement('template');box.innerHTML=k==='favorites'?favButton(c):compareButton(c);
   const node=box.content.firstElementChild;
   btn.replaceWith(node);if(active)node.focus({preventScroll:true});
  }
 });
}
const dialog=$('#modal');
function modal(title,content){
 $('#toast').hidden=true;
 dialog.innerHTML=`<div class="modalHead row"><h2 id="modalName">${safe(title)}</h2><button class="close" type="button" data-close aria-label="${t('close')}">${icon('close')}</button></div><div class="modalContent">${content}</div>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;dialog.querySelector('.close').focus({preventScroll:true});
}
function detail(c){

 const data=comparisonKeys.slice(1).map(k=>`<div><dt>${t(k==='type'?'condition':k).split(',')[0]}</dt><dd>${safe(displayValue(c,k))}</dd></div>`).join('');
 const actions=isOwn(c)?`<div class="actions"><button class="red" data-edit="${safe(c.id)}">${t('edit')}</button><button class="outline danger" data-delete="${safe(c.id)}">${t('delete')}</button></div>`:'';
 document.title=titleFor(c)+' — APEX AUTO';
 $('#vehicle').innerHTML=`<button class="textButton" data-return>${t('back')}</button>
 <h2>${safe(titleFor(c))} · ${c.year}</h2><div class="carPage">
 <div id="gallery">${gallery(c)}</div><section class="panel sale">
 <span class="muted">${c.demo?t('demoContact'):t('seller')+' · '+safe(c.seller)}</span>
 <div class="saveSpot">${favButton(c)}</div>
 <div class="row"><div class="price">${money(c.price)}</div>${compareButton(c)}</div>
 <div id="detailMessage" role="status" class="error"></div><dl>${data}</dl>
 ${c.description?`<h3>${t('description')}</h3><p class="description">${safe(c.description)}</p>`:''}
 <p class="note">${c.demo?t('demo'):isOwn(c)?t('localNote'):c.contact?'':t('noContact')}</p>
 ${c.contact?`<div class="actions"><button type="button" id="reveal" class="soft" aria-expanded="false">${t('reveal')}</button></div><p id="contact" hidden>${safe(c.contact)}</p>`:''}
 ${actions}</section></div>`;
}
function confirmDelete(c){
 if(!isOwn(c))return;
 modal(t('confirm'),`<p>${safe(titleFor(c))} · ${money(c.price)}</p><p class="note">${t('undo')}</p><div id="deleteError" class="error" role="alert"></div><div class="actions"><button class="soft" data-close>${t('cancel')}</button><button class="red" id="remove">${t('delete')}</button></div>`);
 $('#remove').onclick=async()=>{
  try{
   await api('/cars/'+c.id,'DELETE');
   inventory=inventory.filter(v=>v.id!==c.id);favorites.delete(c.id);compared.delete(c.id);
   write(scope('compare'),[...compared]);dialog.close();go('mine');toast(t('deleted'));
  }catch(e){$('#deleteError').textContent=msg(e)}
 };
}

// Scale user-selected images before saving them in this browser.
async function photoData(file){
 if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>15*1024*1024)throw Error('photo');
 const url=URL.createObjectURL(file);
 try{
  const image=new Image();image.src=url;await image.decode();
  const scale=Math.min(1,1050/Math.max(image.naturalWidth,image.naturalHeight));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
  canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
  return canvas.toDataURL('image/jpeg',.78);
 }finally{URL.revokeObjectURL(url)}
}
function editListing(previous){
 if(!user)return auth('login','sell');if(previous&&!isOwn(previous))return;
 let photos=previous?.photos?.slice()||[];
 const label=(k,child)=>`<label>${t(k==='type'?'condition':k)}${child}</label>`;
 const field=(k,attrs)=>label(k,`<input name="${k}" value="${safe(previous?.[k])}" ${attrs}>`);
 const choose=(k,items=choices[k],v=previous?.[k],translator)=>label(k,select('edit-'+k,items,v,t(k==='type'?'condition':k),translator,'',true));
 const manualCity=!!previous&&!locations.includes(previous.city);
 modal(t(previous?'change':'sellTitle'),`<p class="note">${t('localNote')}</p><form id="editor">
 ${field('brand','required maxlength="45" list="makes" placeholder="BMW"')}
 <datalist id="makes">${options(uniq(allCars().map(c=>c.brand)),'',s=>s)}</datalist>
 ${field('model','required maxlength="55" placeholder="M4 Competition"')}
 ${field('price','type="number" inputmode="numeric" min="1" max="10000000000" required')}
 ${field('year',`type="number" inputmode="numeric" min="1900" max="${yearNow}" required`)}
 ${field('mileage','type="number" inputmode="numeric" min="0" max="10000000" required')}
 ${field('power','type="number" inputmode="numeric" min="1" max="10000" required')}
 ${choose('type')}${choose('city',[...locations,'other'],manualCity?'other':previous?.city)}
 <label id="cityOther" class="full">${t('yourCity')}<input name="customCity" maxlength="60" value="${manualCity?safe(previous.city):''}"></label>
 ${choose('body')}${choose('gear')}${choose('fuel')}${choose('drive')}
 ${field('volume','type="number" inputmode="decimal" step="0.1" min="0.1" max="25" placeholder="2.0"')}
 ${field('contact',`maxlength="100" placeholder="${t('optional')}"`)}
 <label class="full">${t('description')}<textarea name="description" maxlength="1800">${safe(previous?.description)}</textarea></label>
 <div class="full">
 <div class="row"><strong>${t('photos')}</strong><button class="soft" type="button" id="pickPhoto">${icon('plus')}${t('choose')}</button></div>
 <input id="uploads" type="file" accept="image/jpeg,image/webp,image/png" multiple hidden>
 <p class="note" style="margin-top:10px">${t('picNote')}</p><div class="thumbs"></div><div class="error" role="status" id="picError"></div>
 </div>
 <p class="error full" role="alert" id="saveError"></p>
 <div class="actions full"><button type="button" class="outline" data-close>${t('cancel')}</button>
 <button type="submit" class="red">${t(previous?'save':'saveListing')}</button></div>
 </form>`);
 const form=$('#editor'),customCity=form.elements.customCity;
 function cityFields(){const active=$('#edit-city').value==='other';$('#cityOther').hidden=!active;customCity.required=active}
 function engineField(){const electric=$('#edit-fuel').value==='electric';form.elements.volume.disabled=electric;form.elements.volume.placeholder=electric?'—':'2.0'}
 $('#edit-city').onchange=cityFields;cityFields();$('#edit-fuel').onchange=engineField;engineField();
 const upload=$('#uploads'),pick=$('#pickPhoto'),submit=form.querySelector('button[type="submit"]'),thumbs=form.querySelector('.thumbs'),err=$('#picError');
 function refreshPhotos(){
  thumbs.hidden=photos.length===0;pick.disabled=photos.length>=5;
  thumbs.innerHTML=photos.map((src,i)=>`<span><img alt="${t('photo')} ${i+1}" src="${pictureSrc(src)}"><button type="button" data-remove="${i}" aria-label="${t('delPic')} ${i+1}">${icon('close')}</button></span>`).join('');
 }
 refreshPhotos();pick.onclick=()=>upload.click();
 thumbs.onclick=e=>{const b=e.target.closest('[data-remove]');if(!b)return;photos.splice(Number(b.dataset.remove),1);err.textContent='';refreshPhotos()};
 upload.onchange=async()=>{
  const files=Array.from(upload.files);upload.value='';
  if(!files.length)return;
  if(photos.length+files.length>5){err.textContent=t('badPic');return}
  err.textContent=t('processing');submit.disabled=true;pick.disabled=true;
  try{
   const additions=[];
   for(const file of files)additions.push(await photoData(file));
   photos.push(...additions);err.textContent='';
  }catch{err.textContent=t('badPic')}
  finally{submit.disabled=false;refreshPhotos()}
 };
 form.onsubmit=async e=>{
  e.preventDefault();if(submit.disabled)return;
  const data=new FormData(form),value=k=>String(data.get(k)??'').trim();
  const c={photos};
  for(const key of ['brand','model','description','contact'])c[key]=value(key);
  for(const key of ['year','price','mileage','power'])c[key]=Number(value(key));
  for(const key in choices)c[key]=value('edit-'+key);
  c.city=value('edit-city')==='other'?value('customCity'):value('edit-city');
  c.volume=value('volume')?Number(value('volume')).toFixed(1):'';
  if(!c.brand||!c.model||!c.city){$('#saveError').textContent=t('needFields');return}
  submit.disabled=true;
  try{
   const {car:created}=await api(previous?'/cars/'+previous.id:'/cars',previous?'PUT':'POST',c);
   inventory=[created,...inventory.filter(v=>v.id!==created.id)];
   dialog.close();state={};sort='recent';advanced=false;
   if(previous&&vehicleId===previous.id){photoIndex=0;render()}else{go('mine');openCar(created)}
   toast(t('saved'));
  }catch(e){$('#saveError').textContent=msg(e)}finally{submit.disabled=false}
 };
}
$('#filters').addEventListener('change',e=>{
 const field=e.target;
 if(field.tagName!=='SELECT')return;
 state[field.name]=field.value;
 field.classList.toggle('applied',!!field.value);
 if(field.name==='brand'){delete state.model;renderFilters();$('#brand').focus({preventScroll:true})}
 results();
});
$('#filters').addEventListener('input',e=>{
 const el=e.target;if(el.tagName!=='INPUT')return;
 const prev=el.value;
 const digitsBefore=prev.slice(0,el.selectionStart).replace(/\D/g,'').length;
 const raw=prev.replace(/\D/g,'').slice(0,el.name==='maxMileage'?8:11);
 state[el.name]=raw?String(Number(raw)):'';
 el.value=raw?number(Number(raw)):'';
 let pos=0,seen=0;
 while(seen<digitsBefore&&pos<el.value.length){if(/\d/.test(el.value[pos]))seen++;pos++}
 el.setSelectionRange(pos,pos);el.classList.toggle('applied',!!raw);results();
});
$('#filters').onsubmit=e=>{
 e.preventDefault();results();
 const error=invalid();
 if(error){$(error==='invalidPrice'?'#maxPrice':'#maxYear').focus();return}
 mode='catalog';renderNav();$('#results').scrollIntoView({block:'start'});
};
$('#expand').onclick=()=>{advanced=!advanced;renderFilters()};
$('#order').onchange=e=>{sort=e.target.value;results()};
$('#info').onchange=e=>{if(e.target.id==='diff'){diffs=e.target.checked;comparison();$('#diff')?.focus({preventScroll:true})}};
document.addEventListener('click',e=>{
 if(e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  return;
 }
 const button=e.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if(d.go){go(d.go);return}
 if(d.language){en=d.language==='en';write('en',en);render();return}
 if('close' in d){dialog.close();return}
 if('reset' in d){reset();return}
 if('sell' in d){editListing();return}
 if(d.tab){
  state.type=d.tab==='all'?'':d.tab;
  renderFilters();results();$('#tabs [aria-pressed=true]').focus({preventScroll:true});return;
 }
 if(d.brand){
  state.brand=state.brand===d.brand?'':d.brand;delete state.model;
  const offset=$('#brands').scrollLeft;renderFilters();$('#brands').scrollLeft=offset;results();
  $('#brands [aria-pressed=true]')?.focus({preventScroll:true});return;
 }
 if(d.open){if(dialog.open)dialog.close();openCar(car(d.open));return}
 if('return' in d){if(history.state?.from)history.back();else go('catalog');return}
 if('zoom' in d){if(dialog.open)dialog.close();else zoom(car(vehicleId));return}
 if(button.id==='settings'){auth('profile');return}
 if(button.id==='logout'){signOut();return}
 if(d.edit){editListing(car(d.edit));return}
 if(d.delete){confirmDelete(car(d.delete));return}
 if(d.fav){toggleSet('favorites',d.fav);return}
 if(d.compare){toggleSet('compare',d.compare);return}
 if(button.id==='clearCompare'){
  compared.clear();diffs=false;if(!write(scope('compare'),[]))toast(t('storage'));renderNav();results();return;
 }
 if('photo' in d){changePhoto(+d.photo);return}
 if(button.id==='reveal'){
  const p=$('#contact');p.hidden=!p.hidden;button.textContent=t(p.hidden?'reveal':'hideContact');button.setAttribute('aria-expanded',!p.hidden);
 }
});
dialog.addEventListener('close',()=>{if(!dialog.open){dialog.innerHTML='';dialog.classList.remove('wide')}});

$('#boot').textContent='APEX AUTO · Загрузка…';
sync().then(()=>{
 $('#boot').hidden=true;
 route();
}).catch(e=>{
 $('#boot').innerHTML=safe(msg(e))+' <button class="soft" type="button">'+t('failed')+'</button>';
 $('#boot button').onclick=()=>location.reload();
});
