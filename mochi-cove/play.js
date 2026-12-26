(() => {
  const copy = {
    en: {
      title: 'Match the treasures', undo: 'Undo', restart: 'Shuffle and restart', replay: 'Play again',
      won: 'Beach cleared!', full: 'Tray full', pairs: 'Sets', tray: 'Tray', empty: 'Empty',
      names: ['Starfish', 'Conch', 'Duck', 'Seashell', 'Turtle'],
    },
    fr: {
      title: 'Associe les trésors', undo: 'Annuler', restart: 'Mélanger et recommencer', replay: 'Rejouer',
      won: 'Plage nettoyée !', full: 'Plateau plein', pairs: 'Trios', tray: 'Plateau', empty: 'Vide',
      names: ['Étoile de mer', 'Conque', 'Canard', 'Coquillage', 'Tortue'],
    },
    de: {
      title: 'Finde die Schätze', undo: 'Rückgängig', restart: 'Mischen und neu starten', replay: 'Nochmal',
      won: 'Strand geräumt!', full: 'Ablage voll', pairs: 'Dreiergruppen', tray: 'Ablage', empty: 'Leer',
      names: ['Seestern', 'Schneckenhaus', 'Ente', 'Muschel', 'Schildkröte'],
    },
    ja: {
      title: 'お宝をそろえよう', undo: '一手戻す', restart: 'シャッフルしてやり直す', replay: 'もう一度',
      won: 'クリア！', full: 'トレイがいっぱい', pairs: 'セット', tray: 'トレイ', empty: '空き',
      names: ['ヒトデ', '巻き貝', 'アヒル', '貝がら', 'ウミガメ'],
    },
    'zh-CN': {
      title: '沙滩寻宝', undo: '撤销', restart: '洗牌重开', replay: '再玩一局',
      won: '沙滩清空啦！', full: '槽位已满', pairs: '消除组数', tray: '收集槽', empty: '空',
      names: ['海星', '海螺', '小黄鸭', '贝壳', '海龟'],
    },
    'zh-TW': {
      title: '沙灘尋寶', undo: '復原', restart: '洗牌重開', replay: '再玩一局',
      won: '沙灘清空啦！', full: '欄位已滿', pairs: '消除組數', tray: '收集欄', empty: '空',
      names: ['海星', '海螺', '小黃鴨', '貝殼', '海龜'],
    },
  };
  let updateLanguage;

  function create(root) {
    const icon = (path) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
    const star = icon('M12 2 15.1 8.5 22.5 9.6 17.2 14.7 18.4 22 12 18.5 5.6 22 6.8 14.7 1.5 9.6 8.9 8.5Z');
    const restart = icon('M4 4v6h6 M4.3 10a8.1 8.1 0 1 1 .9 6');
    const undo = icon('M9 5 3 11l6 6 M4 11h10c4 0 7 3 7 7v1');
    const gem = (type) => `<img width="88" height="88" draggable="false" loading="lazy" alt="" src="assets/gem${type}.webp">`;
    const deck = Array.from({length: 15}, (_, i) => i % 5);
    const moves = [];
    let labels;
    root.setAttribute('role', 'group');
    root.innerHTML = `
      <div class="mc-head">
        <span class="mc-stars" aria-hidden="true">${star.repeat(5)}</span>
        <span class="mc-count" aria-hidden="true"></span>
        <button type="button" class="mc-undo">${undo}</button>
        <button type="button" class="mc-reset">${restart}</button>
      </div>
      <div class="mc-sand">
        ${'<button type="button" class="mc-piece"></button>'.repeat(deck.length)}
        <div class="mc-result" hidden><strong></strong><button type="button" class="mc-replay"></button></div>
      </div>
      <div class="mc-tray" aria-hidden="true">${'<span></span>'.repeat(6)}</div>
      <span role="status" class="mc-status" aria-atomic="true"></span>`;
    const get = (name) => root.querySelector('.mc-' + name);
    const tiles = [...root.querySelectorAll('.mc-piece')];
    const slots = get('tray').children;
    const stars = get('stars').children;
    const message = get('result');
    const replay = get('replay');
    const back = get('undo');

    function draw(animate = false) {
      // Replaying at most 15 indices also restores a triple on undo.
      let tray = [];
      let sets = 0;
      let matched = false;
      for (const i of moves) {
        const item = deck[i];
        tray.push(item);
        matched = tray.filter(type => type === item).length === 3;
        if (matched) {
          tray = tray.filter(type => type !== item);
          sets++;
        }
      }
      const end = sets === 5 ? 'won' : tray.length === slots.length ? 'full' : '';
      root.dataset.state = end || 'playing';
      tiles.forEach((tile, i) => {
        tile.disabled = !!end || moves.includes(i);
        tile.classList.toggle('taken', moves.includes(i));
        tile.classList.toggle('matched', animate && matched && i === moves[moves.length - 1]);
        tile.setAttribute('aria-label', labels.names[deck[i]] + ' · ' + (i + 1));
      });
      for (const [i, slot] of Array.from(slots).entries()) {
        const item = tray[i];
        if (slot.dataset.item !== String(item)) {
          slot.dataset.item = String(item);
          slot.innerHTML = item === undefined ? '' : gem(item);
        }
        slot.classList.toggle('land', animate && !matched && i === tray.length - 1);
      }
      Array.from(stars).forEach((el, i) => el.classList.toggle('lit', i < sets));
      get('count').textContent = sets + ' / 5';
      back.disabled = !moves.length;
      message.hidden = !end;
      message.firstElementChild.textContent = end ? labels[end] : '';
      const held = tray.map(type => labels.names[type]).join(', ') || labels.empty;
      get('status').textContent = [labels[end], labels.pairs + ' ' + sets + '/5', labels.tray + ' ' + tray.length + '/6', held].filter(Boolean).join(' · ');
    }

    function shuffle() {
      moves.length = 0;
      for (let i = deck.length - 1; i > 0; --i) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      tiles.forEach((tile, i) => {
        tile.dataset.gem = deck[i];
        tile.innerHTML = gem(deck[i]);
      });
      draw();
    }

    tiles.forEach((tile, i) => {
      tile.addEventListener('click', event => {
        if (tile.disabled) return;
        moves.push(i);
        draw(true);
        if (event.detail === 0) {
          const next = tiles.slice(i + 1).concat(tiles.slice(0, i)).find(el => !el.disabled);
          (next || replay).focus();
        }
      });
    });
    back.onclick = event => {
      const i = moves.pop();
      draw();
      if (event.detail === 0 && i !== undefined) tiles[i].focus();
    };
    get('reset').onclick = shuffle;
    replay.onclick = event => {
      shuffle();
      if (event.detail === 0) tiles[0].focus();
    };

    return lang => {
      const first = !labels;
      labels = copy[lang] || copy.en;
      root.setAttribute('aria-label', labels.title);
      replay.textContent = labels.replay;
      for (const [el, title] of [[back, labels.undo], [get('reset'), labels.restart]]) {
        el.title = title;
        el.setAttribute('aria-label', title);
      }
      if (first) shuffle();
      else draw();
    };
  }

  window.initCovePlay = lang => {
    const root = document.getElementById('mini');
    if (!root) return;
    if (!updateLanguage) updateLanguage = create(root);
    updateLanguage(lang);
  };
})();
