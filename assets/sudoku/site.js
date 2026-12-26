'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const languages = {
  'en-US': {
    checking:'Checking the App Store…', unavailable:'We couldn’t find the iOS version on the App Store yet. You can play a fruit puzzle here while you wait.',
    lookupFailed:'We couldn’t check availability. Try again or visit the App Store. The listing opens once the app is released.',
    code:'EN', home:'Daily challenge on the home screen', policy:'', fruits:['Cherries','Orange','Grapes','Apple'],
    empty:'Empty', row:'Row', col:'Column', right:'Nice!', wrong:'Give that square another try.', win:'Perfect! You solved it.',
    left:'left', boardTitle:'Sudoku Master • Fruit Sudoku, classic puzzles & daily challenges'
  },
  'zh-Hans': {
    appleDevices:'iPhone 和 iPad', checking:'正在查询 App Store…', unavailable:'暂未在 App Store 查到 iOS 版。上架后可从这里下载，先来一局水果数独吧！',
    direct:'在 App Store 查看', lookupFailed:'暂时无法确认上架状态。你可以重试，也可以直接到 App Store 查看。应用上架后才能打开详情页。', retry:'重新查询', playHere:'先试玩一局',
    code:'简中', home:'首页的每日挑战入口', policy:'zh/', nav:'首页导航', play:'试玩', modes:'游戏模式', support:'玩家支持', language:'选择语言', download:'下载游戏',
    title1:'给数独', title2:'加点水果味。', intro:'先来一局水果数独，再闯 600 个趣味关卡。\n每天一道新题，和全球玩家比拼速度。',
    get:'下载渠道', how:'怎么玩', demo:'水果数独试玩', board:'四行四列棋盘', choices:'选择水果', try:'试一试', another:'再来一局',
    features:'游戏亮点', stat1:'600 个关卡', sub1:'六种趣味玩法', stat2:'每日挑战', sub2:'全球每天同一道题', stat3:'全球排行榜', sub3:'冲击今日前三', stat4:'60 秒冲刺', sub4:'刷新个人纪录',
    choose:'挑一种你喜欢的玩法', fruit:'水果数独', fruitCopy:'从 4×4 棋盘开始，每行、每列、每个小宫都要放齐四种水果，不能重复。上面的试玩用的就是这条规则。',
    classic:'经典数独', classicCopy:'经典 9×9 棋盘，从入门到专家共五档难度。离线也能玩，可以记笔记、查看提示，没解完的题下次接着玩。',
    journey:'趣味闯关', journeyCopy:'水果派对、对角线、温度计、白点邻居、比大小和彩笼求和，每种玩法各 100 关。零失误、不用提示通关就能拿满三颗星。',
    daily:'每日挑战', dailyCopy:'每天 UTC 零点，全球一起解同一道题。联网登录后有一次正式冲榜机会，限时 10 分钟，三条命，没有提示。之后可反复练习，不影响排名。',
    sprint:'冲刺与限时', sprintCopy:'60 秒冲刺中，填对高亮格加 10 分，填错扣 3 秒。想挑战完整棋盘，也可以选择 3、5 或 10 分钟的限时模式。',
    help:'需要帮助？', contact:'联系玩家支持', q1:'不登录可以玩吗？', a1:'可以。游客能离线玩经典数独。登录后可以参加每日排名、在不同设备间同步进度。',
    q2:'第一次玩数独，怎么入门？', a2:'先找一行或一列只有一个空格的地方，看看缺哪一种水果或哪个数字。游戏内的引导关卡会带你从小棋盘逐步玩到 9×9。',
    q3:'为什么每天只能提交一次成绩？', a3:'每天每人只有一次正式挑战机会。之后可以继续练习，下一道正式挑战题会在 UTC 零点开放。',
    q4:'如何删除账号？', a4:'在游戏的设置里选择删除账号，也可以查看在线申请步骤。', privacy:'隐私政策', terms:'服务条款', delete:'删除账号',
    close:'关闭', rule:'每行、每列、每个 2×2 小宫各放四种不同的水果。看，上面这一行还缺一个苹果！',
    tap:'选中空格，点棋盘下方的水果填入。也可以用键盘上的数字键 1–4。', start:'开始试玩',
    fruits:['樱桃','橙子','葡萄','苹果'], empty:'空格', row:'行', col:'列', right:'答对了！', wrong:'换一种水果试试。', win:'太棒了，全部填对！', left:'格待填',
    boardTitle:'数独大师 • 水果数独、经典九宫格与每日挑战'
  },
  'zh-Hant': {
    appleDevices:'iPhone 和 iPad', checking:'正在查詢 App Store…', unavailable:'暫時找不到 iOS 版。上架後可從這裡下載，先來一局水果數獨吧！',
    direct:'在 App Store 查看', lookupFailed:'暫時無法確認上架狀態。你可以重試，也可以直接到 App Store 查看。上架後才能開啟產品頁面。', retry:'重新查詢', playHere:'先試玩一局',
    code:'繁中', home:'首頁的每日挑戰入口', policy:'zh_TW/', nav:'首頁導覽', play:'試玩', modes:'遊戲模式', support:'玩家支援', language:'選擇語言', download:'下載遊戲',
    title1:'給數獨', title2:'加點水果味。', intro:'先來一局水果數獨，再闖 600 個趣味關卡。\n每天一道新題，和全球玩家比拚速度。',
    get:'下載平台', how:'怎麼玩', demo:'水果數獨試玩', board:'四乘四棋盤', choices:'選擇水果', try:'試試看', another:'再玩一局',
    features:'遊戲特色', stat1:'600 個關卡', sub1:'六種趣味玩法', stat2:'每日挑戰', sub2:'全球每天同一道題', stat3:'全球排行榜', sub3:'挑戰今日前三名', stat4:'60 秒衝刺', sub4:'刷新個人紀錄',
    choose:'挑一種你喜歡的玩法', fruit:'水果數獨', fruitCopy:'從 4×4 棋盤開始，每列、每行、每個小宮都要放齊四種水果，不能重複。上面的試玩用的就是這條規則。',
    classic:'經典數獨', classicCopy:'經典 9×9 棋盤，從入門到專家共有五種難度。離線也能玩，你可以做筆記、查看提示，下次繼續解沒完成的題目。',
    journey:'趣味闖關', journeyCopy:'水果派對、對角線、溫度計、白點鄰居、比大小和彩籠求和，每種玩法各 100 關。零失誤、不用提示過關就能拿滿三顆星。',
    daily:'每日挑戰', dailyCopy:'每天 UTC 零點，全球一起解同一道題。連線登入後有一次正式挑戰機會，限時 10 分鐘，三條命，沒有提示。之後可反覆練習，不影響名次。',
    sprint:'衝刺與限時', sprintCopy:'60 秒衝刺中，填對指定格加 10 分，填錯扣 3 秒。想挑戰完整棋盤，也可以選擇 3、5 或 10 分鐘的限時模式。',
    help:'需要幫忙嗎？', contact:'聯絡玩家支援', q1:'不登入也能玩嗎？', a1:'可以。訪客能離線玩經典數獨。登入後可以參加每日排名，並在不同裝置間同步進度。',
    q2:'第一次玩數獨，怎麼開始？', a2:'先找只有一個空格的橫列或直行，看看缺哪種水果或哪個數字。遊戲內的教學關卡會帶你從小棋盤逐步玩到 9×9。',
    q3:'為什麼每天只能提交一次成績？', a3:'每天每人只有一次正式挑戰機會。之後可以繼續練習，下一道正式挑戰題會在 UTC 零點開放。',
    q4:'如何刪除帳號？', a4:'在遊戲設定裡選擇刪除帳號，也可以查看線上申請步驟。', privacy:'隱私權政策', terms:'服務條款', delete:'刪除帳號',
    close:'關閉', rule:'每列、每行、每個 2×2 小宮各放四種不同的水果。看，上面這一列還缺一個蘋果！',
    tap:'先選空格，再點棋盤下方的水果。也可以用鍵盤上的數字鍵 1–4。', start:'開始試玩',
    fruits:['櫻桃','柳橙','葡萄','蘋果'], empty:'空格', row:'列', col:'行', right:'答對了！', wrong:'換一種水果試試看。', win:'太棒了，全部填對！', left:'格待填',
    boardTitle:'數獨大師 • 水果數獨、經典九宮格與每日挑戰'
  }
};
const copy = $$('[data-text]');
const labels = $$('[data-label]');
for (const el of copy) languages['en-US'][el.dataset.text] = el.textContent;
for (const el of labels) languages['en-US'][el.dataset.label] = el.getAttribute('aria-label');

