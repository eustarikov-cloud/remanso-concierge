/*
 From Uiverse.io by adamgiebl - https://uiverse.io/adamgiebl/smart-moth-68
 MIT License, Copyright (c) adamgiebl (Adam Giebl)

 Для анимированных кнопок связи (fly.css): считает, на сколько сдвинуть
 иконку, чтобы при наведении она встала ровно в центр кнопки.
 Кнопки бывают разной ширины, поэтому сдвиг пересчитывается при наведении.
*/
(function(){
 function measure(btn){
  const ic=btn.querySelector('.flyIc');
  if(!ic)return;
  const b=btn.getBoundingClientRect(), i=ic.getBoundingClientRect();
  const x=(b.left+b.width/2)-(i.left+i.width/2);
  btn.style.setProperty('--fly-x',Math.round(x)+'px');
 }
 document.addEventListener('pointerover',e=>{
  const btn=e.target.closest&&e.target.closest('.fly');
  if(btn&&!btn.contains(e.relatedTarget))measure(btn);
 });
 document.addEventListener('focusin',e=>{
  const btn=e.target.closest&&e.target.closest('.fly');
  if(btn)measure(btn);
 });
})();
