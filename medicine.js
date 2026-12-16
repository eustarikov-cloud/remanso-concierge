(()=>{
// Справочник clinics.js загружается только при первом открытии страны.
const groups=new Map();
let loading=null;
const loadScript=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)});
function loadCatalog(){
 if(loading)return loading;
 loading=(langIndex?loadScript('i18n/clinic-terms.js').then(()=>addTerms(CLINIC_TERMS)):Promise.resolve()).then(()=>loadScript('clinics.js')).then(()=>{{
   for(const c of catalog){
    if(L.dict){
     c.cityRu=c.city;c.city=tr(c.city);c.name=tr(c.name);
     if(c.departments)c.departments=c.departments.map(tr);
     if(c.services)c.services=c.services.map(tr);
     for(const d of c.doctors){d.name=tr(d.name);if(d.field)d.field=d.field.split(', ').map(tr).join(', ')}
    }
    const key=c.country||'Бразилия';
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(c);
   }
 }});
 return loading;
}
const nations=clinicSummary.map(x=>x.country), grid=$('#medCountries'),panel=$('#medPanel'),browse=$('#medBrowse');
const query=$('#medSearch'),town=$('#medCity'),field=$('#medField'),rows=$('#medRows'),more=$('#medMore');
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ё','е');
const specs=d=>d.field?d.field.split(', ').filter(Boolean):[];
let teamClinic,nation,clinics,entries,byDoc=false,selected,limit;
grid.innerHTML=clinicSummary.map(({country:name,code,clinics:nc,doctors:nd},i)=>{
 const photo=/^(br|ar|py|uy|pa|cl|cr|co|mx|do|sv|ec)$/.test(code);
 return '<button class="countryCard" data-nation="'+i+'" aria-expanded="false" aria-controls="medPanel">'+
 (photo?'<img loading="lazy" class="placeImage" src="img/places/'+code+'.webp" alt="">':'')+
 '<span class="nation">'+(photo?'<img src="img/flags/'+code+'.svg" alt="">':'')+html(tr(name))+'</span>'+
 '<span class="placeStats"><span>'+html(T.medClinics)+'<b>'+nc+'</b></span><span>'+html(T.medDoctors)+'<b>'+nd+'</b></span></span></button>';
}).join('');
function selectList(el,label,items,keep=false){
 const prev=el.value;
 el.innerHTML=options([['',label],...unique(items).sort((a,b)=>a.localeCompare(b,L.locale)).map(v=>[v,v])]);
 if(keep&&items.includes(prev))el.value=prev;
}
function setup(preserve=false){
 if(!clinics)return;
 if(!preserve)query.value='';teamClinic=null;
 all('[data-med]').forEach(b=>b.setAttribute('aria-pressed',String(byDoc===(b.dataset.med==='doctor'))));
 query.placeholder=byDoc?T.medSearchDoctor:T.medSearchClinic;
 entries=clinics.flatMap(c=>byDoc?c.doctors.map(d=>({c,d,fields:specs(d)})):[{c,fields:unique([...(c.departments||[]),...c.doctors.flatMap(specs)])}]);
 for(const x of entries)x.text=norm([x.c.name,x.c.city,x.c.localCity,x.c.cityRu,x.d?.name,...x.fields,...(x.d?[]:x.c.services||[])].join(' '));
 selectList(town,T.allCities,entries.map(x=>x.c.city),preserve);
 refreshFields(preserve);
}
function refreshFields(keep=false){
 const values=entries.filter(x=>!town.value||x.c.city===town.value).flatMap(x=>x.fields);
 selectList(field,T.allFields,values,keep);
 field.disabled=!values.length;
 render();
}
function render(append=false){
 const words=norm(query.value.trim()).split(/\s+/);
 const matches=entries.filter(x=>(!teamClinic||x.c===teamClinic)&&(!town.value||x.c.city===town.value)&&(!field.value||x.fields.includes(field.value))&&words.every(w=>x.text.includes(w)));
 if(!append){rows.innerHTML='';limit=0}
 const start=limit;
 limit+=5;
 $('#medCount').textContent=T.found+matches.length;
 more.hidden=limit>=matches.length;
 if(!matches.length){rows.innerHTML=p(T.medNothing)+action(T.medAssign,T.medPick+' — '+tr(nation));return}
 for(const {c,d,fields} of matches.slice(start,limit)){
 const item=document.createElement('article');
 const detail=d?[d.field||T.noField,d.language,c.name].filter(Boolean).join(' · '):(c.departments||fields.slice(0,4)).join(' · ');
 const ops=!d&&c.services?.length?'<details><summary>'+html(T.procedures)+' ('+c.services.length+')</summary>'+p(c.services.join(' · '))+'</details>':'';
 item.innerHTML='<div><small>'+html(c.city)+'</small><h4>'+html(d?.name||c.name)+'</h4>'+(detail?p(detail):'')+ops+
 (!d&&c.doctors.length?'<div class="medLinks"><button class="medTeam">'+html(T.clinicDoctors)+' ('+c.doctors.length+')</button></div>':'')+'</div><button class="medRequest">'+html(T.toManager)+' '+arrow+'</button>';
 item.querySelector('.medRequest').onclick=()=>show('medical',{country:tr(nation),city:c.city,clinic:c.name,name:d?.name,demo:c.demo});
 const team=item.querySelector('.medTeam');
 if(team)team.onclick=()=>{byDoc=true;setup();teamClinic=c;query.value=c.name;town.value=c.city;refreshFields();query.focus({preventScroll:true});panel.scrollIntoView()};
 rows.append(item);
 }
 const next=append&&rows.children[start];if(next){next.tabIndex=-1;next.focus({preventScroll:true})}
}
// Each row expands independently. The results sit directly below that row.
const cards=[...grid.children],desktop=matchMedia('(min-width:960px)'),mobile=matchMedia('(max-width:680px)');
function arrange(){
 const focused=document.activeElement;
 const fragment=document.createDocumentFragment();
 for(let i=0;i<cards.length;){
  const size=desktop.matches?5:mobile.matches||i>=6?2:3;
  const strip=document.createElement('div');
  strip.className='waveStrip';
  strip.append(...cards.slice(i,i+size));
  fragment.append(strip);
  if(selected&&strip.contains(selected))fragment.append(panel);
  i+=size;
 }
 grid.replaceChildren(fragment);
 if(!selected)browse.after(panel);
 if(grid.contains(focused))focused.focus({preventScroll:true});
}
arrange();
for(const mq of [desktop,mobile])mq.addEventListener('change',arrange);
let preview,scrollTimer;
function stopReveal(){clearTimeout(scrollTimer)}
// Give manual scrolling priority during the short expansion before scrolling.
for(const name of ['wheel','touchmove','pointerdown','keydown'])window.addEventListener(name,stopReveal,{passive:true});
function highlight(card){
 if(preview===card)return;
 preview?.classList.remove('waveOpen');
 preview=card;
 preview?.classList.add('waveOpen');
}
grid.addEventListener('pointerover',e=>{
 const card=e.target.closest('[data-nation]');
 if(e.pointerType==='mouse'&&card&&!selected)highlight(card);
});
grid.addEventListener('pointerleave',()=>highlight(selected||grid.querySelector('.countryCard:focus-visible')));
grid.addEventListener('focusin',e=>{
 if(e.target.matches('[data-nation]:focus-visible')&&!selected)highlight(e.target);
});
grid.addEventListener('focusout',e=>{
 if(e.target===preview&&!selected)highlight(null);
});
function closeCountry(){
 const card=selected;
 if(!card)return;
 stopReveal();
 card.setAttribute('aria-expanded','false');
 selected=null;
 panel.hidden=true;
 browse.after(panel);
 highlight(null);
 card.focus({preventScroll:true});
 card.scrollIntoView({block:'center'});
}
grid.onclick=e=>{
 const card=e.target.closest('[data-nation]');
 if(!card)return;
 if(card===selected)return closeCountry();
 stopReveal();
 selected?.setAttribute('aria-expanded','false');
 selected=card;
 highlight(card);
 card.setAttribute('aria-expanded','true');
 nation=nations[card.dataset.nation];byDoc=false;
 $('#medTitle').textContent=tr(nation);
 if(!groups.size){rows.innerHTML=p(T.medLoading);$('#medCount').textContent='';more.hidden=true}
 const want=nation;
 loadCatalog().then(()=>{if(want!==nation)return;clinics=groups.get(nation);setup()});
 card.parentElement.after(panel);
 panel.hidden=false;
 animate(panel,'fresh');
 $('#medTitle').focus({preventScroll:true});
 const reveal=()=>panel.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
 if(reduced.matches||e.detail===0)reveal();
 else scrollTimer=setTimeout(reveal,220);
};
$('#medBack').onclick=closeCountry;
all('[data-med]').forEach(b=>b.onclick=()=>{byDoc=b.dataset.med==='doctor';setup(true)});
town.onchange=()=>{teamClinic=null;refreshFields()};field.onchange=()=>render();query.oninput=()=>{teamClinic=null;render()};
more.onclick=()=>render(true);$('#medReset').onclick=()=>setup();
// Окно каталога: открывается из меню, карточки «Медицина» и окна страны (сразу на нужной стране).
const sheet=$('#medSheet');
window.openMedicine=country=>{
 if(dialog.open)dismiss(true);
 if(!sheet.open)sheet.showModal();
 const i=country?nations.indexOf(country):-1;
 const card=i>=0&&grid.querySelector('[data-nation="'+i+'"]');
 if(card){if(card!==selected)card.click()}
 else{if(selected)closeCountry();sheet.scrollTop=0;$('#medSheetTitle').focus?.({preventScroll:true})}
};
// Прямая ссылка на сайт с #medicine сразу открывает каталог (после выбора языка, если это первый визит).
const byHash=()=>{if(location.hash==='#medicine'&&!document.documentElement.classList.contains('gated'))openMedicine()};
addEventListener('load',byHash);addEventListener('hashchange',byHash);document.addEventListener('gate:closed',byHash);
$('.medClose').onclick=()=>sheet.close();
sheet.onclick=e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}};
// Для окна страны: самые частые направления и несколько клиник этой страны.
window.clinicPreview=country=>loadCatalog().then(()=>{
 const list=groups.get(country)||[];
 const count=new Map();
 for(const c of list)for(const d of unique([...(c.departments||[]),...c.doctors.flatMap(specs)]))count.set(d,(count.get(d)||0)+1);
 const dirs=[...count].sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]);
 const top=list.filter(c=>!c.demo).slice(0,3);
 return {dirs,top,total:list.length};
});
})();