function preferredLanguage() {
  try {
    const saved = localStorage.getItem('sudoku-language');
    if (Object.hasOwn(languages, saved)) return saved;
  } catch { /* Browsing with storage disabled. */ }
  if (!/^zh/i.test(navigator.language)) return 'en-US';
  return /Hant|TW|HK|MO/i.test(navigator.language) ? 'zh-Hant' : 'zh-Hans';
}

let locale = preferredLanguage();
let strings = languages[locale];
const modes = $$('.options details');
let mode = 0;

function showMode(index) {
  mode = index;
  const choice = modes[index];
  const [left, right] = choice.dataset.props.split(' ');
  $('.showcase').dataset.mode = index;
  $('.prop.left').src = 'assets/sudoku/' + left + '.webp';
  $('.prop.right').src = 'assets/sudoku/' + right + '.webp';
  $('#screen').src = 'assets/sudoku/screens/' + locale + '-' + choice.dataset.screen + '.webp';
  $('#screen').alt = choice.dataset.screen === '06' ? strings.home : choice.querySelector('summary').textContent;
}
modes.forEach((item, index) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    for (const other of modes) if (other !== item) other.open = false;
    showMode(index);
  });
});

// Digits are clues. Letters a–d store the missing fruits 1–4.
// The first board reveals two extra clues to introduce the rule.
const puzzles = ['b3144a32124c34b1', '143bcb1d2ad343b1', '1c2d24a3c2da4a32',
  'bcd1a4c2d21c3a24', '3ba441c2b3daa4b3', 'adcb23da4a2c321d',
  '2dcac1db42a3a32d', 'a4b33ba4bcdad13b'];
