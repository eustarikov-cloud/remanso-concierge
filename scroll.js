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
      .from('.heroLeader .scene', {opacity: 0, duration: 1.6, ease: 'power2.out'}, 0)
      .from('.heroLeader .portrait', {y: 40, scale: 1.03, opacity: 0, duration: 1.6}, .15)
      // Титр с именем выезжает слева, как в новостях.
      .fromTo('.heroLeader figcaption', {clipPath: 'inset(0% 100% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: .9, ease: 'power3.inOut', clearProps: 'clipPath'}, .9);
    // Портрет на первом экране уходит медленнее страницы.
    gsap.to('.heroLeader .portrait', {yPercent: 5, ease: 'none',
      scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});

    // Услуги: карточки влетают из разных углов в 3D — с поворотом и разгоном,
    // фото внутри «открывается шторкой» с разных сторон, затем проявляется подпись.
    // На компьютере — весь ряд сразу, на телефоне — по рядам сетки в 2 колонки, левая карточка слева, правая справа.
    const corners = [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
    const shutters = ['inset(100% 0% 0% 0%)', 'inset(0% 0% 100% 0%)', 'inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 100%)'];
    // У фото и карточек есть CSS-переходы для наведения; на время анимации их выключаем, иначе GSAP «вязнет».
    const quiet = els => { els.forEach(el => el.style.transition = 'none'); return () => els.forEach(el => el.style.transition = ''); };
    // Карточки стартуют по одной с шагом each, каждая в своём кадре: если запустить весь ряд сразу,
    // браузер десятки раз за кадр пересчитывает стили, и прокрутка дёргается.
    const oneByOne = (els, each, start, fromEdges) => els.forEach((el, k) =>
      gsap.delayedCall((fromEdges ? Math.min(k, els.length - 1 - k) : k) * each + (fromEdges && k > els.length / 2 ? each / 2 : 0), () => { if (el.isConnected) start(el, k); }));
    const flyIn = (cards, idx) => oneByOne(cards, .08, el => {
      const i = idx(el), img = el.querySelector('img');
      const tl = gsap.timeline({onComplete: quiet([el, img])});
      tl.fromTo(el, {
        x: narrow ? (i % 2 ? 1 : -1) * 120 : corners[i][0] * (160 + i * 14),
        y: narrow ? 90 + (i % 3) * 30 : corners[i][1] * 190,
        rotation: narrow ? (i % 2 ? 9 : -9) : corners[i][0] * (10 + i % 3 * 4),
        rotationY: narrow ? (i % 2 ? -50 : 50) : corners[i][0] * -55,
        rotationX: corners[i][1] * 25,
        scale: .7, opacity: 0, transformPerspective: 1300, transformOrigin: '50% 50%'
      }, {x: 0, y: 0, rotation: 0, rotationY: 0, rotationX: 0, scale: 1, opacity: 1, duration: 1.5, ease: 'expo.out', clearProps: 'transform,opacity'})
      .fromTo(img, {clipPath: shutters[i % 4], scale: 1.45},
        {clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath,transform'}, '<.05')
      .fromTo(el.querySelector('.caption'), {y: 30, opacity: 0}, {y: 0, opacity: 1, duration: .9, ease: 'power3.out', clearProps: 'transform,opacity'}, '<.7')
      .fromTo(el.querySelector('.edition'), {opacity: 0}, {opacity: 1, duration: .6, clearProps: 'opacity'}, '<.1');
    }, !narrow);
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
    // Колонки считаем в своей группе стран (Латинская Америка или Карибы).
    const place = el => { const g = el.parentElement, n = getComputedStyle(g).gridTemplateColumns.split(' ').length; return [[...g.children].indexOf(el) % n, n]; };
    gsap.set(geoCards, {opacity: 0});
    ST.batch(geoCards, {start: 'top 92%', once: true, onEnter: els => {
      oneByOne(els, .07, el => {
        const [c, n] = place(el), img = el.querySelector('img');
        gsap.timeline({onComplete: quiet([el, img])})
          .fromTo(el, {
            rotationY: c < n / 2 ? 70 : -70, x: (c - (n - 1) / 2) * (narrow ? 50 : 30), y: narrow ? 70 : 110, z: -300, scale: .8, opacity: 0,
            transformPerspective: 1100, transformOrigin: c < n / 2 ? '0% 50%' : '100% 50%'
          }, {rotationY: 0, x: 0, y: 0, z: 0, scale: 1, opacity: 1, duration: 1.4, ease: 'expo.out', clearProps: 'transform,opacity'})
          .fromTo(img, {scale: 1.5}, {scale: 1, duration: 1.9, ease: 'expo.out', clearProps: 'transform'}, '<')
          .fromTo(el.querySelector('.geoText'), {y: 24, opacity: 0}, {y: 0, opacity: 1, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity'}, '<.45');
      });
    }});

    // Программы: карточки стран «выпадают» сверху — раскрываются, как карты, каждая со своим наклоном.
    // При смене вкладки (ВНЖ / инвестиции / гражданство) новые карточки выпадают так же.
    const tilt = [-5, 4, -3, 5, -4, 3];
    let dropped = false;
    const dropCards = () => {
      const cards = gsap.utils.toArray('#countries .countryCard');
      gsap.set(cards, {opacity: 0});
      oneByOne(cards, .085, (el, i) => {
        el.style.transition = 'none';
        gsap.fromTo(el,
          {y: narrow ? -40 : -90, rotationX: -80, rotation: tilt[i % 6], opacity: 0, transformPerspective: 1200, transformOrigin: '50% 0%'},
          {y: 0, rotationX: 0, rotation: 0, opacity: 1, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity', onComplete: () => el.style.transition = ''});
        gsap.fromTo(el.querySelector('.placeImage'), {scale: 1.4}, {scale: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform'});
        gsap.fromTo(el.querySelectorAll('.nation, .amount'), {y: 18, opacity: 0}, {y: 0, opacity: 1, duration: .9, ease: 'power3.out', stagger: .06, delay: .25, clearProps: 'transform,opacity'});
      });
    };
    gsap.set('#countries .countryCard', {opacity: 0});
    ST.create({trigger: '#countries', start: 'top 85%', once: true, onEnter: () => { dropped = true; dropCards(); }});
    const onProgramsDrawn = () => dropped ? dropCards() : gsap.set('#countries .countryCard', {opacity: 0});
    document.addEventListener('programs:drawn', onProgramsDrawn);

    // Подписи и заголовки разделов поднимаются, когда доходят до экрана.
    gsap.utils.toArray('.fanHead > *, main .block .over, main .block h2, .split > button, .lead > button, .estateHead > *, .estateFilters, .cbiHead, .rules, footer h2, footer .over, .philHead > *, .philEnd > *, .howLead, .fdText > p, .fdEnd > p, .fdSignature cite').forEach(el =>
      gsap.from(el, {y: rise, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 90%', once: true}}));

    // Подпись основателя проступает слева направо, как будто её пишут.
    gsap.utils.toArray('.fdSignature img').forEach(el =>
      gsap.fromTo(el, {clipPath: 'inset(-5% 100% -5% 0%)'}, {clipPath: 'inset(-5% 0% -5% 0%)', duration: 1.9, ease: 'power2.inOut', clearProps: 'clipPath', scrollTrigger: {trigger: el, start: 'top 88%', once: true}}));

    // Карточки появляются группами, по рядам.
    ST.batch('#categories .direction, .steps li, .whyList > div, #questions details, .taskGrid li, .legalGrid li, .legalSteps li, .cbiList li, .lifeGrid > div, .lifeCities li, .teamGrid > *', {
      start: 'top 92%', once: true,
      onEnter: els => gsap.from(els, {y: rise, opacity: 0, stagger: .07, duration: .9, ease: 'power3.out', overwrite: true})
    });

    // «Капитал и бизнес»: карточки поднимаются из-под линии, как панели, номер прорисовывается,
    // вопрос клиента, текст и итог выезжают по очереди, золотая черта итога растягивается слева направо.
    const glCards = gsap.utils.toArray('#globalCases .globalCard');
    gsap.set(glCards, {opacity: 0});
    ST.batch(glCards, {start: 'top 90%', once: true, onEnter: els => oneByOne(els, .12, el => {
      gsap.timeline({onComplete: quiet([el])})
        .fromTo(el, {rotationX: -75, y: narrow ? 60 : 120, z: -200, opacity: 0, transformPerspective: 1200, transformOrigin: '50% 100%'},
          {rotationX: 0, y: 0, z: 0, opacity: 1, duration: 1.3, ease: 'expo.out', clearProps: 'transform,opacity'})
        .fromTo(el.querySelector('.gTop'), {yPercent: 100, opacity: 0}, {yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', clearProps: 'transform,opacity'}, '<.15')
        .fromTo(el.querySelectorAll('strong, q, .gText'), {y: 22, opacity: 0}, {y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .04, clearProps: 'transform,opacity'}, '<.1')
        .fromTo(el.querySelector('.gResult'), {clipPath: 'inset(0% 100% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.inOut', clearProps: 'clipPath'}, '<.3');
    })});

    // Страны: заголовок появляется так же, как в остальных блоках.
    gsap.utils.toArray('.globeHead > *').forEach(el =>
      gsap.from(el, {y: rise, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 90%', once: true}}));

    // Тёмный лист недвижимости убран (правки 20.12.2026): раздел стоит на общем фоне без отдельной анимации.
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

  // Прямая ссылка на раздел (…/#prices): первый пересчёт анимаций обрывает плавный переход браузера,
  // поэтому, пока человек сам не начал листать, после загрузки встаём на раздел сразу.
  const section = location.hash.length > 1 && location.hash !== '#medicine' && document.getElementById(location.hash.slice(1));
  if (section) {
    let free = true;
    const stop = () => { free = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => removeEventListener(t, stop)); ST.removeEventListener('refresh', land); };
    const land = () => { if (free) section.scrollIntoView({behavior: 'instant'}); };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, stop, {passive: true}));
    ST.addEventListener('refresh', land);
    addEventListener('load', () => { land(); setTimeout(() => { land(); stop(); }, 900); });
  }

  // Когда меняется высота страницы (открыли клиники, показали ещё кейсы), точки срабатывания пересчитываются.
  let timer;
  // Во время прокрутки пересчёт откладываем: он обрывает плавное движение к разделу и даёт рывок.
  let moved = 0;
  addEventListener('scroll', () => { moved = performance.now(); }, {passive: true});
  const refresh = () => { if (performance.now() - moved < 140 || window.goTo?.stop || window.smoothSwap?.current) timer = setTimeout(refresh, 100); else ST.refresh(); };
  new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(refresh, 200); }).observe(document.body);
})();
