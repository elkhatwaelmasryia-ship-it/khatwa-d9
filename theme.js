/* Material You palette: كل لون بيتولّد من بذرة واحدة (seed) */
const ACCENTS = [
  { id: 'cobalt', name: 'كوبالت', hex: '#2F5AA8' },
  { id: 'violet', name: 'بنفسجي', hex: '#6A4BC4' },
  { id: 'teal', name: 'تيل', hex: '#0F6F6B' },
  { id: 'rose', name: 'وردي', hex: '#B03A5B' },
  { id: 'amber', name: 'عسلي', hex: '#B0660A' },
  { id: 'sky', name: 'سماوي', hex: '#1B6480' },
  { id: 'plum', name: 'برقوقي', hex: '#743C97' },
  { id: 'clay', name: 'طيني', hex: '#8A3529' }
];

const SETTINGS_KEY = 'khatwa-d9:settings';
const STATE_KEY = 'khatwa-d9:state';

const DEFAULTS = { dark: false, accent: 'cobalt', lang: 'ar', dynamic: true, motion: true };

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return Object.assign({}, DEFAULTS, raw ? JSON.parse(raw) : {});
  } catch (e) { return Object.assign({}, DEFAULTS); }
}
function saveSettings(s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
}

/* ---------- color math ---------- */
function hexToHsl(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let hue = 0, sat = 0;
  const l = (max + min) / 2;
  const d = max - min;
  if (d !== 0) {
    sat = d / (1 - Math.abs(2 * l - 1));
    if (max === r) hue = ((g - b) / d) % 6;
    else if (max === g) hue = (b - r) / d + 2;
    else hue = (r - g) / d + 4;
    hue *= 60;
  }
  if (hue < 0) hue += 360;
  return { h: hue, s: Math.round(sat * 100), l: Math.round(l * 100) };
}
function hsl(h, s, l) {
  h = ((h % 360) + 360) % 360;
  return 'hsl(' + Math.round(h) + ' ' + Math.max(0, Math.min(100, Math.round(s))) + '% ' + Math.max(0, Math.min(100, Math.round(l))) + '%)';
}

function palette(seedHex, dark) {
  const c = hexToHsl(seedHex);
  const H = c.h, S = Math.max(28, Math.min(72, c.s));
  const out = {};
  if (!dark) {
    out['--p'] = hsl(H, S * 1.02, 41);
    out['--on-p'] = '#FFFFFF';
    out['--p-c'] = hsl(H, S * 0.8, 90);
    out['--on-p-c'] = hsl(H, S * 0.9, 18);
    out['--s-c'] = hsl(H + 24, S * 0.55, 91);
    out['--on-s-c'] = hsl(H + 24, S * 0.7, 21);
    out['--t-c'] = hsl(H - 48, S * 0.6, 88);
    out['--on-t-c'] = hsl(H - 48, S * 0.8, 19);
    out['--surf'] = hsl(H, S * 0.34, 98.4);
    out['--surf-1'] = hsl(H, S * 0.3, 96.6);
    out['--surf-2'] = hsl(H, S * 0.28, 94.8);
    out['--surf-3'] = hsl(H, S * 0.26, 92.6);
    out['--surf-4'] = hsl(H, S * 0.24, 90.2);
    out['--surf-5'] = hsl(H, S * 0.22, 87.4);
    out['--on-surf'] = hsl(H, S * 0.24, 13);
    out['--on-surf-v'] = hsl(H, S * 0.14, 41);
    out['--outline'] = hsl(H, S * 0.14, 60);
    out['--outline-v'] = hsl(H, S * 0.18, 84);
    out['--ok'] = '#1B6F45'; out['--ok-c'] = '#D3EEDD';
    out['--warn'] = '#8A5300'; out['--warn-c'] = '#FBE3B4';
    out['--err'] = '#B3261E'; out['--err-c'] = '#F9DEDC'; out['--on-err-c'] = '#410E0B';
  } else {
    out['--p'] = hsl(H, S * 0.62, 80);
    out['--on-p'] = hsl(H, S * 0.7, 18);
    out['--p-c'] = hsl(H, S * 0.6, 30);
    out['--on-p-c'] = hsl(H, S * 0.55, 92);
    out['--s-c'] = hsl(H + 24, S * 0.35, 30);
    out['--on-s-c'] = hsl(H + 24, S * 0.5, 92);
    out['--t-c'] = hsl(H - 48, S * 0.4, 28);
    out['--on-t-c'] = hsl(H - 48, S * 0.6, 90);
    out['--surf'] = hsl(H, S * 0.16, 7.6);
    out['--surf-1'] = hsl(H, S * 0.16, 10.4);
    out['--surf-2'] = hsl(H, S * 0.15, 13.2);
    out['--surf-3'] = hsl(H, S * 0.14, 16.4);
    out['--surf-4'] = hsl(H, S * 0.13, 19.8);
    out['--surf-5'] = hsl(H, S * 0.12, 23.4);
    out['--on-surf'] = hsl(H, S * 0.12, 93);
    out['--on-surf-v'] = hsl(H, S * 0.1, 77);
    out['--outline'] = hsl(H, S * 0.1, 58);
    out['--outline-v'] = hsl(H, S * 0.12, 30);
    out['--ok'] = '#7ED9A8'; out['--ok-c'] = '#12331F';
    out['--warn'] = '#F0C070'; out['--warn-c'] = '#3A2A05';
    out['--err'] = '#F2B8B5'; out['--err-c'] = '#3F1512'; out['--on-err-c'] = '#F9DEDC';
  }
  return out;
}

