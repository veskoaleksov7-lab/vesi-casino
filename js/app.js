/* ═══════════════════════════════════════════════════════════════
   VESI CASINO — APP.JS
   Interactive logic: live counters, sliders, i18n, modals
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ───────────────────────────────────────────────
   1. TRANSLATIONS (BG / EN)
─────────────────────────────────────────────── */
const translations = {
  bg: {
    // Header / Nav
    casino:          'Казино',
    sport:           'Спорт',
    balance:         'Баланс',
    wallet:          'Портфейл',
    // Sidebar
    promotions:      'Промоции',
    weekly_tombola:  'Седмична Томбола',
    weekly_race:     'Седмично Надпреварване',
    drop_rewards:    'Падащи Награди',
    see_all:         '→ Виж всички',
    affiliate:       'Афилиейт',
    vip_club:        'VIP Клуб',
    blog:            'Блог',
    forum:           'Форум',
    sponsorships:    'Спонсорства',
    partner_sports:  'Спортни Партньори',
    partner_esports: 'Е-Спорт Партньори',
    responsible_gaming: 'Отговорна Игра',
    live_support:    'Поддръжка на живо',
    // Profile
    level:           'Ниво: Бронз',
    vip_progress:    'VIP Прогрес',
    level_none:      'Няма',
    level_bronze:    'Бронз',
    level_silver:    'Сребро',
    // Banners
    casino_tag:      '🎰 КАЗИНО',
    banner_casino_title: 'Играй. Спечели. Повтори.',
    banner_casino_sub:   'Стотици слотове и live маси',
    playing_now:     'играчи онлайн',
    sport_tag:       '⚽ СПОРТ',
    banner_sport_title:  'Залагай на живо',
    banner_sport_sub:    '50+ спорта, хиляди събития',
    betting_now:     'залагат сега',
    // Search
    search_placeholder: 'Търси игра...',
    filter_all:      'Всички',
    filter_slots:    'Слотове',
    filter_live:     'На Живо',
    filter_table:    'Маса',
    filter_jackpot:  'Jackpot',
    // Games section
    trending_games:  'Популярни Игри',
    game_dragon:     'Дракон на Съдбата',
    game_sphinx:     'Златният Сфинкс',
    game_neon:       'Неон Раш',
    game_lucky:      'Щастливи Седмици',
    playing:         'играят',
    in_progress:     'В Процес',
    coming_soon_sub: 'Очаквайте скоро',
    game_blackjack:  'Блекджек Про',
    game_mega_jackpot:'Мега Джакпот',
    game_roulette:   'Европейска Рулетка',
    game_baccarat:   'Бакара Live',
    game_space:      'Космически Слот',
    game_poker:      "Texas Hold'em",
    play:            'Играй',
    // Sports
    trending_sports: 'Популярни Спортове',
    sport_football:  'Футбол',
    sport_basketball:'Баскетбол',
    sport_tennis:    'Тенис',
    sport_hockey:    'Хокей на Лед',
    sport_amerfootball: 'Американски Футбол',
    sport_baseball:  'Бейзбол',
    sport_cricket:   'Крикет',
    events:          'събития',
    // VesiCoin
    vsc_subtitle:    'Официалната Криптовалута на Vesi Casino',
    current_rate:    'Текущ курс:',
    market_cap:      'Пазарна Кап.',
    holders:         'Притежатели',
    volume_24h:      'Обем 24ч',
    buy_vsc:         '💰 Купи VSC',
    learn_more:      'Научи Повече',
    chart_label:     'Цена — последните 7 дни',
    // Wallet modal
    wallet_title:    'Портфейл — VesiCoin',
    deposit:         'Депозит',
    withdraw:        'Теглене',
    your_address:    'Вашият VSC Адрес:',
  },
  en: {
    // Header / Nav
    casino:          'Casino',
    sport:           'Sport',
    balance:         'Balance',
    wallet:          'Wallet',
    // Sidebar
    promotions:      'Promotions',
    weekly_tombola:  'Weekly Lottery',
    weekly_race:     'Weekly Race',
    drop_rewards:    'Drop Rewards',
    see_all:         '→ See All',
    affiliate:       'Affiliate',
    vip_club:        'VIP Club',
    blog:            'Blog',
    forum:           'Forum',
    sponsorships:    'Sponsorships',
    partner_sports:  'Sports Partners',
    partner_esports: 'E-Sports Partners',
    responsible_gaming: 'Responsible Gaming',
    live_support:    'Live Support',
    // Profile
    level:           'Level: Bronze',
    vip_progress:    'VIP Progress',
    level_none:      'None',
    level_bronze:    'Bronze',
    level_silver:    'Silver',
    // Banners
    casino_tag:      '🎰 CASINO',
    banner_casino_title: 'Play. Win. Repeat.',
    banner_casino_sub:   'Hundreds of slots & live tables',
    playing_now:     'players online',
    sport_tag:       '⚽ SPORTS',
    banner_sport_title:  'Bet Live',
    banner_sport_sub:    '50+ sports, thousands of events',
    betting_now:     'betting now',
    // Search
    search_placeholder: 'Search game...',
    filter_all:      'All',
    filter_slots:    'Slots',
    filter_live:     'Live',
    filter_table:    'Table',
    filter_jackpot:  'Jackpot',
    // Games
    trending_games:  'Trending Games',
    game_dragon:     "Dragon's Fate",
    game_sphinx:     'Golden Sphinx',
    game_neon:       'Neon Rush',
    game_lucky:      'Lucky Sevens',
    playing:         'playing',
    in_progress:     'In Progress',
    coming_soon_sub: 'Coming soon',
    game_blackjack:  'Blackjack Pro',
    game_mega_jackpot:'Mega Jackpot',
    game_roulette:   'European Roulette',
    game_baccarat:   'Baccarat Live',
    game_space:      'Space Slot',
    game_poker:      "Texas Hold'em",
    play:            'Play',
    // Sports
    trending_sports: 'Trending Sports',
    sport_football:  'Football',
    sport_basketball:'Basketball',
    sport_tennis:    'Tennis',
    sport_hockey:    'Ice Hockey',
    sport_amerfootball: 'American Football',
    sport_baseball:  'Baseball',
    sport_cricket:   'Cricket',
    events:          'events',
    // VesiCoin
    vsc_subtitle:    'The Official Cryptocurrency of Vesi Casino',
    current_rate:    'Current Rate:',
    market_cap:      'Market Cap',
    holders:         'Holders',
    volume_24h:      '24h Volume',
    buy_vsc:         '💰 Buy VSC',
    learn_more:      'Learn More',
    chart_label:     'Price — last 7 days',
    // Wallet modal
    wallet_title:    'Wallet — VesiCoin',
    deposit:         'Deposit',
    withdraw:        'Withdraw',
    your_address:    'Your VSC Address:',
  }
};

