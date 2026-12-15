// Страны: сетка карточек с фото, карточки появляются по очереди при прокрутке (scroll.js).
// Нажатие на страну открывает окно: программы ВНЖ, объекты и клиники в этой стране.
(() => {
  // Код, название в данных сайта (на русском), подпись рукописным шрифтом, фото.
  const geo = [
    ['br', 'Бразилия', 'Brasil'], ['ar', 'Аргентина', 'Argentina'], ['uy', 'Уругвай', 'Uruguay'],
    ['py', 'Парагвай', 'Paraguay'], ['cl', 'Чили', 'Chile'], ['pa', 'Панама', 'Panamá'],
    ['cr', 'Коста-Рика', 'Costa Rica'], ['mx', 'Мексика', 'México'], ['co', 'Колумбия', 'Colombia'],
    ['do', 'Доминиканская Республика', 'Rep. Dominicana'], ['ec', 'Эквадор', 'Ecuador'], ['sv', 'Сальвадор', 'El Salvador'],
    ['gd', 'Гренада', 'Grenada', 'img/po/re-gdlasagesse-1.webp'], ['ae', 'ОАЭ', 'Emirates', 'img/po/re-aeicebeach-1.webp']
  ].map(([code, ru, script, photo]) => ({code, ru, script, photo: photo || 'img/places/' + code + '.webp', name: tr(ru)}));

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
    if (clinic) rows += '<button data-goto="medicine:' + html(c.ru) + '">' + html(T.geoClinics) + '<small>' + clinic.clinics + '</small></button>';
    const body = '<figure class="geoPhoto"><img alt="" src="' + c.photo + '"><figcaption>' + html(c.script) + '</figcaption></figure>' +
      (rows ? '<div class="lines geoRows">' + rows + '</div>' : p(T.geoEmpty)) +
      '<p class="hint">' + html(T.managerNote) + '</p>' + action(T.toManager, T.geoTopic.replace('{country}', c.name));
    return {title: c.name, body};
  };

  // Переход из окна страны к разделу, уже отфильтрованному по этой стране.
  document.addEventListener('click', e => {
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
    setTimeout(() => target.scrollIntoView({behavior: reduced.matches ? 'instant' : 'smooth'}), 220);
  });

  // Карточка страны: фото, название, подпись и что у нас там есть.
  $('#geoGrid').innerHTML = geo.map(c => {
    const has = [programsIn(c).length, propsIn(c).length, clinicsIn(c)];
    const tags = T.geoTags.filter((_, i) => has[i]).map(t => '<span>' + html(t) + '</span>').join('');
    return '<button class="geoCard" role="listitem" data-country="' + c.code + '" aria-haspopup="dialog">' +
      '<img alt="" loading="lazy" decoding="async" src="' + c.photo + '">' +
      '<span class="geoText"><b>' + html(c.name) + '</b><em class="script" aria-hidden="true">' + html(c.script) + '</em>' +
      (tags ? '<small>' + tags + '</small>' : '') + '</span></button>';
  }).join('');
  $('#geoGrid').onclick = e => { const b = e.target.closest('[data-country]'); if (b) show('country', b.dataset.country); };
})();
