// Страны: сетка карточек с фото, карточки появляются по очереди при прокрутке (scroll.js).
// Нажатие на страну открывает окно: программы ВНЖ, объекты и клиники в этой стране.
(() => {
  // Код, название в данных сайта (на русском), подпись рукописным шрифтом, фото.
  // Группа: la — Латинская Америка, cb — Карибский бассейн. Перу — направление путешествий (Remanso Travel).
  const geo = byCountry([
    ['br', 'Бразилия', 'Brasil', 'la'], ['ar', 'Аргентина', 'Argentina', 'la'], ['uy', 'Уругвай', 'Uruguay', 'la'],
    ['py', 'Парагвай', 'Paraguay', 'la'], ['cl', 'Чили', 'Chile', 'la'], ['pa', 'Панама', 'Panamá', 'la'],
    ['cr', 'Коста-Рика', 'Costa Rica', 'la'], ['mx', 'Мексика', 'México', 'la'], ['co', 'Колумбия', 'Colombia', 'la'],
    ['pe', 'Перу', 'Perú', 'la'],
    ['do', 'Доминиканская Республика', 'Rep. Dominicana', 'cb'], ['gd', 'Гренада', 'Grenada', 'cb', 'img/po/re-gdlasagesse-1.webp'],
    ['tt', 'Тринидад и Тобаго', 'Trinidad & Tobago', 'cb'], ['kn', 'Сент-Китс и Невис', 'St Kitts & Nevis', 'cb', 'img/cbi/kn-600.webp'],
    ['ag', 'Антигуа и Барбуда', 'Antigua', 'cb', 'img/cbi/ag-600.webp'], ['dm', 'Доминика', 'Dominica', 'cb', 'img/cbi/dm-600.webp'],
    ['lc', 'Сент-Люсия', 'Saint Lucia', 'cb', 'img/cbi/lc-600.webp']
  ], c => c[1]).map(([code, ru, script, group, photo]) => ({code, ru, script, group, photo: photo || 'img/places/' + code + '.webp', name: tr(ru)}));
  // Карибские страны с гражданством за инвестиции и страны путешествий
  const cbi = ['kn', 'gd', 'dm', 'ag', 'lc'], travel = ['pe'];

  const programsIn = c => programs.flatMap((tab, t) => tab.rows.filter(r => r[0] === c.code).map(r => [t, tr(r[2])]));
  const propsIn = c => props.filter(p => p.country === c.ru);
  const clinicsIn = c => clinicSummary.find(x => x.country === c.ru);

  // Окно страны: что у нас есть в этой стране и кнопка к менеджеру.
  window.geoDetails = code => {
    const c = geo.find(x => x.code === code);
    const progs = programsIn(c), objects = propsIn(c), clinic = clinicsIn(c);
    let rows = '';
    if (progs.length) rows += '<button data-goto="prices:' + progs[0][0] + '">' + html(T.geoPrograms) + '<small>' + html(unique(progs.map(x => x[1])).join(' · ')) + '</small></button>';
    if (objects.length) rows += '<button data-goto="realty:' + html(c.ru) + '">' + html(T.geoRealty) + '<small>' + objects.length + '</small></button>';
    if (cbi.includes(c.code)) rows += '<button data-goto="prices:2">' + html(T.cbiTitle) + '<small>' + html(T.geoCbi) + '</small></button>';
    if (travel.includes(c.code)) rows += '<a href="https://remanso.travel/" target="_blank" rel="noopener">' + html(T.travelSite) + ' ↗</a>';
    const body = '<figure class="geoPhoto"><img alt="" src="' + c.photo + '"><figcaption>' + html(c.script) + '</figcaption></figure>' +
      (rows ? '<div class="lines geoRows">' + rows + '</div>' : '') +
      // Медицина: направления и клиники страны подгружаются из каталога; где клиник нет — подбор через менеджера.
      '<section class="geoMed"><h3>' + html(T.geoMedTitle) + '</h3>' +
      (clinic ? '<div class="geoMedBody" data-country="' + html(c.ru) + '"><p class="hint">' + html(T.medLoading) + '</p></div>' : p(T.geoMedNone)) +
      '<div class="geoMedActions"><button class="text" data-contact="' + html(T.geoMedTitle + ' — ' + c.name) + '">' + html(T.medCta) + arrow + '</button>' +
      (clinic && clinic.clinics > 3 ? '<button class="text" data-allclinics="' + html(c.ru) + '">' + html(T.geoMedAll) + ' (' + clinic.clinics + ') ' + arrow + '</button>' : '') + '</div></section>' +
      '<p class="hint">' + html(T.managerNote) + '</p>' + action(T.toManager, T.geoTopic.replace('{country}', c.name));
    if (clinic) setTimeout(() => fillMed(c.ru));
    return {title: c.name, body};
  };
  function fillMed(country) {
    const box = $('.geoMedBody[data-country="' + CSS.escape(country) + '"]');
    if (!box || !window.clinicPreview) return;
    clinicPreview(country).then(({dirs, top}) => {
      if (!box.isConnected) return;
      box.innerHTML = (dirs.length ? '<div class="geoMedDirs">' + dirs.map(d => '<span>' + html(d) + '</span>').join('') + '</div>' : '') +
        (top.length ? '<ul class="geoMedList">' + top.map(x => '<li><b>' + html(x.name) + '</b><small>' + html(x.city) + '</small></li>').join('') + '</ul>' : '');
      if (window.gsap && !reduced.matches) gsap.from(box.querySelectorAll('.geoMedDirs span, .geoMedList li'), {y: 14, opacity: 0, duration: .6, ease: 'power3.out', stagger: .04, clearProps: 'transform,opacity'});
    }).catch(() => { if (box.isConnected) box.innerHTML = ''; });
  }

  // Переход из окна страны к разделу, уже отфильтрованному по этой стране.
  document.addEventListener('click', e => {
    const all = e.target.closest('[data-allclinics]');
    if (all) return openMedicine(all.dataset.allclinics);
    const b = e.target.closest('[data-goto]'); if (!b) return;
    const [where, value] = b.dataset.goto.split(':');
    $('#close').click();
    const target = $('#' + where);
    if (where === 'prices') $('#programTabs').children[Number(value)]?.click();
    if (where === 'realty') $('#reCountry button[data-value="' + CSS.escape(value) + '"]')?.click();
    if (where === 'medicine') {
      const i = clinicSummary.findIndex(x => x.country === value);
      const card = $('#medCountries [data-nation="' + i + '"]');
      if (card && card.getAttribute('aria-expanded') !== 'true') card.click();
    }
    setTimeout(() => goTo(target), 220);
  });

  // Карточка страны: фото, название, подпись и что у нас там есть.
  const card = c => {
    const has = [programsIn(c).length || cbi.includes(c.code), propsIn(c).length, clinicsIn(c), travel.includes(c.code)];
    const tags = T.geoTags.filter((_, i) => has[i]).map(t => '<span>' + html(t) + '</span>').join('');
    return '<button class="geoCard" role="listitem" data-country="' + c.code + '" aria-haspopup="dialog">' +
      '<img alt="" loading="lazy" decoding="async" src="' + c.photo + '">' +
      '<span class="geoText"><b>' + html(c.name) + '</b><em class="script" aria-hidden="true">' + html(c.script) + '</em>' +
      (tags ? '<small>' + tags + '</small>' : '') + '</span></button>';
  };
  $('#geoGrid').innerHTML = ['la', 'cb'].map((g, i) => '<div class="geoSet ' + g + '"><p class="geoGroup">' + html(T.geoGroups[i]) + '</p><div class="geoSetGrid">' + geo.filter(c => c.group === g).map(card).join('') + '</div></div>').join('');
  $('#geoGrid').onclick = e => { const b = e.target.closest('[data-country]'); if (b) show('country', b.dataset.country); };
})();