let currentLang = 'bg';

function applyTranslations(lang) {
  currentLang = lang;
  const t = translations[lang];

  // data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  // Update html lang
  document.documentElement.lang = lang;

  // Sync language controls
  const langCode = document.getElementById('langCode');
  const langFlag = document.getElementById('langFlag');
  const sidebarLang = document.getElementById('sidebarLang');

  if (lang === 'bg') {
    if (langCode) langCode.textContent = 'БГ';
    if (langFlag) langFlag.textContent = '🇧🇬';
  } else {
    if (langCode) langCode.textContent = 'EN';
    if (langFlag) langFlag.textContent = '🇬🇧';
  }
  if (sidebarLang) sidebarLang.value = lang;
}


/* ───────────────────────────────────────────────
   2. LIVE COUNTERS
─────────────────────────────────────────────── */
function randomDelta(max = 7) {
  return Math.floor(Math.random() * max * 2) - max;
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function formatNumber(n) {
  return n.toLocaleString('bg-BG');
}

let casinoCount = 2847;
let sportCount  = 1203;

function updateBannerCounts() {
  casinoCount = clamp(casinoCount + randomDelta(8), 2500, 3400);
  sportCount  = clamp(sportCount  + randomDelta(5), 900,  1500);

  const ccEl = document.getElementById('casinoCount');
  const scEl = document.getElementById('sportCount');
  if (ccEl) ccEl.textContent = formatNumber(casinoCount);
  if (scEl) scEl.textContent = formatNumber(sportCount);
}

// Player counts on game cards
function updateGamePlayerCounts() {
  document.querySelectorAll('.player-count').forEach(el => {
    const base = parseInt(el.getAttribute('data-base'), 10) || 200;
    const newCount = clamp(base + randomDelta(15), Math.max(50, base - 60), base + 80);
    el.setAttribute('data-base', newCount);
    const playingText = translations[currentLang].playing || 'играят';
    el.textContent = `${newCount} ${playingText}`;
    // Re-insert live dot (since we replaced textContent)
    el.insertAdjacentHTML('afterbegin', '<span class="live-dot-mini" style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#22C55E;box-shadow:0 0 6px #22C55E;animation:pulse 2s infinite;margin-right:4px;"></span>');
  });
}

// Sports event counts
const sportEventIds = {
  evFootball: [230, 265], evBasket: [75, 100], evTennis: [120, 150],
  evLol: [35, 55], evHockey: [45, 70], evAmer: [22, 38],
  evBaseball: [60, 85], evCricket: [25, 45]
};

function updateSportCounts() {
  Object.entries(sportEventIds).forEach(([id, [min, max]]) => {
    const el = document.getElementById(id);
    if (el) {
      const current = parseInt(el.textContent, 10);
      const newVal = clamp(current + randomDelta(3), min, max);
      el.textContent = newVal;
    }
  });
}

// VSC Rate simulation
let vscRate = 0.847;
function updateVscRate() {
  const delta = (Math.random() - 0.48) * 0.012;
  vscRate = Math.max(0.60, Math.min(1.20, vscRate + delta));
  const rateEl = document.getElementById('vscRate');
  const changeEl = document.getElementById('vscChange');
  if (rateEl) rateEl.textContent = `1 VSC = $${vscRate.toFixed(3)}`;

  const changePct = ((delta / (vscRate - delta)) * 100).toFixed(2);
  if (changeEl) {
    if (delta >= 0) {
      changeEl.textContent = `▲ +${Math.abs(changePct)}%`;
      changeEl.className = 'vsc-rate-change positive';
    } else {
      changeEl.textContent = `▼ -${Math.abs(changePct)}%`;
      changeEl.className = 'vsc-rate-change negative';
    }
  }
}

// Start all live updates
function startLiveUpdates() {
  setInterval(updateBannerCounts, 3000);
  setInterval(updateGamePlayerCounts, 4000);
  setInterval(updateSportCounts, 5000);
  setInterval(updateVscRate, 6000);
}


/* ───────────────────────────────────────────────
   3. VSC CHART (Canvas)
─────────────────────────────────────────────── */
function drawVscChart() {
  const canvas = document.getElementById('vscChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Generate 7-day price data
  const data = [0.71, 0.78, 0.74, 0.82, 0.80, 0.84, 0.847];
  const min = Math.min(...data) * 0.97;
  const max = Math.max(...data) * 1.03;

  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  ctx.roundRect(0, 0, w, h, 10);
  ctx.fill();

  const padX = 16, padY = 12;
  const chartW = w - padX * 2;
  const chartH = h - padY * 2;

  const points = data.map((v, i) => ({
    x: padX + (i / (data.length - 1)) * chartW,
    y: padY + chartH - ((v - min) / (max - min)) * chartH
  }));

  // Gradient fill
  const gradient = ctx.createLinearGradient(0, padY, 0, h - padY);
  gradient.addColorStop(0, 'rgba(232, 137, 74, 0.35)');
  gradient.addColorStop(1, 'rgba(232, 137, 74, 0.0)');

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    const cp1x = (points[i - 1].x + points[i].x) / 2;
    ctx.bezierCurveTo(cp1x, points[i - 1].y, cp1x, points[i].y, points[i].x, points[i].y);
  }
  ctx.lineTo(points[points.length - 1].x, h - padY);
  ctx.lineTo(points[0].x, h - padY);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    const cp1x = (points[i - 1].x + points[i].x) / 2;
    ctx.bezierCurveTo(cp1x, points[i - 1].y, cp1x, points[i].y, points[i].x, points[i].y);
  }
  ctx.strokeStyle = '#E8894A';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Dot on last point
  const last = points[points.length - 1];
  ctx.beginPath();
  ctx.arc(last.x, last.y, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#E8894A';
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Day labels
  const days = currentLang === 'bg'
    ? ['Пон', 'Вт', 'Ср', 'Чет', 'Пет', 'Съб', 'Нед']
    : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  ctx.fillStyle = 'rgba(160,160,184,0.7)';
  ctx.font = '9px Inter, sans-serif';
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.fillText(days[i], p.x, h - 2);
  });
}


