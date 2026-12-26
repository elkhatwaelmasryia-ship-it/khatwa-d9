/* ============ الخطوة أكاديمي — Material You prototype (core) ============ */

const APP = {
  settings: loadSettings(),
  st: null,
  route: { name: 'home', params: [] },
  ready: false
};

function loadState() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(STATE_KEY) || '{}'); } catch (e) { s = {}; }
  return Object.assign({
    authed: false, role: 'student', enrolled: ['c1', 'c6'], saved: ['c2'],
    notes: {}, ratings: {}, done: {}, cart: [], quiz: {}, readNotif: false, route: '#/home'
  }, s);
}
function saveState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(APP.st)); } catch (e) {}
}
APP.st = loadState();

/* ---------- helpers ---------- */
const $ = (s, root) => (root || document).querySelector(s);
const $$ = (s, root) => Array.from((root || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Number(n || 0).toLocaleString('en-US');
function priceHTML(n, old, cls) {
  if (!n) return '<span class="price ' + (cls || '') + '">' + t('free') + '</span>';
  return '<span class="price ' + (cls || '') + '">' + fmt(n) + '<span class="cur">ج.م</span>' +
    (old ? '<span class="old">' + fmt(old) + '</span>' : '') + '</span>';
}
function starsHTML(r) {
  const full = Math.round(r);
  let out = '<span class="stars">';
  for (let i = 1; i <= 5; i++) out += '<span class="ic ' + (i <= full ? '' : 'off') + '" style="width:14px;height:14px">' +
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">' + ICONS.star + '</svg></span>';
  return out + '</span>';
}
function teacherAv(t, size, cls) {
  return '<span class="av av-' + (size || 44) + ' ' + (cls || '') + '">' + avatarArt(t) + '</span>';
}
function logoHTML(size) {
  return '<span class="logo-tile logo-tile--' + (size || 'sm') + '"><img src="assets/logo.png" alt="الخطوة أكاديمي"></span>';
}
function go(hash, replace) {
  if (location.hash === hash) { render(); return; }
  if (replace) location.replace(location.pathname + location.search + hash);
  else location.hash = hash;
}
function back() {
  if (history.length > 1) history.back();
  else go('#/home');
}
function isEnrolled(id) { return APP.st.enrolled.indexOf(id) > -1; }
function courseProgress(c) {
  if (!isEnrolled(c.id)) return 0;
  return c.progress || 0;
}
function chapterCount(c) { return (c.chapters || []).reduce((a, ch) => a + ch.lessons.length, 0); }
function firstLesson(c) { return (c.chapters && c.chapters[0] && c.chapters[0].lessons[0]) || null; }

/* ---------- snack + sheet ---------- */
let snackTimer = null;
function snack(msg) {
  const el = $('#snack');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(snackTimer);
  snackTimer = setTimeout(() => el.classList.remove('show'), 2400);
}
function openSheet(html, cls) {
  const scrim = $('#scrim'), sheet = $('#sheet');
  sheet.innerHTML = '<div class="sheet-handle"></div>' + html;
  sheet.hidden = false; scrim.hidden = false;
  requestAnimationFrame(() => { sheet.classList.add('show'); scrim.classList.add('show'); });
  document.body.style.overflow = 'hidden';
}
function closeSheet() {
  const scrim = $('#scrim'), sheet = $('#sheet');
  sheet.classList.remove('show'); scrim.classList.remove('show');
  document.body.style.overflow = '';
  setTimeout(() => { sheet.hidden = true; scrim.hidden = true; sheet.innerHTML = ''; }, 320);
}
$('#scrim').addEventListener('click', closeSheet);

/* ---------- router ---------- */
const SCREENS = {};
function screen(name, def) { SCREENS[name] = def; }

function parseHash() {
  const raw = (location.hash || '').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  return { name: parts[0] || 'home', params: parts.slice(1) };
}

function render() {
  const r = parseHash();
  const sc = SCREENS[r.name] || SCREENS.home;
  APP.route = { name: r.name, params: r.params };

  if (!APP.st.authed && r.name !== 'auth' && r.name !== 'splash') {
    go('#/auth', true);
    return;
  }
  if (APP.st.authed && r.name === 'auth') { go('#/home', true); return; }

  // theme: dynamic color من بذرة الكورس/المحاضر لو الشاشة ليها بذرة
  const seed = (APP.settings.dynamic && sc.seed) ? sc.seed(r.params) : accentHex(APP.settings.accent);
  applyPalette(seed || accentHex(APP.settings.accent));

  // topbar
  renderTopbar(r, sc);

  // main
  const main = $('#main');
  main.className = 'main' + (sc.tabbar === false ? ' no-tabbar' : '');
  main.innerHTML = sc.render(r.params);
  main.style.animation = 'none';
  void main.offsetWidth;
  main.style.animation = '';

  // tabbar
  renderTabbar(sc);

  // fab
  const fab = $('#fabhost');
  fab.innerHTML = sc.fab ? sc.fab(r.params) : '';

  // remember route (header context survives refresh)
  APP.st.route = location.hash || '#/home';
  saveState();
  window.scrollTo({ top: 0, behavior: 'auto' });
  $('#topbar').classList.remove('scrolled');
  $('#tabbar').classList.remove('hidden');
}

function renderTopbar(r, sc) {
  const tb = $('#topbar');
  if (sc.topbar === false) { tb.style.display = 'none'; return; }
  tb.style.display = '';
  const title = sc.title ? sc.title(r.params) : t('appName');
  const sub = sc.sub ? sc.sub(r.params) : '';
  let right = '';
  if (sc.back) {
    right = '<button class="tb-btn" data-act="back" aria-label="رجوع">' + icon('chevron') + '</button>';
  } else {
    right = '<span class="tb-btn" style="pointer-events:none">' + logoHTML('sm') + '</span>';
  }
  const actions = sc.actions ? sc.actions(r.params) : (sc.back ? '' :
    '<button class="tb-btn" data-act="go" data-to="#/courses" aria-label="بحث">' + icon('search') + '</button>' +
    '<button class="tb-btn" data-act="go" data-to="#/account/notifications" aria-label="الإشعارات" style="position:relative">' + icon('bell') +
    (APP.st.readNotif ? '' : '<i class="tb-dot"></i>') + '</button>');
  tb.innerHTML = right +
    '<div class="tb-title"><b>' + esc(title) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>' +
    '<div class="tb-actions">' + actions + '</div>';
}

const TABS = [
  { id: 'home', hash: '#/home', label: 'home', icon: 'home' },
  { id: 'courses', hash: '#/courses', label: 'courses', icon: 'book' },
  { id: 'packages', hash: '#/packages', label: 'packages', icon: 'box' },
  { id: 'store', hash: '#/store', label: 'store', icon: 'bag' },
  { id: 'account', hash: '#/account', label: 'account', icon: 'user' }
];
function renderTabbar(sc) {
  const nav = $('#tabbar');
  if (sc.tabbar === false) { nav.style.display = 'none'; return; }
  nav.style.display = '';
  nav.innerHTML = TABS.map(tb => {
    const on = sc.tab === tb.id || (sc.tab === 'account' && tb.id === 'account');
    return '<button class="tab ' + (on ? 'active' : '') + '" data-act="go" data-to="' + tb.hash + '">' +
      '<span class="tab-ind">' + icon(tb.icon, 23) + '</span><span>' + esc(t(tb.label)) + '</span></button>';
  }).join('');
}

/* ---------- scroll behaviour (header + bottom bar) ---------- */
let lastY = 0, ticking = false;
function onScroll() {
  const y = window.scrollY || 0;
  const tb = $('#topbar'), nav = $('#tabbar');
  if (tb) tb.classList.toggle('scrolled', y > 6);
  if (nav && nav.style.display !== 'none') {
    if (y > lastY + 8 && y > 90) nav.classList.add('hidden');
    else if (y < lastY - 6) nav.classList.remove('hidden');
  }
  lastY = y;
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });

/* ---------- global actions ---------- */
const ACTIONS = {};
function action(name, fn) { ACTIONS[name] = fn; }
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const fn = ACTIONS[el.dataset.act];
  if (!fn) return;
  if (el.tagName === 'A') e.preventDefault();
  fn(el, e);
});

