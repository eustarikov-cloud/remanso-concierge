// Галерея «Все услуги» и лёгкий наклон фото под курсором.
(() => {
  const gallery = $('#categories');
  const number = i => String(i + 1).padStart(2,'0');
  const openIcon = '<span class="openIcon" aria-hidden="true">'+arrow+'</span>';
  // ?v=2 — новые фото услуг (декабрь 2026); номер меняется при замене фото, чтобы браузер не показывал старые из кэша.
  const svc = name => 'srcset="img/svc/s-'+name+'-900.webp?v=7 900w, img/svc/s-'+name+'-1800.webp?v=7 1800w" sizes="(max-width:650px) 50vw, 380px" src="img/svc/s-'+name+'-900.webp?v=7"';

  // Услуги под первым экраном. Фото 2480×3312 лежат в img/hd, на сайт идут версии 900 и 1800 px.
  // Куда ведёт карточка: '#раздел' — прокрутка, 'url' — внешний сайт, 'cat'/'service' — окно услуги.
  const subjects = [
    // Четыре главных направления (как в презентации), затем туры, перелёты, авто и консьерж.
    ['residency', '#prices'], ['medicine', '#medicine'], ['finance', '#global'], ['realty', '#realty'],
    ['travel', 'url', travelUrl], ['jet', 'service', '3-4'], ['car', 'service', '3-0'], ['help', '#help']
  ];
  // Восемь услуг в один ряд: все видны сразу, без листания. Появление карточек — в scroll.js.
  const row = $('.svcRow');
  subjects.forEach(([img, kind], i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'scard';
    card.dataset.i = i;
    card.setAttribute('aria-label', (kind === 'url' ? T.travelSite : T.fan[i]) + (T.fanTag ? '. ' + T.fanTag[i] : ''));
    card.innerHTML = '<span class="print"><img alt="" draggable="false" decoding="async" loading="lazy" '+svc(img)+'>'+
      '<span class="edition" aria-hidden="true">'+number(i)+'</span>'+
      '<span class="caption">'+html(T.fan[i])+'<svg class="go'+(kind==='url'?' external':'')+'" aria-hidden="true"><use href="#arr"/></svg>'+
      (T.fanTag ? '<span class="tag">'+html(T.fanTag[i])+'</span>' : '')+'</span></span>';
    // На телефоне карточка сначала «откликается» (увеличивается), и только потом открывается.
    card.onpointerdown = e => { if (e.pointerType !== 'mouse') card.classList.add('pressed'); };
    card.onpointercancel = () => card.classList.remove('pressed');
    card.onclick = () => {
      if (!card.classList.contains('pressed') || reduced.matches) { card.classList.remove('pressed'); return open(i); }
      setTimeout(() => { card.classList.remove('pressed'); open(i); }, 220);
    };
    row.append(card);
  });
  function open(i) {
    const [, kind, value] = subjects[i];
    if (kind === 'url') return window.open(value, '_blank', 'noopener');
    if (kind === '#medicine') return openMedicine();
    if (kind[0] === '#') { const target = $(kind); target.setAttribute('tabindex', '-1'); target.focus({preventScroll: true}); target.scrollIntoView(); return; }
    show(kind, value);
  }
  const drag = null; // нужен коду наклона фото ниже
  const galleryPics = ['help','events','travel','jet','realty'];
  if (gallery) gallery.innerHTML=data.services.map((category,i)=>
    (i===TRAVEL?'<a class="direction" href="'+travelUrl+'" target="_blank" rel="noopener" aria-label="'+html(category.title+'. '+T.travelSite)+'">':'<button class="direction" data-cat="'+i+'">')+'<span class="tile">'+
    '<img loading="lazy" alt="" '+(galleryPics[i]?svc(galleryPics[i]):'src="img/m/s-'+pics[i]+'.webp"')+'>'+
    '<span class="serial" aria-hidden="true">'+number(i)+'</span>'+openIcon+
    '<span class="label"><strong>'+html(category.title)+'</strong>'+
    '<span class="preview">'+html(i===TRAVEL?T.travelSite+' ↗':category.list.slice(0,2).map(x=>x[0]).join(' · '))+'</span></span></span>'+(i===TRAVEL?'</a>':'</button>')
  ).join('');

  // Наклоняется только слой с фото, кнопки и зоны нажатия остаются на месте.
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  let tracking=null;
  function reset() {
    if(!tracking)return;
    for(const prop of ['--ax','--ay','--light'])tracking.style.removeProperty(prop);
    tracking=null;
  }
  document.addEventListener('pointermove',e=>{
    const card=e.target.closest('.direction');
    if(card!==tracking)reset();
    if(!card||!fine.matches||reduced.matches||drag||e.pointerType!=='mouse')return;
    tracking=card;
    const box=card.getBoundingClientRect();
    const x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height;
    card.style.setProperty('--ay',((x-.5)*6).toFixed(2)+'deg');
    card.style.setProperty('--ax',((.5-y)*5).toFixed(2)+'deg');
    card.style.setProperty('--light',(x*100).toFixed(1)+'%');
  },{passive:true});
  window.addEventListener('blur',reset);
  document.documentElement.addEventListener('pointerleave',reset);
  reduced.addEventListener('change',reset);
})();
