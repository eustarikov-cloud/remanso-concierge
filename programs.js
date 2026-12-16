// Суммы и подписи на русском. Для других языков подписи переводятся словарём L.dict в i18n/*.js.
const countriesByCode={ar:'Аргентина',br:'Бразилия',uy:'Уругвай',py:'Парагвай',cr:'Коста-Рика',cl:'Чили',pa:'Панама'};
const val=v=>{const t=tr(v);return t!==v?t:v.replace(/^от /,T.from+' ')};
const programs=[
 {title:T.tab1,unit:T.priceGuide,rows:[
   ['ar','от $2 800','Сопровождение',[['Доход в месяц','от $2 000']]],
   ['br','от $4 500','Временное проживание',[['Доход в месяц','от $1 500'],['Вариант с депозитом','от $18 000']]],
   ['uy','от $3 900','Постоянное проживание',[['Доход на человека','от $1 500']]],
   ['py','от $5 300','Временное проживание',[['Срок ВНЖ','2 года']]],
   ['cr','от $4 900','Временное проживание',[['Доход в месяц','от $2 500'],['Вариант с депозитом','от $60 000']]],
   ['cl','от $2 500','Основной заявитель',[['За иждивенца','от $1 200'],['Пассивный доход в месяц','от $1 000']]]
 ]},
 {title:T.tab2,unit:T.investAmount,rows:[
   ['pa','от $100 000','Восстановление лесов',[['Недвижимость, Friendly Nations','от $200 000'],['Qualified Investor','от $300 000'],['Депозит или акции','от $500 000']]],
   ['py','от $150 000','Туристические проекты',[['Ценные бумаги','от $200 000'],['Жильё','от $200 000']]],
   ['br','от $140 000','Северные штаты',[['Другие регионы','от $200 000'],['Рассмотрение','2–4 месяца']]],
   ['cr','от $100 000','Восстановление лесов',[['Земля и недвижимость','от $150 000'],['Акции или бизнес','от $150 000']]],
   ['uy','от $100 000','Постоянное проживание',[['Налоговое резидентство','от $2 100 000']]],
   ['cl','от $500 000','Инвестиции в бизнес',[]]
 ]},
 {title:T.tab3,unit:T.residenceTerm,rows:[
   ['ar','2 года','Натурализация',[['Проживание','24 месяца']]],
   ['uy','от 3 лет','Семейный заявитель',[['Другие основания','5 лет']]],
   ['br','от 1 года','При льготном основании',[['Общий срок','4 года']]],
   ['cr','7 лет','Натурализация',[]],
   ['cl','2–5 лет','Зависит от основания',[['Общий срок','5 лет']]]
 ]}
];
for(const tab of programs)tab.rows=byCountry(tab.rows,r=>countriesByCode[r[0]]);

function countryDetails(id) {
  const [tab, index]=id.split('-').map(Number), program=programs[tab];
  const [code,value,caption,items]=program.rows[index],title=tr(countriesByCode[code]);
  const rows=[[program.unit,value],...items].map(([label,num])=>
    '<div><span>'+html(tr(label))+'</span><b>'+html(val(num))+'</b></div>').join('');
  return {title,body:'<div class="over">'+html(program.title)+'</div>'+p(tr(caption))+
    '<div class="programData">'+rows+'</div>'+
    '<h4 class="progHead">'+html(T.progIncludes)+'</h4><ul class="progSteps">'+T.progSteps.map(s=>'<li>'+html(s)+'</li>').join('')+'</ul>'+
    action(T.toManager,title+' — '+program.title)};
}

