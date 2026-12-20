'use strict';
// Телефон (до 700 px): каждый блок страницы — раскрывающийся список.
// Видны только подпись и заголовок блока; по нажатию содержимое раскрывается анимацией GSAP,
// остальные блоки при этом сворачиваются. Первые три блока (первый экран, услуги, страны) и подвал
// показаны целиком.
// На компьютере и планшете разметка возвращается в исходный вид.
(() => {
  const phone = matchMedia('(max-width: 700px)');
  const gsap = window.gsap;
  const still = () => !gsap || reduced.matches;
  // Блок и элемент внутри него, где лежат заголовок и содержимое.
  const blocks = [
    ['#prices', '#prices', false],
    ['#global', '#global', false],
    ['#legal', '#legal > .wrap', false],
    ['#realty', '#realty .sheet', true],
    ['#life', '#life > .wrap', false],
    ['#about', '#about > .wrap', false],
    ['#flags', '#flags > .wrap', false],
    ['#how', '#how', false],
    ['#why', '#why', false],
    ['#team', '#team', false],
    ['#founder', '#founder', false],
    ['#faq', '#faq', false]
  ];
  let built = [];

  function build() {
    blocks.forEach(([secSel, rootSel, needsWrap], n) => {
      const sec = $(secSel), root = $(rootSel), h2 = sec && sec.querySelector('h2');
      if (!sec || !root || !h2) return;
      const over = h2.previousElementSibling?.classList.contains('over') ? h2.previousElementSibling : null;
      const moved = [over, h2].filter(Boolean).map(el => { const mark = document.createComment('m'); el.before(mark); return [el, mark]; });
      const head = document.createElement('div');
      head.className = 'mHead' + (needsWrap ? ' wrap' : '');
      moved.forEach(([el]) => head.append(el));
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'mToggle';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', h2.textContent.trim());
      btn.innerHTML = '<span aria-hidden="true"></span>';
      head.append(btn);
      const body = document.createElement('div');
      body.className = 'mBody'; body.id = 'mBody' + n; body.hidden = true;
      btn.setAttribute('aria-controls', body.id);
      [...root.childNodes].forEach(node => body.append(node));
      root.append(head, body);
      sec.classList.add('mSec');
      btn.onclick = () => toggle(entry, btn.getAttribute('aria-expanded') !== 'true');
      const entry = {sec, root, head, body, btn, moved};
      built.push(entry);
    });
  }

  function destroy() {
    built.forEach(({sec, root, head, body, moved}) => {
      window.smoothSwap?.current?.progress(1);
      gsap?.killTweensOf([body, ...body.children]);
      [...body.childNodes].forEach(node => root.insertBefore(node, head));
      moved.forEach(([el, mark]) => { mark.replaceWith(el); });
      head.remove(); body.remove();
      sec.classList.remove('mSec', 'mOpen');
    });
    built = [];
  }

  function toggle(entry, open, instant) {
    const {body, btn, sec, head} = entry;
    if ((btn.getAttribute('aria-expanded') === 'true') === open) return;
    window.smoothSwap?.current?.progress(1);
    const mark = (b, on) => { b.btn.setAttribute('aria-expanded', String(on)); b.sec.classList.toggle('mOpen', on); };
    const others = open ? built.filter(b => b !== entry && b.btn.getAttribute('aria-expanded') === 'true') : [];
    mark(entry, open); others.forEach(b => mark(b, false));
    const shut = open ? others : [entry];
    const settle = () => {
      shut.forEach(b => { b.body.hidden = true; });
      if (gsap) gsap.set([body, ...others.map(b => b.body)], {clearProps: 'height,opacity,overflow,paddingBottom'});
    };
    if (open) body.hidden = false;
    if (instant || still()) return settle();
    // Заголовок блока не прыгает: либо стоит на месте, либо плавно подъезжает под шапку.
    const top = head.getBoundingClientRect().top, line = $('header').offsetHeight + 6;
    const far = open && (top < line || top > innerHeight * .4);
    window.smoothSwap(head, {open: open ? body : null, close: shut.map(b => b.body), target: far ? line : top, done: settle});
    if (open) gsap.fromTo(body.children, {y: 26, opacity: 0},
      {y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .05, delay: .15, clearProps: 'transform,opacity'});
  }

  // Раскрыть блок, внутри которого лежит элемент (переход по меню, по карточке услуги, по ссылке).
  function revealFor(el) {
    const entry = el && built.find(b => b.sec === el || b.sec.contains(el));
    if (entry) toggle(entry, true, true);
  }
  window.revealSection = revealFor;
  // Любая прокрутка к элементу (меню, карточки услуг, окна стран) сначала раскрывает его блок.
  const scrollIntoView = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (...args) { if (built.length) revealFor(this); return scrollIntoView.apply(this, args); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && built.length && a.hash.length > 1) revealFor(document.getElementById(a.hash.slice(1)));
  }, true);
  document.addEventListener('focusin', e => { if (built.length && e.target.closest('.mBody[hidden]')) revealFor(e.target); });

  function apply() {
    if (phone.matches && !built.length) build();
    else if (!phone.matches && built.length) destroy();
    if (built.length && location.hash.length > 1) revealFor(document.getElementById(location.hash.slice(1)));
  }
  phone.addEventListener('change', apply);
  apply();
})();