action('go', el => go(el.dataset.to));
action('back', () => back());
action('close-sheet', () => closeSheet());
action('soon', el => snack((el.dataset.msg || 'قريبًا') + ' — النموذج تجريبي'));
action('copy', el => snack('اتنسخ'));
action('search-focus', () => { const i = $('#courseSearch'); if (i) i.focus(); });

/* ---------- boot ---------- */
function boot() {
  document.documentElement.lang = APP.settings.lang === 'en' ? 'en' : 'ar';
  document.documentElement.dir = APP.settings.lang === 'en' ? 'ltr' : 'rtl';
  if (!APP.settings.motion) document.documentElement.classList.add('reduce-motion');
  applyPalette(accentHex(APP.settings.accent));

  const saved = (APP.st.route || '#/home');
  if (!location.hash) {
    const target = APP.st.authed ? (saved && saved !== '#/auth' && saved !== '#/splash' ? saved : '#/home') : '#/auth';
    history.replaceState(null, '', location.pathname + location.search + target);
  }
  render();
  APP.ready = true;

  const splash = $('#splash');
  const delay = sessionStorage.getItem('khatwa-d9:splash') ? 260 : 1500;
  sessionStorage.setItem('khatwa-d9:splash', '1');
  setTimeout(() => {
    splash.classList.add('hide');
    if (!APP.st.authed) go('#/auth', true);
    else if (parseHash().name === 'splash') go('#/home', true);
  }, delay);
}
window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', boot);