(() => {
  const tabs=all('#programTabs button'), panel=$('#countries');
  const tabBar=$('#programTabs');
  function indicator(){
    const tab=tabBar.querySelector('[aria-selected="true"]');
    tabBar.style.setProperty('--tab-x',tab.offsetLeft+'px');
    tabBar.style.setProperty('--tab-width',tab.offsetWidth+'px');
  }
  const money = value => html(value).replaceAll(' ','&nbsp;');
  // Keep the final number in the accessibility tree. Only digit reels move.
  function counter(value) {
    const glyphs=[...value].map(ch=>{
      if(!/[0-9]/.test(ch))return money(ch);
      const reel=Array.from({length:7},(_,i)=>(Number(ch)+i+4)%10);
      return '<span class="digit"><span>'+reel.map(n=>'<i>'+n+'</i>').join('')+'</span></span>';
    }).join('');
    return '<strong class="amount"><span class="sr">'+html(value)+'</span><span aria-hidden="true">'+glyphs+'</span></strong>';
  }
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries){
      if(!e.isIntersecting)continue;
      const el=e.target;
      observer.unobserve(el);
      if(!reduced.matches)el.classList.add('counting');
    }
  },{threshold:0,rootMargin:'12px 0px'});
  function choose(tab){
    tabs.forEach((b,i)=>{
      b.setAttribute('aria-selected',String(i===tab));
      b.tabIndex=i===tab?0:-1;
    });
    indicator();
    const section=programs[tab];
    panel.setAttribute('aria-labelledby',tabs[tab].id);
    observer.disconnect();
    panel.innerHTML=section.rows.map(([code,value,caption],i)=>
      '<button class="countryCard" data-program="'+tab+'-'+i+'" style="--order:'+i+'">'+
       '<span class="placeFace"><img class="placeImage" loading="lazy" alt="" src="img/places/'+code+'.webp">'+
       '<span class="nation"><img alt="" src="img/flags/'+code+'.svg">'+html(tr(countriesByCode[code]))+'</span>'+
       '<span class="unit">'+html(section.unit)+'</span>'+counter(val(value))+'</span>'+
       '<span class="captionLine">'+html(tr(caption))+'</span>'+
       '<span class="countryMore">'+html(T.more)+' '+arrow+'</span></button>'
    ).join('');
    for (const card of panel.children)observer.observe(card);
    // Сообщаем анимации прокрутки (scroll.js), что карточки стран нарисованы заново.
    document.dispatchEvent(new CustomEvent('programs:drawn'));
  }
  function switchTab(i){
    if(tabs[i].getAttribute('aria-selected')==='true')return;
    // Если карточки уже ушли под закреплённые вкладки, показываем новые с первой строки; сами вкладки не двигаются.
    const line=$('.programBar').getBoundingClientRect().bottom,hidden=line-panel.getBoundingClientRect().top;
    choose(i);
    if(hidden>30)scrollTo({top:scrollY-hidden,behavior:'instant'});
  }
  tabs.forEach((b,i)=>{
    b.onclick=()=>switchTab(i);
    b.onkeydown=e=>{
      let next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
      if(next===undefined)return;
      e.preventDefault();switchTab(next);tabs[next].focus({preventScroll:true});
    };
  });
  choose(0);
  const sizeObserver=new ResizeObserver(indicator);
  tabs.forEach(b=>sizeObserver.observe(b));
})();

// Карибы: одна карточка, список стран раскрывается по кнопке (анимация GSAP, без неё — просто показ).
(() => {
  const btn=$('.cbiToggle'), panel=$('#cbiPanel');
  if(!btn||!panel)return;
  const gsap=window.gsap, still=()=>!gsap||reduced.matches;
  let closing;
  btn.onclick=()=>{
    closing?.kill();
    const open=btn.getAttribute('aria-expanded')!=='true';
    btn.setAttribute('aria-expanded',String(open));
    if(still()){panel.hidden=!open;return;}
    const cards=panel.querySelectorAll('.cbiCard'), text=panel.querySelector('p');
    gsap.killTweensOf([panel,text,...cards]);
    if(open){
      panel.hidden=false;
      gsap.fromTo(panel,{height:0},{height:'auto',duration:.8,ease:'expo.out',clearProps:'height'});
      gsap.fromTo(text,{y:-10,opacity:0},{y:0,opacity:1,duration:.6,ease:'power3.out',clearProps:'transform,opacity'});
      // Карточки вылетают снизу веером, каждая со своим наклоном, и встают в ряд.
      gsap.fromTo(cards,{y:90,rotation:i=>[-8,6,-5,7,-6][i%5],scale:.86,opacity:0,transformOrigin:'50% 100%'},
        {y:0,rotation:0,scale:1,opacity:1,duration:1.05,ease:'expo.out',stagger:.07,delay:.1,clearProps:'transform,opacity'});
    }else{
      // Закрытие: карточки уходят вниз в обратном порядке, затем список сворачивается.
      closing=gsap.timeline({onComplete:()=>{panel.hidden=true;gsap.set([panel,text,...cards],{clearProps:'all'});}})
        .to(cards,{y:60,rotation:i=>[-6,5,-4,6,-5][i%5],scale:.9,opacity:0,duration:.45,ease:'power2.in',stagger:{each:.05,from:'end'}})
        .to(text,{opacity:0,duration:.25},'<')
        .to(panel,{height:0,duration:.45,ease:'power3.inOut'},'-=.15');
    }
  };
})();
