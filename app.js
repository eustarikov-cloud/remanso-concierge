'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const html=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=L.t;
// Перевод справочных значений (страны, города, специальности, программы). Для русского словаря нет.
const tr=s=>(L.dict&&L.dict[s])||s;
const langIndex={en:1,es:2,pt:3}[L.code];
function addTerms(rows){
 if(!langIndex)return;
 L.dict=L.dict||{};
 for(const r of rows)L.dict[r[0]]=r.length===2?r[1]:r.length===3?(langIndex===1?r[1]:r[2]):r[langIndex];
}
if(window.TERMS)addTerms(TERMS);
const plural=(n,[one,few,many])=>{
 if(L.code!=='ru')return n===1?one:many;
 const a=n%10,b=n%100;return a===1&&b!==11?one:a>=2&&a<=4&&(b<12||b>14)?few:many;
};
if(L.services){
 data.services=L.services;data.cases=L.cases;data.faq=L.faq;
 data.props=data.props.map(p=>({...p,...(L.props&&L.props[p.code]||{})}));
}
const arrow='<svg><use href="#arr"/></svg>', reduced=matchMedia('(prefers-reduced-motion: reduce)');
const row=(name,type,id)=>'<button data-'+type+'="'+html(id)+'">'+html(name)+'</button>';
const action=(name,topic)=>'<button class="primary" data-contact="'+html(topic)+'">'+html(name)+arrow+'</button>';
const lines=body=>'<div class="lines">'+body+'</div>';
const p=t=>'<p>'+html(t)+'</p>';
const anchor=(label,id)=>'<a href="#'+id+'">'+html(label)+'</a>';
const options=values=>values.map(([key,value])=>'<option value="'+html(key)+'">'+html(value)+'</option>').join('');
const unique=a=>[...new Set(a)];
const categories=data.services.map(x=>x.title);
// Путешествия ведут на сайт Remanso Travel, остальные услуги открываются здесь.
const travelUrl='https://remanso.travel/',TRAVEL=2;
const travelLink=name=>'<a href="'+travelUrl+'" target="_blank" rel="noopener">'+html(name)+' ↗</a>';
const catRow=(t,i)=>i===TRAVEL?travelLink(t):row(t,'cat',i);
const cats=categories.map(catRow).join('');
const normalize=s=>s.toLocaleLowerCase(L.locale).replaceAll('ё','е').normalize('NFD').replace(/[̀-ͯ]/g,'').trim();
function searchServices(query){
 const words=normalize(query).split(/\s+/).filter(Boolean).map(w=>w.length>=6&&L.code==='ru'?w.replace(/(ого|ами|ом|ам|а|я|у|и|ы|е)$/,''):w);
 const matches=text=>words.every(w=>normalize(text).includes(w));
 let results=T.searchTags.filter(([name,,tags])=>matches(name+' '+tags)).map(([name,id])=>anchor(name,id)).join('');
 if(!words.length)results+=cats;
 else{
  data.services.forEach((cat,i)=>{
   if(matches(cat.title))results+=catRow(cat.title,i);
   cat.list.forEach(([name],j)=>{if(matches(name))results+=i===TRAVEL?travelLink(name):row(name,'service',i+'-'+j)});
  });
  data.cases.forEach(({label},i)=>{if(matches(label))results+=row(label,'case',i)});
 }
 $('#results').innerHTML=results?lines(results):p(T.noMatches);
}
const props=byCountry(data.props,p=>p.country);
$('#questions').innerHTML=data.faq.map(([q,a])=>'<details name="faq"><summary>'+html(q)+'</summary><div class="ans">'+p(a)+'</div></details>').join('');
const GIMG=['img/po/po-accounts-800.webp','img/po/po-transfer-800.webp','img/tiles/global-3.webp','img/po/po-tax-800.webp'];
$('#globalCases').innerHTML=L.global.map((g,i)=>'<button class="globalCard" data-global="'+i+'"><span class="gImg"><img src="'+GIMG[i%GIMG.length]+'" alt="" width="800" height="600" loading="lazy" decoding="async"></span><span class="gTop"><b class="gNum">'+String(i+1).padStart(2,'0')+'</b><small>'+html(g.tag)+'</small></span><strong>'+html(g.title)+'</strong><q>'+html(g.ask)+'</q><span class="gText">'+html(g.text)+'</span><span class="gResult"><em>'+html(T.glResult)+'</em><span>'+html(g.result)+'</span><svg aria-hidden="true"><use href="#arr"/></svg></span></button>').join('');
function cases(expanded){
 $('#cases').innerHTML=data.cases.slice(0,expanded?data.cases.length:5).map((x,i)=>row(x.label,'case',i)).join('')+'<button class="extra" aria-expanded="'+expanded+'">'+(expanded?T.collapse:T.showMoreCases)+'</button>';
 $('#cases .extra').onclick=()=>{
  const box=$('#cases'),from=box.offsetHeight;
  cases(!expanded);$(expanded?'#cases .extra':'#cases button:nth-child(6)').focus({preventScroll:true});
  // Список растёт и сворачивается плавно, а не одним скачком.
  if(window.gsap&&!reduced.matches){
   gsap.killTweensOf(box);gsap.set(box,{clearProps:'height,overflow'});
   gsap.fromTo(box,{height:from,overflow:'clip'},{height:box.offsetHeight,duration:.55,ease:'power3.inOut',clearProps:'height,overflow'});
   if(!expanded)gsap.fromTo([...box.children].slice(5),{opacity:0,y:12},{opacity:1,y:0,duration:.5,stagger:.04,delay:.12,ease:'power3.out',clearProps:'opacity,transform'});
  }}
}
if($('#cases'))cases(false);
const pics=['escort','events','travel','jet','villa','business','docs','security'];
function animate(el,key){el.classList.remove(key);void el.offsetWidth;el.classList.add(key)}
// Восемь направлений (тексты — L.dirs, названия — T.fan): фото карточки и куда ведёт вторая кнопка окна.
const svcPic=(name,sizes)=>'srcset="img/svc/s-'+name+'-900.webp?v=16 900w, img/svc/s-'+name+'-1800.webp?v=16 1800w" sizes="'+sizes+'" src="img/svc/s-'+name+'-900.webp?v=16"';
const DIRS=[['residency','#prices'],['medicine','#medicine'],['realty','#realty'],['finance','#global'],['travel','url'],['concierge','cat',3],['business','cat',5],['legal','#legal']];
function direction(n){
 const d=L.dirs[n],[pic,to,cat]=DIRS[n],more=html(T.dirMore[n]);
 return {title:d.head,
  before:'<figure class="dirPhoto"><img alt="" '+svcPic(pic,'(max-width:850px) 100vw, 420px')+'></figure><div class="dirText"><div class="over">'+String(n+1).padStart(2,'0')+' · '+html(T.fan[n])+'</div>',
  body:d.intro.map(p).join('')+'<h3>'+html(T.dirIncludes)+'</h3><ul class="dirList">'+d.list.map(x=>'<li>'+html(x)+'</li>').join('')+'</ul>'+p(d.note)+'<p class="dirEnd">'+html(d.end)+'</p>'+
   '<div class="dirActions">'+action(d.btn,T.fan[n])+(to==='cat'?'<button class="outline" data-cat="'+cat+'">'+more+'</button>':to==='url'?'<a class="outline" href="'+travelUrl+'" target="_blank" rel="noopener">'+more+' ↗</a>':'<a class="outline" href="'+to+'">'+more+'</a>')+'</div></div>'};
}
const dialog=$('dialog'), content=$('#content');
let historyStack=[],timer;
const tgLink='https://t.me/Remanso_Concierge';
function contact(topic,display=topic){
 const msg=topic?T.waTopic.replace('{topic}',topic):T.waHello;
 const wa='https://wa.me/5548991247740?text='+encodeURIComponent(msg);
 return (display?'<p class="topic">'+html(display)+'</p>':'')+
 '<a class="primary fly" href="'+wa+'" target="_blank" rel="noopener noreferrer"><span class="flyIc"><span class="flyIn"><svg><use href="#wa"/></svg></span></span><span class="flyTx">'+html(T.openWA)+'</span></a><a class="outline fly plane" href="'+tgLink+'" target="_blank" rel="noopener noreferrer"><span class="flyIc"><span class="flyIn"><svg><use href="#plane"/></svg></span></span><span class="flyTx">'+html(T.openTG)+'</span></a>';
}
function show(kind,value,back=false){
 clearTimeout(timer);dialog.classList.remove('closing');
 if(!back){if(historyStack.length)historyStack.at(-1).scroll=dialog.scrollTop;historyStack.push({kind,value,scroll:0})}
 let title='',body='',before='';
 const n=Number(value);
 switch(kind){
 case 'menu':title=T.menu;body=lines(T.menuRows.map(a=>a[1]==='directory'?row(a[0],'view','directory'):anchor(...a)).join(''))+'<div class="menuLangs">'+$('.lang div').innerHTML+'</div>'+action(T.writeUs,'');break;
 case 'program':({title,body}=countryDetails(value));break;
 case 'direction':({title,body,before}=direction(n));break;
 case 'directory':
 title=T.chooseService;body='<input type="search" id="search" aria-label="'+html(T.searchService)+'" placeholder="'+html(T.searchPlaceholder)+'"><div id="results" aria-live="polite"></div>'+action(T.otherTask,'');break;
 case 'cat':{
 const c=data.services[n];title=c.title;body=p(c.text)+lines(c.list.map(([t],j)=>row(t,'service',n+'-'+j)).join('')+(n===4?anchor(T.realtyCatalog,'realty'):''))+'<p class="hint">'+html(T.managerNote)+'</p>'+action(T.toManager,title);break}
 case 'service':{
 const [i,j]=value.split('-');const item=data.services[i].list[j];title=item[0];body=p(item[1])+'<p class="hint">'+html(T.managerNote)+'</p>'+action(T.toManager,title);break}
 case 'case':{
 const c=data.cases[n];title=c.title||c.label;body='<ul>'+c.steps.map(t=>'<li>'+html(t)+'</li>').join('')+'</ul>'+(c.note?'<p class="hint">'+html(c.note)+'</p>':'')+(n===0?lines(anchor(T.pickClinic,'medicine')):'')+action(T.contactUs,title);break}
 case 'global':{const g=L.global[n];title=g.title;body='<div class="over">'+html(g.tag)+'</div><p class="gAsk">«'+html(g.ask)+'»</p>'+p(g.text)+'<p class="gDone"><b>'+html(T.glResult)+'</b><br>'+html(g.result)+'</p>'+action(T.glCta,g.title);break}
 case 'country':({title,body}=geoDetails(value));break;
 case 'prop':title=props[n].name;body=realty.details(n,historyStack.at(-1));break;
 case 'propertyHelp':title=T.buyTitle;body=p(T.buyText)+lines(T.buyRows.map(([a,b])=>row(a,'contact',b)).join(''));break;
 case 'medical':{
 title=T.toManager;const item=[value.country,value.city,value.clinic,value.name].filter(Boolean).join(' · ');
 body=p(T.managerNote)+contact(value.demo?T.medClinicPick:[T.medBooking,item].filter(Boolean).join(' — '),item||T.medClinicPick);break}
 case 'contact':title=T.contactUs;body=contact(value);break;
 case 'legal':title=T.legal;body=p(T.legalText1)+p(T.legalText2)+'<a class="outline" href="https://remansopersona.com/'+L.code+'/#terms" target="_blank" rel="noopener">'+html(T.terms)+'</a><a class="outline" href="https://remansopersona.com/'+L.code+'/#privacy" target="_blank" rel="noopener">'+html(T.privacy)+'</a><a class="outline" target="_blank" rel="noopener" href="img/places/SOURCES.md">'+html(T.photoCredits)+'</a>';break;
 }
 dialog.classList.remove('largePhoto');content.onkeydown=null;
 dialog.classList.toggle('estateDialog',kind==='prop');
 $('#back').hidden=historyStack.length<=1;
 dialog.classList.toggle('dirDialog',kind==='direction');
 content.innerHTML=before+'<h2 id="title" tabindex="-1">'+html(title)+'</h2>'+body;
 if(kind==='prop')realty.bind(n,historyStack.at(-1));
 if(kind==='directory'){
   const current=historyStack.at(-1),search=$('#search');
   search.value=current.query||'';searchServices(search.value);
   search.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();dismiss()}};
   search.oninput=()=>{current.query=search.value;searchServices(current.query)};
 }
 if(!dialog.open)dialog.showModal();else animate(content,'fresh');
 $('#title').focus({preventScroll:true});dialog.scrollTop=historyStack.at(-1).scroll;
}
function dismiss(now=false){
 const done=()=>{dialog.close();content.onkeydown=null;dialog.classList.remove('estateDialog','largePhoto','dirDialog');historyStack=[];dialog.classList.remove('closing')};
 clearTimeout(timer);
 if(now||reduced.matches)return done();
 dialog.classList.add('closing');timer=setTimeout(done,165);
}
$('#back').onclick=()=>{historyStack.pop();const prev=historyStack.at(-1);if(prev)show(prev.kind,prev.value,true)};
$('#close').onclick=()=>dismiss();
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
document.addEventListener('click',e=>{
 const button=e.target.closest('button,a');if(!button)return;
 if(button.matches('a[href^="#"]')){
   e.preventDefault();if(button.getAttribute('href')==='#medicine'){$('.lang')?.removeAttribute('open');return openMedicine()}
   const target=$(button.getAttribute('href'));if(!target)return;if(dialog.open)dismiss(true);
   $('.lang')?.removeAttribute('open');
   target.setAttribute('tabindex','-1');target.focus({preventScroll:true});goTo(target);
   const h=button.getAttribute('href');history.replaceState(null,'',location.pathname+(h==='#top'?'':h));return;
 }
 for(const key of ['view','contact','cat','case','prop','service','program','global','dir'])if(key in button.dataset){
   const v=button.dataset[key];show(key==='view'?v:key==='dir'?'direction':key,v);return;
 }
});
// Языковое меню закрывается кликом вне его.
document.addEventListener('click',e=>{const d=$('.lang');if(d?.open&&!d.contains(e.target))d.removeAttribute('open')});
const hero=$('.hero'),header=$('header'),dock=$('.dock'),footer=$('footer');
function move(){
 header.classList.toggle('solid',scrollY>25);
 dock.classList.toggle('on',scrollY>hero.offsetHeight*.8&&footer.getBoundingClientRect().top>innerHeight);
 if(scrollY<hero.offsetHeight+80&&!reduced.matches)hero.style.setProperty('--dy',Math.min(20,scrollY*.03)+'px');
}
move();addEventListener('scroll',move,{passive:true});
// Интервью на YouTube: сначала только обложка, сам плеер загружается по нажатию (страница не тяжелеет).
document.addEventListener('click',e=>{
 const b=e.target.closest('.ytLite');if(!b||b.querySelector('iframe'))return;
 const f=document.createElement('iframe');
 f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';
 f.title=b.getAttribute('aria-label');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
 b.append(f);
});
