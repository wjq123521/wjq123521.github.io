(() => {
  'use strict';
  const $ = (q, root = document) => root.querySelector(q);
  const all = (q, root = document) => [...root.querySelectorAll(q)];
  const locale = $('#locale');
  const screens = {en:'en-US',fr:'fr-FR',de:'de-DE',ja:'ja','zh-CN':'zh-Hans','zh-TW':'zh-Hant'};
  const preferred = (navigator.languages || [navigator.language])
    .map(code => /^zh/i.test(code) ? (/Hant|TW|HK|MO/i.test(code) ? 'zh-TW' : 'zh-CN') : code.split('-')[0])
    .find(code => Object.hasOwn(coveText, code));
  let saved;
  try { saved = localStorage.getItem('mochi.locale'); } catch {}
  const query = new URLSearchParams(location.search).get('lang');
  let words;

  // Keep the compact menu dismissible with either a tap or a keyboard.
  const menu = $('.menu');
  const nav = $('#nav');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });

  const zoom = $('#zoom');
  const photos = $('.photos');
  const dots = $('.dots');
  let current = 0;
  let buttons = [];
  let pageCount = 0;
  function at(index) {
    const first = buttons[0].getBoundingClientRect().left;
    return buttons[index].getBoundingClientRect().left - first;
  }
  function go(index, instant = false) {
    photos.scrollTo({left:at((index + pageCount) % pageCount),behavior:instant ? 'instant' : 'smooth'});
  }
  function updateDots() {
    const pos = Math.min(pageCount - 1, Math.round(photos.scrollLeft / at(1)));
    all('button', dots).forEach((b,i) => b.setAttribute('aria-current', String(i === pos)));
  }
  function resize() {
    const visible = Number(getComputedStyle(photos).getPropertyValue('--count'));
    const total = buttons.length - visible + 1;
    if (total !== pageCount) {
      pageCount = total;
      dots.replaceChildren();
      for (let i=0; i<total; i++) {
        const b = document.createElement('button');
        b.setAttribute('aria-label', words.view + ' · ' + words.shots[i]);
        b.onclick = () => go(i);
        dots.append(b);
      }
    }
    updateDots();
  }
  function openPhoto(index) {
    current = (index + buttons.length) % buttons.length;
    const image = $('img', buttons[current]);
    $('img', zoom).src = image.dataset.src;
    $('#caption').textContent = words.shots[current] + '  ·  ' + (current+1) + ' / ' + buttons.length;
    if (!zoom.open) zoom.showModal();
  }
  // Native lazy loading may pull in the whole gallery while the hero is still on screen.
  const galleryLoader = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    galleryLoader.disconnect();
    all('img[data-src]',photos).forEach(img => { img.src = img.dataset.src; });
  }, {rootMargin:'280px 0px'}) : null;
  function fillPhotos(lang) {
    photos.replaceChildren();
    buttons = words.shots.map((title,i) => {
      const b = document.createElement('button');
      const img = new Image(540,1174);
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = '';
      img.dataset.src = 'assets/screens/' + screens[lang] + '-0' + (i+1) + '.webp';
      if (!galleryLoader) img.src = img.dataset.src;
      b.append(img, title);
      b.onclick = () => openPhoto(i);
      photos.append(b);
      return b;
    });
    pageCount = 0;
    galleryLoader?.observe(photos);
    resize();
  }
  photos.addEventListener('scroll',updateDots,{passive:true});
  window.addEventListener('resize',resize);
  for (const [name,dir] of [['.back',-1],['.forward',1]]) {
    $(name,zoom).onclick = () => openPhoto(current+dir);
    $(name,$('.deck')).onclick = () => go(Math.round(photos.scrollLeft / at(1))+dir);
  }
  zoom.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') openPhoto(current+1);
    if (e.key === 'ArrowLeft') openPhoto(current-1);
  });
  let swipeStart;
  zoom.addEventListener('touchstart', e => { swipeStart = e.touches[0]; }, {passive:true});
  zoom.addEventListener('touchend', e => {
    if (!swipeStart) return;
    const dx = e.changedTouches[0].clientX - swipeStart.clientX;
    const dy = e.changedTouches[0].clientY - swipeStart.clientY;
    if (Math.abs(dx)>44 && Math.abs(dx)>Math.abs(dy)) openPhoto(current-Math.sign(dx));
    swipeStart = null;
  }, {passive:true});
  for (const dialog of all('dialog')) {
    $('.close',dialog).onclick = () => dialog.close();
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (dialog === zoom || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
  }

  // Keep native store links usable without JS. Load the public Apple listing only on request.
  const links = $('#links');
  const launch = $('.launch');
  const status = $('.status');
  const copy = $('.copy button');
  const fallback = $('.copy input');
  // Browser language is a storefront hint, independent of the page's text language.
  const country = navigator.language.match(/-([A-Z]{2})$/)?.[1] || 'US';
  const stateText = state => words[state].replace('{region}', country);
  let appleRequest, appleState;
  function choose(platform) {
    const link = $('.store[data-platform="' + platform + '"]');
    const store = platform === 'ios' ? 'App Store' : 'Google Play';
    all('.platforms button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.platform === platform)));
    launch.href = link.href;
    $('span', launch).textContent = store;
    for (const qr of all('[data-qr]')) {
      qr.toggleAttribute('hidden', qr.dataset.qr !== platform);
      if (qr.dataset.qr === platform) qr.setAttribute('aria-label', words.qr + ' ' + store);
    }
    fallback.hidden = true;
    $('span', copy).textContent = words.copy;
    status.textContent = stateText(platform === 'ios' ? appleState || 'checking' : 'android');
    if (platform === 'ios' && !appleState && !appleRequest) checkApple(link);
  }
  async function checkApple(link) {
    const id = link.pathname.split('/id').pop();
    const controller = new AbortController();
    appleRequest = controller;
    const timer = setTimeout(() => controller.abort(), 5000);
    let state = 'unknown';
    try {
      const res = await fetch('https://itunes.apple.com/lookup?id=' + id + '&country=' + country,
        {signal:controller.signal,referrerPolicy:'no-referrer',credentials:'omit'});
      if (!res.ok) throw Error('Lookup unavailable');
      const json = await res.json();
      if (json.results.some(app => String(app.trackId) === id && app.bundleId === 'com.tinagame.nonobeatch')) state = 'live';
      else if (json.resultCount === 0) state = 'ios';
    } catch {
      // Offline, blocked and timed out are all distinct from an unlisted game.
    } finally {
      clearTimeout(timer);
      appleRequest = null;
    }
    if (state !== 'unknown') appleState = state;
    if (launch.href === link.href) status.textContent = stateText(state);
    if (state === 'live') $('.availability').textContent = words.androidLiveIos;
  }
  function showLinks(e) {
    if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    const defaultPlatform = /iPhone|iPod|iPad|Mac/.test(navigator.userAgent) ? 'ios' : 'android';
    choose(e.currentTarget.dataset.platform || defaultPlatform);
    links.showModal();
  }
  all('.store,.nav-get').forEach(link => link.addEventListener('click', showLinks));
  all('.platforms button').forEach(b => b.onclick = () => choose(b.dataset.platform));
  copy.onclick = async () => {
    const url = launch.href;
    try {
      await navigator.clipboard.writeText(url);
      if (url === launch.href) $('span',copy).textContent = words.copied;
    } catch {
      if (url !== launch.href) return;
      fallback.value = url;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
    }
  };

  const wordmark = $('.wordmark');
  const logo = new Image();
  logo.alt = '';
  const letters = all('#letters tspan',wordmark);
  function show(lang) {
    words = coveText[lang];
    document.documentElement.lang = lang;
    document.title = words.title + ' · ' + words.support;
    $('meta[name=description]').content = words.hook + ' ' + words.story;
    all('[data-t]').forEach(el => { el.textContent = words[el.dataset.t]; });
    if (appleState === 'live') $('.availability').textContent = words.androidLiveIos;
    locale.value = lang;
    locale.setAttribute('aria-label',words.language);
    $('#languageName').textContent = locale.selectedOptions[0].textContent;
    for (const [selector,key] of [['.menu','menu'],['.back','prev'],['.forward','nextShot'],['.up','top'],['.close','close']]) {
      all(selector).forEach(b => b.setAttribute('aria-label',words[key]));
    }
    if (lang === 'zh-CN') {
      if (!logo.src) logo.src = 'assets/logo.webp';
      wordmark.replaceWith(logo);
    } else {
      logo.replaceWith(wordmark);
      const parts = lang === 'ja' ? ['もちもち','湾'] : lang === 'zh-TW' ? ['糯糯','海灣'] : ['Mochi ','Cove'];
      letters.forEach((node,i) => { node.textContent = parts[i]; });
    }
    fillPhotos(lang);
    window.initCovePlay(lang);
  }
  show([query,saved,preferred,'en'].find(l => Object.hasOwn(coveText, l)));
  locale.onchange = () => {
    show(locale.value);
    try { localStorage.setItem('mochi.locale',locale.value); } catch {}
    if (query) {
      const url = new URL(location.href);
      url.searchParams.set('lang', locale.value);
      history.replaceState(null, '', url);
    }
  };

  const hero = $('.hero');
  const fx = $('.sea-fx');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!motion.matches) {
    for (let i=0; i<17; i++) {
      const item = document.createElement('i');
      const bubble = i<10;
      item.className = bubble ? 'bubble' : 'shine';
      item.style.width = (bubble ? 10 + i*3 : 13 + i%5 * 5) + 'px';
      item.style.left = (i*37+2)%98 + '%';
      if (bubble) item.style.animationDuration = (9 + i%4*2) + 's';
      else item.style.top = (i*41+3)%84 + '%';
      item.style.animationDelay = -(i*2.43 % (bubble ? 10 : 3.2)) + 's';
      fx.append(item);
    }
  }
  // Small on-demand splash, never a persistent particle loop.
  hero.addEventListener('click', e => {
    if (motion.matches || e.target.closest('a,button') || hero.querySelector('.pop')) return;
    const rect = hero.getBoundingClientRect();
    for (let i=0; i<7; i++) {
      const spark = document.createElement('i');
      spark.className = 'shine pop';
      spark.style.cssText = 'left:' + (e.clientX-rect.left) + 'px;top:' + (e.clientY-rect.top)
        + 'px;width:' + (15+i%3*6) + 'px;--dx:' + (i-3)*28 + 'px;--dy:' + (-40-(i%3)*24) + 'px';
      if (i%2) spark.style.background = '#ffdf44';
      spark.setAttribute('aria-hidden','true');
      spark.onanimationend = spark.onanimationcancel = () => spark.remove();
      hero.append(spark);
    }
  });
  if ('IntersectionObserver' in window) {
    const pause = new IntersectionObserver(list => {
      for (const entry of list) entry.target.classList.toggle('offstage', !entry.isIntersecting);
    });
    for (const area of [hero,$('.gallery'),$('.play-zone')]) pause.observe(area);
  }
})();
