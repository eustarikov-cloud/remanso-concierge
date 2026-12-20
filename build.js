// Сборка страниц на четырёх языках: node build.js
// Шаблон: src/page.html. Тексты: i18n/ru.js, en.js, es.js, pt.js.
// Результат: index.html (русский), en/index.html, es/index.html, pt/index.html и clinics-summary.js.
'use strict';
// Порядок стран во всех списках: сначала самые востребованные. Тот же порядок записан в data.js (countryOrder).
// Шрифты: 'persona' — как на remansopersona.com (Oswald + Raleway), 'onest' — прежний вид.
const fontSet = 'persona';
const version = Date.now().toString(36);
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = __dirname;
const langs = ['ru', 'en', 'es', 'pt'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const load = file => { const box = {window: {}}; vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), box); return box.window.L; };

// Сводка клиник для карточек стран: сам справочник загружается только при открытии страны.
{
  const box = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, 'clinics-full.js'), 'utf8') + ';this.catalog=catalog', box);
  // На сайте — не больше пяти клиник на страну. Отбор и порядок — clinics-pick.js; страны, которых там нет, идут целиком.
  // Полный справочник clinics-full.js остаётся у нас и на сайт не выкладывается.
  const pick = require('./clinics-pick.js');
  // Сальвадор убран из географии по просьбе заказчика (20.12.2026).
  box.catalog = box.catalog.filter(c => c.country !== 'Сальвадор');
  box.catalog = [...new Set(box.catalog.map(c => c.country))].flatMap(country => {
    const own = box.catalog.filter(c => c.country === country);
    if (!pick[country]) { if (own.length > 5) throw new Error('Больше пяти клиник без отбора: ' + country); return own; }
    return pick[country].map(([name, label]) => {
      const c = own.find(x => x.name === name);
      if (!c) throw new Error('Нет клиники в справочнике: ' + country + ' — ' + name);
      return {...c, name: label || c.name};
    });
  });
  fs.writeFileSync(path.join(root, 'clinics.js'), '// Создаётся командой node build.js из clinics-full.js и clinics-pick.js\nconst catalog = ' + JSON.stringify(box.catalog, null, 1) + ';\n');
  const groups = new Map();
  for (const c of box.catalog) {
    const g = groups.get(c.country) || {country: c.country, code: c.code, clinics: 0, doctors: 0};
    g.clinics++; g.doctors += c.doctors.length; groups.set(c.country, g);
  }
  const place = {window: {}};
  vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8') + ';this.order=countryOrder', place);
  const list = [...groups.values()].sort((a, b) => place.order.indexOf(a.country) - place.order.indexOf(b.country));
  fs.writeFileSync(path.join(root, 'clinics-summary.js'), '// Создаётся командой node build.js из clinics.js\nconst clinicSummary=' + JSON.stringify(list) + ';\n');
}

