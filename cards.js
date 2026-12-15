// Галерея «Все услуги» и лёгкий наклон фото под курсором.
(() => {
  const gallery = $('#categories');
  const number = i => String(i + 1).padStart(2,'0');
  const openIcon = '<span class="openIcon" aria-hidden="true">'+arrow+'</span>';
  // Фото и версия кэша — svcPic в app.js; порядок направлений — DIRS там же.
  // У «Финансов» для карточки свой файл (сейчас тот же кадр: банк, хранилище, подпись договора).
  const svc = name => svcPic(name === 'finance' ? 'finance-card' : name, '(max-width:650px) 50vw, 380px');

  // Девять услуг в один ряд: все видны сразу, без листания. Появление карточек — в scroll.js.
  const row = $('.svcRow');
  DIRS.forEach(([img], i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'scard';
    card.dataset.i = i;
    card.setAttribute('aria-label', T.fan[i] + '. ' + T.fanTag[i]);
    card.innerHTML = '<span class="print"><img alt="" draggable="false" decoding="async" loading="lazy" '+svc(img)+'>'+
      '<span class="edition" aria-hidden="true">'+number(i)+'</span>'+
      '<span class="caption">'+html(T.fan[i])+'<svg class="go" aria-hidden="true"><use href="#arr"/></svg>'+
      '<span class="tag">'+html(T.fanTag[i])+'</span></span></span>';
    // На телефоне карточка сначала «откликается» (увеличивается), и только потом открывается.
    card.onpointerdown = e => { if (e.pointerType !== 'mouse') card.classList.add('pressed'); };
    card.onpointercancel = () => card.classList.remove('pressed');
    card.onclick = () => {
      if (!card.classList.contains('pressed') || reduced.matches) { card.classList.remove('pressed'); return open(i); }
      setTimeout(() => { card.classList.remove('pressed'); open(i); }, 220);
    };
    row.append(card);
  });
  const open = i => show('direction', i);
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
