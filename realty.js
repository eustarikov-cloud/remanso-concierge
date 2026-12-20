'use strict';
const realty = (() => {
  const list = $('#listings');
  const pad = n => String(n).padStart(2,'0');
  const priceText = s => s.replace(' за м²', ' ' + tr('за м²'));
  const price = x => x.price ? T.from + ' ' + priceText(x.price) : T.priceOnRequest;
  const bedrooms = n => n + ' ' + plural(n, T.bedrooms);
  const sqm = L.code === 'ru' ? ' м²' : ' m²';
  const filter = {country: ''};
  let matches = [];

  // Карточка объекта: только фото, место, название и цена. Всё остальное — в окне объекта.
  function card(i, k) {
    const x = props[i];
    return `<article class="property" style="--i:${k}">
      <img src="${html(x.img)}" loading="lazy" decoding="async" alt="">
      <span class="pNum" aria-hidden="true">${pad(k + 1)}</span>
      <div class="pText">
        <div class="pPlace">${html(tr(x.country))} · ${html(x.place.split(',')[0])}</div>
        <h3><button data-prop="${i}" aria-haspopup="dialog">${html(x.name)}</button></h3>
        <b class="pPrice">${html(price(x))}</b>
      </div>
    </article>`;
  }

  function chips(id, key) {
    const box = $('#' + id);
    const values = unique(props.map(x => x[key]));
    box.innerHTML = [['', T.reAll], ...values.map(v => [v, tr(v)])]
      .map(([v, label]) => `<button data-value="${html(v)}" aria-pressed="${filter[key] === v}">${html(label)}</button>`).join('');
    box.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      filter[key] = b.dataset.value;
      all('#' + id + ' button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      draw();
    };
  }

  // Без фильтра — пять избранных проектов (первый крупно), остальные по кнопке «Показать ещё».
  // Со страной — все объекты этой страны.
  const FEATURED = ['brjurere', 'paoreef', 'gdlasagesse', 'brterra', 'pypalmanova'];
  const more = $('#reMore');
  let open = false;
  function draw() {
    matches = props.map((x, i) => i).filter(i => (!filter.country || props[i].country === filter.country));
    if (!filter.country) matches.sort((a, b) => (FEATURED.indexOf(props[a].code) + 1 || 99) - (FEATURED.indexOf(props[b].code) + 1 || 99));
    const n = matches.length, pick = !filter.country && !open;
    const shown = pick ? matches.slice(0, FEATURED.length) : matches;
    list.classList.toggle('featured', pick);
    $('#total').textContent = n + ' ' + plural(n, T.objects);
    list.innerHTML = n ? shown.map(card).join('') : '<p class="estateEmpty">' + html(T.reEmpty) + '</p>';
    more.hidden = shown.length >= n;
    more.querySelector('span').textContent = '(' + (n - shown.length) + ')';
    // Сообщаем анимации прокрутки, что карточки нарисованы заново.
    document.dispatchEvent(new CustomEvent('listings:drawn'));
  }
  more.onclick = () => {
    const from = list.children.length;
    open = true; draw();
    list.children[from]?.querySelector('h3 button')?.focus({preventScroll: true});
  };

  chips('reCountry', 'country');
  draw();

  function description(text){
    return text.trim().split(/\n\s*\n/).map(block=>{
      const lines=block.split('\n').map(l=>l.trim()).filter(Boolean);
      let out='',inList=false;
      for(const line of lines){
        if(line.startsWith('- ')){
          if(!inList)out+='<ul>';
          inList=true;
          out+='<li>'+html(line.slice(2))+'</li>';
        }else{
          if(inList)out+='</ul>';
          inList=false;
          out+=line.endsWith(':')?'<h4>'+html(line.slice(0,-1))+'</h4>':p(line);
        }
      }
      return out+(inList?'</ul>':'');
    }).join('');
  }
  function details(i,state){
    const x=props[i],pos=matches.indexOf(i),first=state.photo||0;
    const facts=[[T.type,tr(x.type)],[T.status,tr(x.status)],[T.area,x.area?x.area+sqm:''],[T.rooms,x.rooms]];
    return `<div class="estateLayout">
      <div class="estateGallery" role="region" aria-label="${html(T.gallery)}">
        <div class="estateStage">
          <button class="estateZoom" aria-label="${html(T.zoomIn)}" aria-pressed="false">
            <img src="${html(x.photos[first])}" alt="${html(x.name)}" draggable="false">
            <span aria-hidden="true">⛶</span>
          </button>
          <button class="estatePrev" aria-label="${html(T.prevPhoto)}">${arrow}</button>
          <button class="estateNext" aria-label="${html(T.nextPhoto)}">${arrow}</button>
          <span class="estateNumber" aria-live="polite"></span>
        </div>
        <div class="estateThumbs">${x.photos.map((url,j)=>`<button data-photo="${j}" aria-label="${html(T.photoN)} ${j+1}"><img src="${html(url)}" alt="" decoding="async"></button>`).join('')}</div>
      </div>
      <div class="estateInfo">
        <div class="over">${html(tr(x.country))} · ${html(tr(x.status))}</div>
        <div class="estateAddress">${html(x.place)}</div>
        <b class="estatePrice">${html(price(x))}</b>
        <dl>${facts.filter(([,v])=>v).map(([k,v])=>'<div><dt>'+html(k)+'</dt><dd>'+html(v)+'</dd></div>').join('')}</dl>
        ${action(T.askPrice,x.name+' · '+x.place)}
        <div class="estateDescription">${description(x.description)}</div>
        ${matches.length>1?`<div class="estateBrowse"><button data-step="-1" aria-label="${html(T.prevObject)}">←</button>${html(T.objectOf.replace('{n}',pos+1).replace('{m}',matches.length))}<button data-step="1" aria-label="${html(T.nextObject)}">→</button></div>`:''}
      </div>
    </div>`;
  }
  function bind(i,state){
    const x=props[i],gallery=$('.estateGallery'),zoom=$('.estateZoom');
    const img=zoom.querySelector('img'),thumbs=all('.estateThumbs button');
    $('.estateAddress').before($('#title'));
    function photo(index){
      const n=x.photos.length;
      state.photo=(index+n)%n;
      const src=x.photos[state.photo],alt=x.name+' — '+T.photoN+' '+(state.photo+1);
      // Смена фото растворением (как fade-эффект в Swiper): новое проявляется поверх старого.
      if(reduced.matches||!img.complete||img.src.endsWith(src)){img.src=src;img.alt=alt}
      else{
        zoom.querySelectorAll('.fadeIn').forEach(el=>el.remove());
        const next=img.cloneNode();next.className='fadeIn';next.src=src;next.alt='';
        img.after(next);
        next.decode().catch(()=>{}).then(()=>{
          if(!next.isConnected)return;
          next.animate([{opacity:0,transform:'scale(1.045)'},{opacity:1,transform:'none'}],{duration:650,easing:'cubic-bezier(.22,.61,.36,1)'}).finished.then(()=>{img.src=src;img.alt=alt;next.remove()},()=>{});
        });
      }
      $('.estateNumber').textContent=pad(state.photo+1)+' / '+pad(n);
      thumbs.forEach((btn,j)=>btn.setAttribute('aria-current',String(j===state.photo)));
    }
    const step=d=>photo(state.photo+d);
    photo(state.photo||0);
    thumbs.forEach((btn,j)=>btn.onclick=()=>photo(j));
    $('.estatePrev').onclick=()=>step(-1);
    $('.estateNext').onclick=()=>step(1);
    let start,swiped=false;
    zoom.onpointerdown=e=>{start=[e.clientX,e.clientY];swiped=false;zoom.setPointerCapture(e.pointerId)};
    zoom.onpointercancel=()=>{start=null};
    zoom.onpointerup=e=>{
      if(!start)return;
      const dx=e.clientX-start[0],dy=e.clientY-start[1];
      start=null;
      if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)){swiped=true;step(dx<0?1:-1)}
    };
    function enlarge(on){
      dialog.classList.toggle('largePhoto',on);
      zoom.setAttribute('aria-pressed',String(on));
      zoom.setAttribute('aria-label',on?T.zoomOut:T.zoomIn);
      $('.estateInfo').inert=on;
      if(on){state.offset=dialog.scrollTop;dialog.scrollTop=0}
      else dialog.scrollTop=state.offset||0;
    }
    zoom.onclick=e=>{if(!swiped||!e.detail)enlarge(!dialog.classList.contains('largePhoto'));swiped=false};
    content.onkeydown=e=>{
      if(!gallery.isConnected)return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
      if(e.key==='Escape'&&dialog.classList.contains('largePhoto')){e.preventDefault();enlarge(false)}
    };
    all('.estateBrowse button').forEach(btn=>btn.onclick=()=>{
      const j=(matches.indexOf(i)+Number(btn.dataset.step)+matches.length)%matches.length;
      historyStack.pop();
      show('prop',String(matches[j]));
    });
  }
  return {details,bind};
})();