const fruitNames = ['cherry','orange','grapes','apple'];
const board = $('#board');
const answers = $('#answers');
const next = $('#next');
const demo = $('.demo');
const feedback = $('#feedback');
const rules = $('#rules');
let number = 0;
let cells = [];
let selected = 5;
let result = '';
const missing = () => cells.filter(value => !value).length;

function fruitImage(id) {
  const img = new Image();
  img.src = 'assets/sudoku/' + fruitNames[id - 1] + '.webp';
  img.alt = '';
  img.dataset.fruit = id;
  return img;
}

function startPuzzle() {
  cells = Array.from(puzzles[number], c => Number(c) || 0);
  selected = number === 0 ? 5 : cells.indexOf(0);
  result = '';
  board.replaceChildren();
  cells.forEach((value, i) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'cell';
    if (value) cell.append(fruitImage(value));
    cell.addEventListener('click', () => {
      selected = i;
      result = '';
      draw();
    });
    board.append(cell);
  });
  draw();
}

function draw() {
  const remaining = missing();
  [...board.children].forEach((cell, i) => {
    const fruit = cells[i];
    const pos = strings.row + ' ' + (1 + (i >> 2)) + ', ' + strings.col + ' ' + (1 + i % 4);
    cell.setAttribute('aria-label', pos + ', ' + (fruit ? strings.fruits[fruit - 1] : strings.empty));
    cell.disabled = !!fruit;
    if (fruit) cell.removeAttribute('aria-pressed');
    else cell.setAttribute('aria-pressed', String(i === selected));
  });
  [...answers.children].forEach((button, i) => {
    button.setAttribute('aria-label', strings.fruits[i]);
  });
  answers.hidden = !remaining;
  next.hidden = !!remaining;
  demo.classList.toggle('done', !remaining);
  $('.nudge').hidden = !!result || !remaining;
  feedback.classList.toggle('error', result === 'wrong');
  feedback.textContent = result === 'right'
    ? strings.right + ' ' + remaining + ' ' + strings.left
    : strings[result] || '';
}

function play(id) {
  if (selected < 0) return;
  if (puzzles[number].charCodeAt(selected) - 96 !== id) {
    result = 'wrong';
    draw();
    return;
  }
  const cell = board.children[selected];
  cells[selected] = id;
  cell.append(fruitImage(id));
  cell.classList.add('placed');
  selected = cells.indexOf(0);
  result = selected < 0 ? 'win' : 'right';
  draw();
  if (selected < 0) next.focus({preventScroll:true});
}

