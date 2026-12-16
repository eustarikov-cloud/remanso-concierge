// Окно выбора языка. Решение, показывать ли его, принимает короткий скрипт в начале страницы (src/page.html):
// класс gated ставится, если в этом браузере язык ещё не выбирали. Выбор хранится в localStorage, ключ remanso-lang.
(() => {
  const root = document.documentElement, gate = document.querySelector('.langGate');
  const key = 'remanso-lang';
  const save = code => { try { localStorage.setItem(key, code); } catch {} };

  // Переключатель языка в шапке и в меню тоже запоминается.
  const remember = e => { const a = e.target.closest?.('a[hreflang]'); if (a) save(a.hreflang); };
  document.addEventListener('click', remember, true);
  document.addEventListener('auxclick', remember, true);

  if (!gate) return;
  const links = [...gate.querySelectorAll('a')], title = gate.querySelector('.gateTitle');
  const others = [...document.body.children].filter(el => el !== gate && el.tagName !== 'SCRIPT');
  const say = a => { title.textContent = a.dataset.ask; title.lang = a.hreflang; };
  const close = () => {
    others.forEach(el => el.inert = false);
    root.classList.remove('gated', 'gateLeaving');
    document.dispatchEvent(new Event('gate:closed'));
  };
  // Возврат кнопкой «Назад»: браузер может показать сохранённую страницу с открытым окном.
  addEventListener('pageshow', e => { if (e.persisted) { let s; try { s = localStorage.getItem(key); } catch {} if (s) close(); } });
  if (!root.classList.contains('gated')) return;

  // Подсказываем язык браузера, а если его у нас нет — английский.
  const wanted = (navigator.languages || [navigator.language || '']).map(l => l.slice(0, 2).toLowerCase());
  const code = wanted.find(l => links.some(a => a.hreflang === l)) || 'en';
  const sug = links.find(a => a.hreflang === code);
  sug.classList.add('sug');
  say(sug);
  others.forEach(el => el.inert = true);
  sug.focus({preventScroll: true, focusVisible: false});

  links.forEach(a => {
    a.addEventListener('pointerenter', () => say(a));
    a.addEventListener('focus', () => say(a));
    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (a.hreflang !== root.lang) { location.replace(a.href + location.search + location.hash); return; }
      root.classList.add('gateLeaving');
      setTimeout(close, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500);
    });
  });
})();
