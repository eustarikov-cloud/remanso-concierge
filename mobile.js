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
    ['#about', '#about > .wrap', false],
    ['#prices', '#prices', false],
    ['#global', '#global', false],
    ['#realty', '#realty .sheet', true],
    ['#help', '#help > .wrap', false],
    ['#how', '#how', false],
    ['#why', '#why', false],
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
    btn.setAttribute('aria-expanded', String(open));
    sec.classList.toggle('mOpen', open);
    if (open) built.forEach(other => other !== entry && toggle(other, false, instant));
    if (instant || still()) {
      body.hidden = !open;
      if (gsap) gsap.set(body, {clearProps: 'height,opacity'});
      return;
    }
    gsap.killTweensOf([body, ...body.children]);
    if (open) {
      body.hidden = false;
      gsap.fromTo(body, {height: 0, opacity: 0}, {height: 'auto', opacity: 1, duration: .75, ease: 'expo.out', clearProps: 'height,opacity',
        onComplete: () => { const top = head.getBoundingClientRect().top; if (top < 0 || top > innerHeight * .4) head.scrollIntoView({behavior: 'smooth', block: 'start'}); }});
      gsap.fromTo(body.children, {y: 34, opacity: 0, rotationX: -18, transformPerspective: 900, transformOrigin: '50% 0%'},
        {y: 0, opacity: 1, rotationX: 0, duration: .9, ease: 'expo.out', stagger: .07, delay: .08, clearProps: 'transform,opacity'});
    } else {
      gsap.to(body, {height: 0, opacity: 0, duration: .45, ease: 'power3.inOut',
        onComplete: () => { body.hidden = true; gsap.set(body, {clearProps: 'height,opacity'}); }});
    }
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