fruitNames.forEach((name, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-keyshortcuts', i + 1);
  button.append(fruitImage(i + 1));
  button.addEventListener('click', () => play(i + 1));
  answers.append(button);
});
next.addEventListener('click', () => {
  number = (number + 1) % puzzles.length;
  startPuzzle();
  board.children[selected].focus({preventScroll:true});
});
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
      rules.open || downloads.open || event.target.closest('select,input,textarea,[contenteditable]') || !/^[1-4]$/.test(event.key)) return;
  const bounds = board.getBoundingClientRect();
  if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
  const focused = board.contains(document.activeElement);
  play(Number(event.key));
  if (focused && selected >= 0) board.children[selected].focus({preventScroll:true});
});
$('nav a[href="#puzzle"]').addEventListener('click', event => {
  event.preventDefault();
  focusGame();
});
function focusGame() {
  demo.scrollIntoView({block:'nearest'});
  (selected < 0 ? next : board.children[selected]).focus({preventScroll:true});
}
$('.how').addEventListener('click', () => {
  rules.returnValue = '';
  rules.showModal();
});
rules.addEventListener('close', () => {
  if (rules.returnValue === 'start') focusGame();
});

const downloads = $('#downloads');
const platforms = $('.platforms');
const statusText = $('#availability');
const retry = $('#retry');
const playHere = $('#downloads [value="start"]');
const apple = $('#stores .ios');
const direct = $('#apple-direct');
direct.href = apple.href;
let lookup;

function openDownloads() {
  if (!downloads.open) {
    downloads.returnValue = '';
    downloads.showModal();
  }
}
$('.nav-download').addEventListener('click', event => {
  event.preventDefault();
  platforms.replaceChildren(...$$('#stores a').map(link => link.cloneNode(true)));
  platforms.querySelector('.ios').addEventListener('click', checkApple);
  statusText.textContent = '';
  direct.hidden = playHere.hidden = retry.hidden = true;
  openDownloads();
});

// Apple's cross-site callback runs in an isolated document, only after a tap.
// Accept messages from this frame alone. Never navigate to a URL from the response.
function checkApple(event) {
  event.preventDefault();
  if (lookup) return;
  platforms.replaceChildren();
  direct.hidden = playHere.hidden = retry.hidden = true;
  statusText.textContent = strings.checking;
  openDownloads();

  const id = apple.pathname.split('/id').pop();
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = 'App Store';
  frame.sandbox = 'allow-scripts';
  frame.referrerPolicy = 'no-referrer';
  const timer = setTimeout(() => finish(null), 5000);
  function receive(message) {
    if (message.source === frame.contentWindow && message.origin === 'null') {
      finish(message.data?.results);
    }
  }
  function stop() {
    clearTimeout(timer);
    window.removeEventListener('message', receive);
    frame.remove();
    lookup = null;
  }
  function finish(results) {
    stop();
    if (!downloads.open) return;
    if (!Array.isArray(results)) {
      statusText.textContent = strings.lookupFailed;
      direct.hidden = retry.hidden = false;
    } else if (results.some(app => String(app?.trackId) === id && app.bundleId === 'com.tinagame.sudoku')) {
      downloads.close();
      location.assign(apple.href);
      return;
    } else {
      statusText.textContent = strings.unavailable;
    }
    playHere.hidden = false;
  }
  lookup = stop;
  window.addEventListener('message', receive);
  frame.srcdoc = '<script>function appleResult(data){parent.postMessage(data,"*")}<\/script>' +
    '<script referrerpolicy="no-referrer" onerror="appleResult(null)" src="https://itunes.apple.com/lookup?id=' +
    encodeURIComponent(id) + '&amp;country=us&amp;entity=software&amp;callback=appleResult"><\/script>';
  document.body.append(frame);
}
apple.addEventListener('click', checkApple);
retry.addEventListener('click', checkApple);
downloads.addEventListener('close', () => {
  lookup?.();
  if (downloads.returnValue === 'start') focusGame();
});

function setLanguage(code) {
  locale = code;
  strings = languages[locale];
  document.documentElement.lang = locale;
  document.title = strings.boardTitle;
  $('#lang').value = locale;
  $('#langName').textContent = strings.code;
  for (const el of copy) el.textContent = strings[el.dataset.text];
  for (const el of labels) el.setAttribute('aria-label', strings[el.dataset.label]);
  for (const link of $$('[data-policy]')) {
    link.href = 'https://flutterappspro.web.app/' + strings.policy + link.dataset.policy + '.html';
  }
  showMode(mode);
  draw();
}
$('#lang').addEventListener('change', e => {
  setLanguage(e.target.value);
  try { localStorage.setItem('sudoku-language', locale); } catch { /* Use this page only. */ }
});
startPuzzle();
setLanguage(locale);