/* ───────────────────────────────────────────────
   4. SLIDERS
─────────────────────────────────────────────── */
function initSlider(sliderId, leftBtnId, rightBtnId, cardWidth = 206) {
  const slider = document.getElementById(sliderId);
  const leftBtn = document.getElementById(leftBtnId);
  const rightBtn = document.getElementById(rightBtnId);
  if (!slider || !leftBtn || !rightBtn) return;

  let position = 0;
  const gap = 16;
  const step = cardWidth + gap;

  function getMaxScroll() {
    return slider.scrollWidth - slider.parentElement.offsetWidth;
  }

  function update() {
    const maxScroll = getMaxScroll();
    position = clamp(position, 0, maxScroll);
    slider.style.transform = `translateX(-${position}px)`;
    leftBtn.style.opacity = position <= 0 ? '0.4' : '1';
    rightBtn.style.opacity = position >= maxScroll ? '0.4' : '1';
  }

  leftBtn.addEventListener('click', () => { position -= step; update(); });
  rightBtn.addEventListener('click', () => { position += step; update(); });

  // Touch / drag support
  let startX = 0, isDragging = false;
  slider.parentElement.addEventListener('mousedown', e => { startX = e.clientX; isDragging = true; slider.style.transition = 'none'; });
  window.addEventListener('mouseup', () => { isDragging = false; slider.style.transition = ''; update(); });
  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const diff = startX - e.clientX;
    position += diff * 0.6;
    startX = e.clientX;
    slider.style.transform = `translateX(-${Math.max(0, position)}px)`;
  });

  update();
}


