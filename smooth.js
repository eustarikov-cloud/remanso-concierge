'use strict';
// Плавное раскрытие списков без скачков страницы. Пока один блок сворачивается, а другой раскрывается,
// нажатый заголовок остаётся на месте (или плавно подъезжает к target), потому что на каждом кадре
// прокрутка подправляется ровно на столько, на сколько сдвинулась страница.
window.smoothSwap = (anchor, {open, close = [], target, duration = .7, done}) => {
  const gsap = window.gsap, root = document.documentElement, ease = gsap.parseEase('power3.inOut');
  window.smoothSwap.current?.progress(1);
  const from = anchor.getBoundingClientRect().top, to = target ?? from;
  root.style.overflowAnchor = 'none';
  const follow = () => {
    const shift = anchor.getBoundingClientRect().top - (from + (to - from) * ease(tl.progress()));
    if (Math.abs(shift) > .4) window.scrollTo({top: scrollY + shift, behavior: 'instant'});
  };
  // Если человек сам начал листать, движение сразу завершается и не спорит с пальцем.
  const finish = () => tl.progress(1);
  const tl = gsap.timeline({onUpdate: follow, onComplete: () => {
    removeEventListener('wheel', finish); removeEventListener('touchmove', finish);
    window.smoothSwap.current = null;
    done?.(); follow(); root.style.overflowAnchor = '';
  }});
  window.smoothSwap.current = tl;
  addEventListener('wheel', finish, {passive: true}); addEventListener('touchmove', finish, {passive: true});
  close.forEach(el => tl.fromTo(el, {height: el.offsetHeight, opacity: 1}, {height: 0, opacity: 0, paddingBottom: 0, duration, ease: 'power3.inOut', overflow: 'clip'}, 0));
  if (open) tl.fromTo(open, {height: 0, opacity: 0, paddingBottom: 0}, {height: open.offsetHeight, opacity: 1, paddingBottom: getComputedStyle(open).paddingBottom, duration, ease: 'power3.inOut', overflow: 'clip'}, 0);
  return tl;
};

// Вопросы и ответы: открывается один, прежний сворачивается. Без GSAP работает обычный <details>.
document.addEventListener('click', e => {
  const summary = e.target.closest('#questions summary');
  if (!summary || !window.gsap || reduced.matches) return;
  e.preventDefault();
  window.smoothSwap.current?.progress(1);
  const item = summary.parentElement, answer = d => d.querySelector('.ans');
  const opening = !item.open, others = all('#questions details[open]').filter(d => d !== item);
  if (opening) { item.removeAttribute('name'); item.open = true; }
  const closing = opening ? others : [item];
  closing.forEach(d => d.classList.add('closing'));
  window.smoothSwap(summary, {open: opening ? answer(item) : null, close: closing.map(answer), duration: .45, done: () => {
    closing.forEach(d => { d.open = false; d.classList.remove('closing'); });
    gsap.set(all('#questions .ans'), {clearProps: 'height,opacity,overflow,paddingBottom'});
    item.setAttribute('name', 'faq');
  }});
});

// Переход к разделу: плавно едем и проверяем, что доехали. Если движение что-то оборвало, доезжаем ещё раз.
// Человек начал листать сам: больше не вмешиваемся.
window.goTo = el => {
  window.goTo.stop?.();
  window.smoothSwap.current?.progress(1);
  const css = e => parseFloat(getComputedStyle(e)[e === el ? 'scrollMarginTop' : 'scrollPaddingTop']) || 0;
  const hand = ['wheel', 'touchstart', 'keydown'];
  let tries = 0, still = 0, last = -1;
  const stop = () => { clearInterval(timer); hand.forEach(t => removeEventListener(t, stop)); window.goTo.stop = null; };
  const ride = () => el.scrollIntoView({behavior: reduced.matches ? 'instant' : 'smooth', block: 'start'});
  ride();
  const timer = setInterval(() => {
    still = Math.abs(scrollY - last) < 1 ? still + 1 : 0; last = scrollY;
    if (still < 3) return;
    const off = el.getBoundingClientRect().top - css(document.documentElement) - css(el);
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2, start = scrollY < 1;
    if (Math.abs(off) < 4 || off > 0 && end || off < 0 && start) return stop();
    // Три раза оборвали: встаём на раздел сразу, чтобы точно не промахнуться.
    if (++tries > 3) { el.scrollIntoView({behavior: 'instant', block: 'start'}); return stop(); }
    still = 0; ride();
  }, 80);
  window.goTo.stop = stop;
  setTimeout(() => hand.forEach(t => window.goTo.stop === stop && addEventListener(t, stop, {passive: true})));
};
