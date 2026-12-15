// Анимации при прокрутке на GSAP ScrollTrigger (https://gsap.com/docs/v3/Plugins/ScrollTrigger/).
// Без GSAP или при «уменьшить движение» в системе страница остаётся статичной и полностью читается.
(() => {
  const gsap = window.gsap, ST = window.ScrollTrigger;
  if (!gsap || !ST) return;
  gsap.registerPlugin(ST);
  const mm = gsap.matchMedia();

  mm.add({motion: '(prefers-reduced-motion: no-preference)', narrow: '(max-width: 850px)'}, ({conditions: {motion, narrow}}) => {
    if (!motion) return;
    const rise = narrow ? 26 : 44;

    // Первый экран: строки заголовка, позиционирование, текст, кнопки.
    gsap.timeline({defaults: {ease: 'expo.out', duration: 1.1}})
      .from('.intro h1 > span', {yPercent: 60, opacity: 0, stagger: .12, duration: 1.3})
      .from('.heroSub, .heroLead, .heroActions, .trust', {y: 22, opacity: 0, stagger: .08}, '<.3')
      .from('.heroLeader', {y: 40, scale: 1.04, opacity: 0, duration: 1.8}, '<-.5');
    // Портрет на первом экране уходит медленнее страницы.
    gsap.to('.heroLeader img', {yPercent: 8, ease: 'none',
      scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});

    // Услуги: карточки влетают из разных углов в 3D — с поворотом, размытием и разгоном,
    // фото внутри «открывается шторкой» с разных сторон, затем проявляется подпись.
    // На компьютере — весь ряд сразу, на телефоне — по рядам сетки в 2 колонки, левая карточка слева, правая справа.
    const corners = [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
    const shutters = ['inset(100% 0% 0% 0%)', 'inset(0% 0% 100% 0%)', 'inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 100%)'];
    // У фото и карточек есть CSS-переходы для наведения; на время анимации их выключаем, иначе GSAP «вязнет».
    const quiet = els => { els.forEach(el => el.style.transition = 'none'); return () => els.forEach(el => el.style.transition = ''); };
    const flyIn = (cards, idx) => {
      const tl = gsap.timeline({onComplete: quiet([...cards, ...cards.map(c => c.querySelector('img'))])});
      tl.fromTo(cards, {
        x: (k, el) => (narrow ? (idx(el) % 2 ? 1 : -1) * 120 : corners[idx(el)][0] * (160 + idx(el) * 14)),
        y: (k, el) => (narrow ? 90 + (idx(el) % 3) * 30 : corners[idx(el)][1] * 190),
        rotation: (k, el) => (narrow ? (idx(el) % 2 ? 9 : -9) : corners[idx(el)][0] * (10 + idx(el) % 3 * 4)),
        rotationY: (k, el) => (narrow ? (idx(el) % 2 ? -50 : 50) : corners[idx(el)][0] * -55),
        rotationX: (k, el) => corners[idx(el)][1] * 25,
        scale: .7, opacity: 0, filter: narrow ? 'none' : 'blur(10px)', transformPerspective: 1300, transformOrigin: '50% 50%'
      }, {x: 0, y: 0, rotation: 0, rotationY: 0, rotationX: 0, scale: 1, opacity: 1, filter: 'blur(0px)',
        duration: 1.5, ease: 'expo.out', stagger: {each: .08, from: narrow ? 'start' : 'edges'}, clearProps: 'transform,opacity,filter'})
      .fromTo(cards.map(c => c.querySelector('img')), {clipPath: (k, el) => shutters[idx(el.closest('.scard')) % 4], scale: 1.45},
        {clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.6, ease: 'expo.inOut', stagger: {each: .08, from: narrow ? 'start' : 'edges'}, clearProps: 'clipPath,transform'}, '<.05')
      .fromTo(cards.map(c => c.querySelector('.caption')), {y: 30, opacity: 0}, {y: 0, opacity: 1, duration: .9, ease: 'power3.out', stagger: .06, clearProps: 'transform,opacity'}, '<.7')
      .fromTo(cards.map(c => c.querySelector('.edition')), {opacity: 0}, {opacity: 1, duration: .6, stagger: .05, clearProps: 'opacity'}, '<.1');
    };
    const svcCards = gsap.utils.toArray('.svcRow .scard');
    const svcIdx = el => svcCards.indexOf(el);
    gsap.set(svcCards, {opacity: 0});
    if (narrow) ST.batch(svcCards, {start: 'top 92%', once: true, onEnter: els => flyIn(els, svcIdx)});
    else ST.create({trigger: '.svcRow', start: 'top 80%', once: true, onEnter: () => flyIn(svcCards, svcIdx)});

    // Теория пяти флагов: древки вырастают снизу, полотнища разворачиваются от древка, следом текст.
    gsap.timeline({scrollTrigger: {trigger: '.flags', start: 'top 78%', once: true}})
      .from('.flags li', {'--pole': 0, duration: 1.1, ease: 'expo.out', stagger: .12})
      .from('.flags .cloth', {scaleX: 0, skewY: -8, transformOrigin: '0% 50%', duration: 1, ease: 'expo.out', stagger: .12, clearProps: 'transform'}, '<.25')
      .from('.flags h3, .flags p', {y: 18, opacity: 0, duration: .8, ease: 'power3.out', stagger: .06, clearProps: 'transform,opacity'}, '<.2');

    // Страны: карточки переворачиваются из глубины — левые слева, правые справа, фото приближается,
    // название и подпись от руки выезжают следом.
    const geoCards = gsap.utils.toArray('#geoGrid .geoCard');
    const cols = () => getComputedStyle($('#geoGrid')).gridTemplateColumns.split(' ').length;
    gsap.set(geoCards, {opacity: 0});
    ST.batch(geoCards, {start: 'top 92%', once: true, onEnter: els => {
      const n = cols();
      gsap.timeline({onComplete: quiet([...els, ...els.map(el => el.querySelector('img'))])})
        .fromTo(els, {
          rotationY: el => { const c = geoCards.indexOf(el) % n; return c < n / 2 ? 70 : -70; },
          x: el => { const c = geoCards.indexOf(el) % n; return (c - (n - 1) / 2) * (narrow ? 50 : 30); },
          y: narrow ? 70 : 110, z: -300, scale: .8, opacity: 0, transformPerspective: 1100, transformOrigin: el => (geoCards.indexOf(el) % n < n / 2 ? '0% 50%' : '100% 50%')
        }, {rotationY: 0, x: 0, y: 0, z: 0, scale: 1, opacity: 1, duration: 1.4, ease: 'expo.out', stagger: .07, clearProps: 'transform,opacity'})
        .fromTo(els.map(el => el.querySelector('img')), {scale: 1.5}, {scale: 1, duration: 1.9, ease: 'expo.out', stagger: .07, clearProps: 'transform'}, '<')
        .fromTo(els.flatMap(el => [...el.querySelectorAll('.geoText > *')]), {y: 24, opacity: 0}, {y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .03, clearProps: 'transform,opacity'}, '<.45');
    }});

    // Программы: карточки стран «выпадают» сверху — раскрываются, как карты, каждая со своим наклоном.
    // При смене вкладки (ВНЖ / инвестиции / гражданство) новые карточки выпадают так же.
    const tilt = [-5, 4, -3, 5, -4, 3];
    let dropped = false;
    const dropCards = () => {
      const cards = gsap.utils.toArray('#countries .countryCard');
      cards.forEach(c => c.style.transition = 'none');
      gsap.fromTo(cards,
        {y: narrow ? -40 : -90, rotationX: -80, rotation: i => tilt[i % 6], opacity: 0, transformPerspective: 1200, transformOrigin: '50% 0%'},
        {y: 0, rotationX: 0, rotation: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: {each: .085, from: 'start'},
          clearProps: 'transform,opacity', onComplete: () => cards.forEach(c => c.style.transition = '')});
      gsap.fromTo('#countries .placeImage', {scale: 1.4}, {scale: 1, duration: 1.8, ease: 'expo.out', stagger: .085, clearProps: 'transform'});
      gsap.fromTo('#countries .nation, #countries .unit, #countries .amount, #countries .captionLine, #countries .countryMore',
        {y: 18, opacity: 0}, {y: 0, opacity: 1, duration: .9, ease: 'power3.out', stagger: .025, delay: .25, clearProps: 'transform,opacity'});
    };
    gsap.set('#countries .countryCard', {opacity: 0});
    ST.create({trigger: '#countries', start: 'top 85%', once: true, onEnter: () => { dropped = true; dropCards(); }});
    const onProgramsDrawn = () => dropped ? dropCards() : gsap.set('#countries .countryCard', {opacity: 0});
    document.addEventListener('programs:drawn', onProgramsDrawn);

    // Подписи и заголовки разделов поднимаются, когда доходят до экрана.
    gsap.utils.toArray('.fanHead > *, main .block .over, main .block h2, .split > button, .lead > button, .estateHead > *, .estateFilters, .caribbean, .rules, footer h2, footer .over, .philHead > *, .philEnd > *, .howLead, .fdText > p, .fdEnd').forEach(el =>
      gsap.from(el, {y: rise, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 90%', once: true}}));

    // Карточки появляются группами, по рядам.
    ST.batch('#categories .direction, .steps article, .whyList > div, #questions details, #cases .lines > *', {
      start: 'top 92%', once: true,
      onEnter: els => gsap.from(els, {y: rise, opacity: 0, stagger: .07, duration: .9, ease: 'power3.out', overwrite: true})
    });

    // «Капитал и бизнес»: карточки поднимаются из-под линии, как панели, номер прорисовывается,
    // вопрос клиента, текст и итог выезжают по очереди, золотая черта итога растягивается слева направо.
    const glCards = gsap.utils.toArray('#globalCases .globalCard');
    gsap.set(glCards, {opacity: 0});
    ST.batch(glCards, {start: 'top 90%', once: true, onEnter: els => {
      gsap.timeline({onComplete: quiet(els)})
        .fromTo(els, {rotationX: -75, y: narrow ? 60 : 120, z: -200, opacity: 0, transformPerspective: 1200, transformOrigin: '50% 100%'},
          {rotationX: 0, y: 0, z: 0, opacity: 1, duration: 1.3, ease: 'expo.out', stagger: .12, clearProps: 'transform,opacity'})
        .fromTo(els.map(el => el.querySelector('.gNum')), {yPercent: 100, opacity: 0}, {yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .12, clearProps: 'transform,opacity'}, '<.15')
        .fromTo(els.flatMap(el => [...el.querySelectorAll('small, strong, q, .gText')]), {y: 22, opacity: 0}, {y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .04, clearProps: 'transform,opacity'}, '<.1')
        .fromTo(els.map(el => el.querySelector('.gResult')), {clipPath: 'inset(0% 100% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.inOut', stagger: .12, clearProps: 'clipPath'}, '<.3');
    }});

    // Страны: заголовок появляется так же, как в остальных блоках.
    gsap.utils.toArray('.globeHead > *').forEach(el =>
      gsap.from(el, {y: rise, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 90%', once: true}}));

    // Недвижимость, как в PaperDrops: тёмный лист опускается, расправляется и раскрывается во всю ширину.
    gsap.fromTo('#realty .sheet',
      {clipPath: narrow ? 'inset(0% 5% 0% 5% round 26px)' : 'inset(0% 10% 0% 10% round 40px)', rotationX: narrow ? 10 : 18, y: narrow ? 60 : 140, scale: .97, transformPerspective: 1500, transformOrigin: '50% 0%'},
      {clipPath: 'inset(0% 0% 0% 0% round 0px)', rotationX: 0, y: 0, scale: 1, ease: 'none',
        scrollTrigger: {trigger: '#realty', start: 'top 98%', end: 'top 8%', scrub: .7}});
    // Объекты и страны появляются по очереди, как в Queued Scroll Reveal от Osmo: карточки, которые
    // одновременно доехали до экрана, встают в очередь и проявляются одна за другой.
    // Если прокрутить обратно вверх, карточка снова прячется и при возвращении появится заново.
    const queue = [];
    let busy = false;
    const hide = el => gsap.set(el, {autoAlpha: 0, y: narrow ? 36 : 60, scale: .94});
    function reveal(el) {
      el.dataset.shown = '1';
      const offscreen = el.getBoundingClientRect().bottom < 0;
      gsap.to(el, {autoAlpha: 1, y: 0, scale: 1, duration: offscreen ? 0 : 1.1, ease: 'expo.out', overwrite: true, clearProps: 'transform'});
      gsap.fromTo(el.querySelector('img'), {scale: 1.25}, {scale: 1, duration: offscreen ? 0 : 1.6, ease: 'expo.out', clearProps: 'transform'});
      return offscreen;
    }
    function next() {
      const el = queue.shift();
      if (!el) { busy = false; return; }
      busy = true;
      if (!el.isConnected || el.dataset.shown) return next();
      if (reveal(el)) return next();
      gsap.delayedCall(narrow ? .14 : .11, next);
    }
    function enqueue(el) {
      if (el.dataset.shown || queue.includes(el)) return;
      queue.push(el);
      if (!busy) next();
    }
    // Следим через IntersectionObserver, а не ScrollTrigger: он видит реальное положение карточки,
    // даже пока лист недвижимости ещё наклонён и сдвинут эффектом появления.
    const seen = new IntersectionObserver(entries => entries.forEach(({target: el, isIntersecting, boundingClientRect: box, rootBounds}) => {
      if (isIntersecting) enqueue(el);
      else if (rootBounds && box.top > rootBounds.bottom && el.dataset.shown) {
        // Карточка ушла вниз за экран (прокрутили вверх): прячем, при возвращении появится снова.
        delete el.dataset.shown; gsap.killTweensOf(el); hide(el);
      }
    }), {rootMargin: '0px 0px -6% 0px'});
    const CARDS = '#listings .property';
    const watch = sel => gsap.utils.toArray(sel).forEach(el => { hide(el); seen.observe(el); });
    // После смены фильтра заново следим только за новыми карточками объектов.
    const watchListings = () => watch('#listings .property');
    watch(CARDS);
    document.addEventListener('listings:drawn', watchListings);

    return () => {
      document.removeEventListener('listings:drawn', watchListings);
      document.removeEventListener('programs:drawn', onProgramsDrawn);
      seen.disconnect();
      gsap.set([CARDS, '.svcRow .scard', '#geoGrid .geoCard', '#globalCases .globalCard'].join(','), {clearProps: 'all'});
    };
  });

  // Когда меняется высота страницы (открыли клиники, показали ещё кейсы), точки срабатывания пересчитываются.
  let timer;
  new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(() => ST.refresh(), 200); }).observe(document.body);
})();