/* ───────────────────────────────────────────────
   5. SIDEBAR
─────────────────────────────────────────────── */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const hamburger = document.getElementById('hamburgerBtn');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('open');
  }
  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  }

  if (hamburger) hamburger.addEventListener('click', () => {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  });
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Collapsible sections
  function initToggle(toggleId, menuId) {
    const toggle = document.getElementById(toggleId);
    const menu = document.getElementById(menuId);
    if (!toggle || !menu) return;
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.contains('open');
      menu.classList.toggle('open', !isOpen);
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  initToggle('promoToggle', 'promoMenu');
  initToggle('sponsorToggle', 'sponsorMenu');

  // Sidebar language select
  const sidebarLang = document.getElementById('sidebarLang');
  if (sidebarLang) {
    sidebarLang.addEventListener('change', e => {
      applyTranslations(e.target.value);
      drawVscChart();
    });
  }
}


/* ───────────────────────────────────────────────
   6. HEADER TABS
─────────────────────────────────────────────── */
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
}


/* ───────────────────────────────────────────────
   7. LANGUAGE TOGGLE (Header button)
─────────────────────────────────────────────── */
function initLangToggle() {
  const langToggle = document.getElementById('langToggle');
  if (!langToggle) return;
  langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'bg' ? 'en' : 'bg';
    applyTranslations(newLang);
    drawVscChart();
  });
}


