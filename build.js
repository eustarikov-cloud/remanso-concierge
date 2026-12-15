// Сборка страниц на четырёх языках: node build.js
// Шаблон: src/page.html. Тексты: i18n/ru.js, en.js, es.js, pt.js.
// Результат: index.html (русский), en/index.html, es/index.html, pt/index.html и clinics-summary.js.
'use strict';
const version = Date.now().toString(36);
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = __dirname;
const langs = ['ru', 'en', 'es', 'pt'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const load = file => { const box = {window: {}}; vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), box); return box.window.L; };

// Сводка клиник для карточек стран: сам справочник загружается только при открытии страны.
{
  const box = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, 'clinics.js'), 'utf8') + ';this.catalog=catalog', box);
  const groups = new Map();
  for (const c of box.catalog) {
    const g = groups.get(c.country) || {country: c.country, code: c.code, clinics: 0, doctors: 0};
    g.clinics++; g.doctors += c.doctors.length; groups.set(c.country, g);
  }
  const priority = ['Бразилия', 'Аргентина', 'Чили'];
  const list = [...priority.map(n => groups.get(n)).filter(Boolean), ...[...groups.values()].filter(g => !priority.includes(g.country))];
  fs.writeFileSync(path.join(root, 'clinics-summary.js'), '// Создаётся командой node build.js из clinics.js\nconst clinicSummary=' + JSON.stringify(list) + ';\n');
}

const template = fs.readFileSync(path.join(root, 'src/page.html'), 'utf8');
for (const code of langs) {
  if (!fs.existsSync(path.join(root, 'i18n', code + '.js'))) { console.warn('Пропущен язык ' + code + ': нет i18n/' + code + '.js'); continue; }
  const L = load('i18n/' + code + '.js'), t = L.t;
  const tg = 'https://t.me/RemansoConciergeBot?start=site_' + code;
  const wa = 'https://wa.me/5548991247740?text=' + encodeURIComponent(t.waHello);
  const special = {
    lang: code, LANG: code.toUpperCase(),
    termsScript: code === 'ru' ? '' : '<script defer src="i18n/terms.js"></script>',
    base: code === 'ru' ? '' : '<base href="../">',
    tg: esc(tg), wa: esc(wa),
    langs: langs.map(l => '<a href="' + (l === 'ru' ? './' : l + '/') + '" hreflang="' + l + '"' + (l === code ? ' aria-current="page"' : '') + '>' + l.toUpperCase() + '</a>').join(''),
    // Карибы: карточки с фото (img/cbi), порядок стран в i18n: kn, gd, dm, ag, lc. Нажатие — вопрос менеджеру об этой стране.
    cbiList: t.cbiCountries.map((c, i) => { const f = ['kn', 'gd', 'dm', 'ag', 'lc'][i]; return '<li><button class="cbiCard" data-contact="' + esc(t.cbiTitle + ' — ' + c) + '"><img alt="" loading="lazy" decoding="async" src="img/cbi/' + f + '-600.webp" srcset="img/cbi/' + f + '-600.webp 600w, img/cbi/' + f + '-1000.webp 1000w" sizes="240px"><span class="cbiNum">' + String(i + 1).padStart(2, '0') + '</span><span class="cbiName">' + esc(c) + '</span></button></li>'; }).join(''),
    flagsList: t.flags.map(([a, b], i) => '<li><span class="cloth">0' + (i + 1) + '</span><h3>' + esc(a) + '</h3><p>' + esc(b) + '</p></li>').join(''),
    whyList: t.why.map(([a, b]) => '<div><dt>' + esc(a) + '</dt><dd>' + esc(b) + '</dd></div>').join(''),
    fdParas: t.fdText.map(x => '<p>' + esc(x) + '</p>').join(''),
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