const template = fs.readFileSync(path.join(root, 'src/page.html'), 'utf8');
for (const code of langs) {
  if (!fs.existsSync(path.join(root, 'i18n', code + '.js'))) { console.warn('Пропущен язык ' + code + ': нет i18n/' + code + '.js'); continue; }
  const L = load('i18n/' + code + '.js');
  // Тексты, которых ещё нет в переводе, временно берутся из русского: список печатается, чтобы их перевести.
  const ru = load('i18n/ru.js').t, lack = Object.keys(ru).filter(k => !(k in L.t));
  if (lack.length) console.warn(code + ': нет перевода для ' + lack.join(', '));
  const t = {...ru, ...L.t};
  const tg = 'https://t.me/Remanso_Concierge';
  const wa = 'https://wa.me/5548991247740?text=' + encodeURIComponent(t.waHello);
  const special = {
    lang: code, LANG: code.toUpperCase(),
    termsScript: code === 'ru' ? '' : '<script defer src="i18n/terms.js"></script>',
    base: code === 'ru' ? '' : '<base href="../">',
    tg: esc(tg), wa: esc(wa),
    langs: langs.map(l => '<a href="' + (l === 'ru' ? './' : l + '/') + '" hreflang="' + l + '"' + (l === code ? ' aria-current="page"' : '') + '>' + l.toUpperCase() + '</a>').join(''),
    // Окно выбора языка при первом открытии (gate.css, gate.js).
    gateList: [['ru', 'Русский', 'Выберите язык сайта'], ['en', 'English', 'Choose your language'], ['es', 'Español', 'Elija su idioma'], ['pt', 'Português', 'Escolha o seu idioma']]
      .map(([l, name, ask]) => '<a href="' + (l === 'ru' ? './' : l + '/') + '" hreflang="' + l + '" lang="' + l + '" data-ask="' + ask + '"><i>' + l.toUpperCase() + '</i><b>' + name + '</b><svg aria-hidden="true"><use href="#arr"/></svg></a>').join(''),
    // Карибы: карточки с фото (img/cbi), порядок стран в i18n: kn, gd, dm, ag, lc. Нажатие — вопрос менеджеру об этой стране.
    cbiList: t.cbiCountries.map((c, i) => { const f = ['kn', 'gd', 'dm', 'ag', 'lc'][i]; return '<li><button class="cbiCard" data-contact="' + esc(t.cbiTitle + ' — ' + c) + '"><img alt="" loading="lazy" decoding="async" src="img/cbi/' + f + '-600.webp" srcset="img/cbi/' + f + '-600.webp 600w, img/cbi/' + f + '-1000.webp 1000w" sizes="240px"><span class="cbiNum">' + String(i + 1).padStart(2, '0') + '</span><span class="cbiName">' + esc(c) + '</span></button></li>'; }).join(''),
    // Плашки YouTube и Instagram в подвале.
    social: '<div class="social">' + [
      ['yt', 'https://www.youtube.com/@Baitler-remanso', t.socYt, 'БАЙТЛЕР | REMANSO FAMILY OFFICE', t.socYtGo],
      ['ig', 'https://www.instagram.com/the_baitler', t.socIg, t.socIgName + ' · @the_baitler', t.socIgGo]
    ].map(([id, url, title, name, go]) => '<a class="soc ' + id + '" href="' + url + '" target="_blank" rel="noopener noreferrer"><span class="socIc"><svg aria-hidden="true"><use href="#' + id + '"/></svg></span><span class="socTx"><b>' + esc(title) + '</b><span>' + esc(name) + '</span></span><span class="socGo">' + esc(go) + '<svg aria-hidden="true"><use href="#arr"/></svg></span></a>').join('') + '</div>',
    flagsList: t.flags.map(([a, b], i) => '<li><span class="flagImg"><img src="img/tiles/flag-' + (i + 1) + '.webp" alt="" width="600" height="800" loading="lazy" decoding="async"></span><span class="cloth">0' + (i + 1) + '</span><h3>' + esc(a) + '</h3><p>' + esc(b) + '</p></li>').join(''),
    whyList: t.why.map(([a, b]) => '<div><dt>' + esc(a) + '</dt><dd>' + esc(b) + '</dd></div>').join(''),
    fdParas: t.fdText.map(x => '<p>' + esc(x) + '</p>').join(''),
    // Шрифты первого экрана грузятся заранее, чтобы заголовок не дёргался при открытии.
    fontLink: fontSet === 'persona' ? ['oswald', 'raleway'].flatMap(f => (code === 'ru' ? ['cyrillic', 'latin'] : ['latin']).map(set => '<link rel="preload" as="font" type="font/woff2" crossorigin href="fonts/' + f + '-' + set + '-' + (f === 'oswald' ? 500 : 400) + '-normal.woff2">')).join('') + '<link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="type-persona.css">' : '',
    // Задачи клиентов: вопрос, короткий ответ и куда ведёт (раздел страницы или окно направления).
    tasksList: t.tasks.map(([q, a, to], i) => {
      const inner = '<span class="taskImg"><img src="img/tiles/task-' + (i + 1) + '.webp" alt="" width="800" height="600" loading="lazy" decoding="async"></span><span class="taskNum">' + String(i + 1).padStart(2, '0') + '</span><strong>' + esc(q) + '</strong><span class="taskA">' + esc(a) + '</span><svg class="taskGo" aria-hidden="true"><use href="#arr"/></svg>';
      return '<li>' + (typeof to === 'number' ? '<button class="task" type="button" data-dir="' + to + '">' + inner + '</button>' : '<a class="task" href="' + to + '">' + inner + '</a>') + '</li>';
    }).join(''),
    pmList: t.pmList.map(x => '<li>' + esc(x) + '</li>').join(''),
    lgTopics: t.lgTopics.map(([a, b], i) => '<li><span class="lgImg"><img src="img/tiles/lg-' + (i + 1) + '.webp" alt="" width="800" height="600" loading="lazy" decoding="async"></span><b>' + String(i + 1).padStart(2, '0') + '</b><h3>' + esc(a) + '</h3><p>' + esc(b) + '</p></li>').join(''),
    lgSteps: t.lgSteps.map(([a, b]) => '<li><strong>' + esc(a) + '</strong><span>' + esc(b) + '</span></li>').join(''),
    lifeCities: t.lifeCities.map((x, i) => '<li><img src="' + ['img/tiles/city-flo.webp', 'img/places/br.webp', 'img/tiles/city-sp.webp', 'img/places/ar.webp', 'img/places/py.webp'][i] + '" alt="" width="600" height="800" loading="lazy" decoding="async"><span>' + esc(x) + '</span></li>').join(''),
    lifePoints: t.lifePoints.map(([a, b]) => '<div><dt>' + esc(a) + '</dt><dd>' + esc(b) + '</dd></div>').join(''),
    // Команда: основатель с фото и роли специалистов. Новые люди добавляются в i18n (team) вместе с фото в img/team.
    teamCards: t.team.map(([name, role, text]) => '<article class="member"><img src="img/leader/lead16-800.webp" alt="' + esc(name) + '" loading="lazy" decoding="async"><div><small>' + esc(role) + '</small><h3>' + esc(name) + '</h3><p>' + esc(text) + '</p></div></article>').join('') +
      '<article class="roles"><h3>' + esc(t.teamRolesTitle) + '</h3><ul>' + t.teamRoles.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></article>',
    rulesList: t.rules.map(r => '<li>' + esc(r) + '</li>').join(''),
    medChips: t.medPopular.map(m => '<button data-contact="' + esc(t.medOver + ' — ' + m) + '">' + esc(m) + '</button>').join('')
  };
  const missing = new Set();
  let page = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (key in special) return special[key];
    // Три выгоды направления под вводным абзацем (ВНЖ, медицина, финансы, недвижимость).
    if (Array.isArray(t[key]) && /Perks$/.test(key)) return '<ul class="perks">' + t[key].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    // В заголовках блоков «|» делит текст: вторая часть — золотая строка, как на первом экране.
    if (typeof t[key] === 'string' && /Title$/.test(key) && t[key].includes('|')) { const [a, b] = t[key].split('|'); return esc(a) + ' <span class="accent">' + esc(b) + '</span>'; }
    if (typeof t[key] === 'string') return esc(t[key]);
    missing.add(key); return '';
  });
  if (missing.size) console.warn(code + ': нет текстов для ' + [...missing].join(', '));
  const out = code === 'ru' ? 'index.html' : code + '/index.html';
  fs.mkdirSync(path.dirname(path.join(root, out)), {recursive: true});
  // Метка версии в ссылках на CSS и JS, чтобы после выкладки браузер не показывал старые файлы.
  page = page.replace(/((?:href|src)="(?!https?:)[^"?]+\.(?:css|js))"/g, '$1?v=' + version + '"');
  fs.writeFileSync(path.join(root, out), page);
  console.log('Готово: ' + out);
}