/* ───────────────────────────────────────────────
   8. WALLET MODAL
─────────────────────────────────────────────── */
function initWalletModal() {
  const modal = document.getElementById('walletModal');
  const openBtns = [
    document.getElementById('walletBtn'),
    document.getElementById('balanceWidget'),
    document.getElementById('buyVscBtn'),
  ];
  const closeBtn = document.getElementById('walletClose');

  function openModal() { modal.classList.add('open'); }
  function closeModal() { modal.classList.remove('open'); }

  openBtns.forEach(btn => btn && btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // Copy address
  const copyBtn = document.getElementById('copyAddr');
  const walletAddr = document.getElementById('walletAddress');
  if (copyBtn && walletAddr) {
    copyBtn.addEventListener('click', () => {
      const addr = walletAddr.textContent;
      navigator.clipboard.writeText(addr).then(() => {
        copyBtn.textContent = '✅';
        setTimeout(() => { copyBtn.textContent = '📋'; }, 1500);
      }).catch(() => {
        copyBtn.textContent = '✅';
        setTimeout(() => { copyBtn.textContent = '📋'; }, 1500);
      });
    });
  }
}


/* ───────────────────────────────────────────────
   9. FAVOURITE BUTTON
─────────────────────────────────────────────── */
function initFavButton() {
  const favBtn = document.getElementById('favBtn');
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      favBtn.classList.toggle('active');
    });
  }
}


/* ───────────────────────────────────────────────
   10. SEARCH FILTER
─────────────────────────────────────────────── */
function initSearch() {
  const searchInput = document.getElementById('gameSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', e => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('.game-card').forEach(card => {
      const title = card.querySelector('.game-title');
      if (!title) return;
      const text = title.textContent.toLowerCase();
      card.style.display = text.includes(query) || query === '' ? '' : 'none';
    });
  });
}


/* ───────────────────────────────────────────────
   11. PROFILE BUTTON (quick toggle)
─────────────────────────────────────────────── */
function initProfileButton() {
  const profileBtn = document.getElementById('profileBtn');
  const profileCard = document.getElementById('profileCard');
  if (profileBtn && profileCard) {
    profileBtn.addEventListener('click', () => {
      profileCard.style.boxShadow = profileCard.style.boxShadow
        ? '' : '0 0 0 3px var(--accent)';
      profileCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
}


/* ───────────────────────────────────────────────
   12. SCROLL ANIMATIONS (Intersection Observer)
─────────────────────────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.game-card, .sport-card, .promo-banner').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    observer.observe(el);
  });
}


/* ───────────────────────────────────────────────
   13. LEARN MORE BUTTON
─────────────────────────────────────────────── */
function initLearnMore() {
  const learnBtn = document.getElementById('learnVscBtn');
  if (learnBtn) {
    learnBtn.addEventListener('click', () => {
      document.getElementById('sectionVesiCoin').scrollIntoView({ behavior: 'smooth' });
    });
  }
}


/* ───────────────────────────────────────────────
   INIT
─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Apply default language
  applyTranslations('bg');

  // Init all modules
  initSidebar();
  initTabs();
  initLangToggle();
  initWalletModal();
  initFavButton();
  initSearch();
  initProfileButton();
  initLearnMore();

  // Sliders
  initSlider('gamesSlider', 'gamesLeft', 'gamesRight', 190);
  initSlider('sportsSlider', 'sportsLeft', 'sportsRight', 160);

  // Canvas chart
  drawVscChart();

  // Start live updates
  startLiveUpdates();

  // Scroll animations
  initScrollAnimations();

  // Trigger first game count update
  setTimeout(updateGamePlayerCounts, 500);

  console.log('%c🎰 Vesi Casino Lobby — Ready!', 'color:#E8894A;font-size:16px;font-weight:bold;');
});