let THEME_SEED = '#2F5AA8';

function applyPalette(seedHex) {
  THEME_SEED = seedHex;
  const S = APP.settings;
  const pal = palette(seedHex, S.dark);
  const root = document.documentElement;
  Object.keys(pal).forEach(k => root.style.setProperty(k, pal[k]));
  root.setAttribute('data-theme', S.dark ? 'dark' : 'light');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', S.dark ? '#12111A' : pal['--surf']);
}

function accentHex(id) {
  const a = ACCENTS.find(x => x.id === id) || ACCENTS[0];
  return a.hex;
}

/* ---------- small UI strings (AR / EN) ---------- */
const T = {
  ar: {
    appName: 'الخطوة أكاديمي', tagline: 'كل خطوة بتبني مستقبلك',
    home: 'الرئيسية', courses: 'الكورسات', packages: 'الباقات', store: 'المتجر', account: 'الحساب',
    continueWatching: 'أكمل المشاهدة', myStats: 'إحصائياتك', topCourses: 'كورسات مختارة',
    packagesOffers: 'الباقات والعروض', teachers: 'المحاضرون', storeShort: 'المتجر',
    seeAll: 'الكل', search: 'ابحث عن كورس أو محاضر', filters: 'فلتر', sort: 'ترتيب',
    price: 'السعر', subscribe: 'اشترك', enrolled: 'أنت مشترك', free: 'مجاني', locked: 'مقفول',
    lessons: 'درس', hours: 'ساعة', rating: 'تقييم', students: 'طالب',
    settings: 'الإعدادات', support: 'الدعم', notifications: 'الإشعارات', wallet: 'المحفظة',
    saved: 'المحفوظات', myCourses: 'كورساتي', darkMode: 'الدارك مود', accent: 'لون الأكسنت',
    language: 'اللغة', soon: 'قريبًا', nextLesson: 'الدرس التالي', attachments: 'مرفقات',
    quiz: 'كويز', notes: 'ملاحظات', rate: 'التقييم', login: 'دخول', logout: 'خروج',
    student: 'طالب', parent: 'ولي أمر', teacherRole: 'محاضر', demo: 'دخول تجريبي',
    admin: 'لوحة الأدمن', preview: 'معاينة', done: 'مكتمل', now: 'بتشاهد الآن',
    yourCourses: 'كورساتك', pointsLabel: 'نقاط الخطوة', hoursLabel: 'ساعة مذاكرة',
    doneLabel: 'درس مكتمل', greet: 'نهارك سعيد', assistTitle: 'مساعد خطوة',
    assistSub: 'اسألني عن أي درس أو سؤال في كورساتك', nextUp: 'فاضل درس في الفيزياء، وامتحانك التجريبي يوم الخميس',
    days: 'أيام', about: 'نبذة عن الكورس', content: 'المحتوى', reviews: 'التقييمات',
    total: 'الإجمالي', buy: 'اشترك', owned: 'أنت مشترك في الكورس', complete: 'مكتمل',
    nextLessonShort: 'الدرس التالي', startHere: 'كمّل من هنا', writeReview: 'اكتب تقييمك'
  },
  en: {
    appName: 'Khatwa Academy', tagline: 'Every step builds your future',
    home: 'Home', courses: 'Courses', packages: 'Packages', store: 'Store', account: 'Account',
    continueWatching: 'Continue watching', myStats: 'Your stats', topCourses: 'Featured courses',
    packagesOffers: 'Packages & offers', teachers: 'Instructors', storeShort: 'Store',
    seeAll: 'See all', search: 'Search courses or instructors', filters: 'Filter', sort: 'Sort',
    price: 'Price', subscribe: 'Subscribe', enrolled: 'Enrolled', free: 'Free', locked: 'Locked',
    lessons: 'lessons', hours: 'hrs', rating: 'rating', students: 'students',
    settings: 'Settings', support: 'Support', notifications: 'Notifications', wallet: 'Wallet',
    saved: 'Saved', myCourses: 'My courses', darkMode: 'Dark mode', accent: 'Accent color',
    language: 'Language', soon: 'Coming soon', nextLesson: 'Next lesson', attachments: 'Attachments',
    quiz: 'Quiz', notes: 'Notes', rate: 'Rate', login: 'Log in', logout: 'Log out',
    student: 'Student', parent: 'Parent', teacherRole: 'Instructor', demo: 'Demo login',
    admin: 'Admin panel', preview: 'Preview', done: 'Completed', now: 'Now playing',
    yourCourses: 'Your courses', pointsLabel: 'Khatwa points', hoursLabel: 'study hours',
    doneLabel: 'lessons done', greet: 'Good day', assistTitle: 'Khatwa assistant',
    assistSub: 'Ask me about any lesson or question', nextUp: 'One lesson left in Physics — mock exam on Thursday',
    days: 'days', about: 'About this course', content: 'Content', reviews: 'Reviews',
    total: 'Total', buy: 'Subscribe', owned: 'You are enrolled', complete: 'complete',
    nextLessonShort: 'Next lesson', startHere: 'Continue', writeReview: 'Write a review'
  }
};
function t(key) {
  const L = APP.settings.lang === 'en' ? 'en' : 'ar';
  return (T[L] && T[L][key]) || T.ar[key] || key;
}
