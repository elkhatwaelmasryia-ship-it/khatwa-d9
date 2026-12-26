/* شاشات: سبلاش · تسجيل الدخول · الرئيسية · الكورسات */

/* ---------- splash (route) ---------- */
screen('splash', {
  topbar: false, tabbar: false,
  title: () => t('appName'),
  render: () => '<div style="min-height:78vh;display:grid;place-items:center;text-align:center">' +
    '<div><div style="display:grid;place-items:center">' + logoHTML('lg') + '</div>' +
    '<h1 style="font-size:25px;font-weight:800;margin-top:22px">' + esc(t('appName')) + '</h1>' +
    '<p class="sub" style="margin-top:6px">كل خطوة بتبني مستقبلك</p></div></div>'
});

/* ---------- auth ---------- */
let AUTH = { role: 'student' };
screen('auth', {
  topbar: false, tabbar: false,
  title: () => t('login'),
  render: () => {
    const roles = [
      { id: 'student', label: 'طالب', small: 'كورساتك ودرجاتك', icon: 'graduation' },
      { id: 'parent', label: 'ولي أمر', small: 'متابعة ابنك', icon: 'users' },
      { id: 'teacher', label: 'محاضر', small: 'كورساتك وطلابك', icon: 'book' }
    ];
    return '<div class="auth-top">' +
      '<div class="auth-logo">' + logoHTML('md') + '<div><b>' + esc(t('appName')) + '</b><div class="sub">' + esc(t('tagline')) + '</div></div></div>' +
      '<h1 class="auth-h1">أهلاً بيك في <em>الخطوة</em><br>اختار نوع حسابك وابدأ</h1>' +
      '</div>' +
      '<div class="role-grid">' + roles.map(r =>
        '<button class="role ' + (AUTH.role === r.id ? 'on' : '') + '" data-act="role" data-role="' + r.id + '">' +
        icon(r.icon, 24) + '<span>' + r.label + '</span><small>' + r.small + '</small></button>').join('') + '</div>' +
      '<div class="auth-form">' +
      '<label class="field"><span>رقم الموبايل</span><input class="input num" id="authPhone" type="tel" inputmode="tel" value="0106 138 6911" placeholder="01xxxxxxxxx"></label>' +
      '<label class="field"><span>كلمة السر</span><input class="input" id="authPass" type="password" value="demo1234" placeholder="••••••••"></label>' +
      '<div class="row between" style="margin:-4px 2px 16px"><span class="sub">نسيت كلمة السر؟</span>' +
      '<button class="btn ghost" data-act="soon" data-msg="استعادة كلمة السر">استعادة</button></div>' +
      '<button class="btn block" data-act="login">' + icon('chevron') + ' دخول</button>' +
      '<div class="auth-alt">أو</div>' +
      '<button class="btn tonal block" data-act="demo">' + icon('play') + ' دخول تجريبي كطالب</button>' +
      '<div class="auth-foot">معندكش حساب؟ <b data-act="soon" data-msg="إنشاء حساب جديد">سجّل الآن</b></div>' +
      '<p class="sub" style="text-align:center;margin-top:18px;font-size:10.5px">نموذج تصميمي — الدخول وهمي ومفيش دفع حقيقي</p>' +
      '</div>';
  }
});
action('role', el => { AUTH.role = el.dataset.role; render(); });
action('login', () => {
  const p = $('#authPhone'), pw = $('#authPass');
  if (!p.value.trim()) { snack('اكتب رقم الموبايل'); p.focus(); return; }
  if (!pw.value.trim()) { snack('اكتب كلمة السر'); pw.focus(); return; }
  APP.st.authed = true; APP.st.role = AUTH.role; saveState();
  go('#/home');
  snack('أهلاً بيك يا ' + DB.student.first);
});
action('demo', () => {
  APP.st.authed = true; APP.st.role = 'student'; saveState();
  go('#/home'); snack('دخلت بنموذج تجريبي');
});

/* ---------- shared pieces ---------- */
function coverFor(c, opts) {
  const o = opts || {};
  return '<div class="cover">' + coverArt(c.seed, c.glyph) +
    (c.tag && o.tag !== false ? '<span class="tag">' + esc(c.tag) + '</span>' : '') +
    (isEnrolled(c.id) ? '' : '<span class="c-lock">' + icon('lock', 15) + '</span>') +
    (o.progress ? '<div class="c-prog"><div class="progress"><i style="width:' + o.progress + '%"></i></div></div>' : '') +
    '</div>';
}
function courseCard(c) {
  const p = courseProgress(c);
  return '<button class="course-card" data-act="go" data-to="#/course/' + c.id + '">' +
    coverFor(c, { progress: p ? p : 0 }) +
    '<h3>' + esc(c.title) + '</h3>' +
    '<div class="cc-meta"><span class="cc-teacher">' + esc(DB.teacher(c.teacher).short) + '</span>' +
    '<span class="rating-line">' + starsHTML(c.rating) + '<span class="n">' + c.rating + '</span></span></div>' +
    '<div class="cc-meta"><span class="sub">' + c.lessons + ' درس · ' + c.hours + ' ساعة</span>' + priceHTML(c.price) + '</div>' +
    '</button>';
}
function teacherCard(tch) {
  return '<button class="teacher-card" data-act="go" data-to="#/teacher/' + tch.id + '">' +
    teacherAv(tch, 64, 'av-round') +
    '<b>' + esc(tch.short) + '</b><div class="sub">' + esc(tch.subject) + '</div>' +
    '<div class="rating-line">' + starsHTML(tch.rating) + '<span class="n">' + tch.rating + '</span></div></button>';
}
function packageCard(p, big) {
  return '<button class="pkg ' + (big ? 'pkg-lg' : '') + '" data-act="go" data-to="#/packages">' +
    '<span class="pkg-art">' + panelArt(p.seed, p.glyph) + '</span>' +
    '<span class="off">خصم ' + p.off + '%</span>' +
    '<h3>' + esc(p.title) + '</h3>' +
    '<div class="pkg-sub">' + p.courses + ' كورسات · ' + p.lessons + ' درس</div>' +
    '<div class="pkg-feats">' + p.feats.slice(0, big ? 4 : 2).map(f => '<span>' + esc(f) + '</span>').join('') + '</div>' +
    '<div class="pkg-foot">' + priceHTML(p.price, p.old, big ? 'xl' : 'lg') +
    '<span class="btn">اشترك</span></div></button>';
}
function productCard(p) {
  return '<button class="prod" data-act="product" data-id="' + p.id + '">' +
    '<span class="part">' + productArt(p.seed, p.glyph) +
    '<span class="p-add">' + icon('plus', 17) + '</span></span>' +
    '<b>' + esc(p.name) + '</b>' + priceHTML(p.price) + '</button>';
}

/* ---------- home ---------- */
screen('home', {
  tab: 'home', title: () => t('appName'),
  sub: () => DB.student.grade,
  seed: () => accentHex(APP.settings.accent),
  render: () => {
    const S = DB.student;
    const cur = DB.course('c1');
    const lesson = cur.chapters[0].lessons[2];
    const mine = DB.courses.filter(c => isEnrolled(c.id));
    const picked = DB.courses.filter(c => !isEnrolled(c.id)).slice(0, 5);
    const hr = new Date().getHours();
    const hello = APP.settings.lang === 'en' ? t('greet') : (hr < 12 ? 'صباح الخير' : hr < 17 ? 'نهارك سعيد' : 'مساء الخير');
    return '<div class="greet"><div><h1>' + hello + '، <span>' + esc(S.first) + '</span></h1>' +
      '<div class="sub">' + t('nextUp') + '</div></div>' +
      '<span class="badge gold">' + icon('fire', 13) + ' ' + S.streak + ' ' + t('days') + '</span></div>' +

      '<div class="hero" data-act="go" data-to="#/lesson/c1/l3" role="button" tabindex="0">' +
      '<span class="hero-art">' + coverArt(cur.seed, cur.glyph, { side: 1 }) + '</span>' +
      '<span class="hero-scrim"></span>' +
      '<div class="hero-top"><span class="hero-chip">' + icon('play', 13) + ' ' + t('continueWatching') + '</span>' +
      '<span class="hero-chip">' + cur.progress + '%</span></div>' +
      '<div class="hero-body"><h2>' + esc(lesson.t) + '</h2>' +
      '<div class="hero-sub">' + esc(cur.title) + ' · الدرس 3 من ' + cur.lessons + '</div>' +
      '<div class="hero-foot"><div class="progress"><i style="width:' + cur.progress + '%"></i></div>' +
      '<span class="hero-play">' + icon('play', 21) + '</span></div></div></div>' +

      '<div class="stats">' +
      '<div class="stat"><span class="ic-wrap">' + icon('trophy', 18) + '</span><b class="num">' + S.points + '</b><span>' + t('pointsLabel') + '</span></div>' +
      '<div class="stat"><span class="ic-wrap">' + icon('clock', 18) + '</span><b class="num">' + S.hours + '</b><span>' + t('hoursLabel') + '</span></div>' +
      '<div class="stat"><span class="ic-wrap">' + icon('checkCircle', 18) + '</span><b class="num">' + S.doneLessons + '</b><span>' + t('doneLabel') + '</span></div>' +
      '</div>' +

      '<button class="assist-card" data-act="assistant">' +
      '<span class="ac-ic">' + icon('sparkle', 20) + '</span>' +
      '<span class="grow"><b>' + t('assistTitle') + '</b><span>' + t('assistSub') + '</span></span>' +
      icon('chevron', 18) + '</button>' +

      '<div class="sec"><div class="sec-head"><span class="h-sec">' + t('yourCourses') + '</span>' +
      '<button class="sec-link" data-act="go" data-to="#/account/courses">' + t('seeAll') + icon('forward', 16) + '</button></div>' +
      '<div class="rail">' + mine.map(courseCard).join('') + '</div></div>' +

      '<div class="sec"><div class="sec-head"><span class="h-sec">' + esc(t('topCourses')) + '</span>' +
      '<button class="sec-link" data-act="go" data-to="#/courses">' + t('seeAll') + icon('forward', 16) + '</button></div>' +
      '<div class="rail">' + picked.map(courseCard).join('') + '</div></div>' +

      '<div class="sec"><div class="sec-head"><span class="h-sec">' + esc(t('packagesOffers')) + '</span>' +
      '<button class="sec-link" data-act="go" data-to="#/packages">' + t('seeAll') + icon('forward', 16) + '</button></div>' +
      '<div class="plist">' + DB.packages.slice(0, 2).map(p => packageCard(p)).join('') + '</div></div>' +

      '<div class="sec"><div class="sec-head"><span class="h-sec">' + esc(t('teachers')) + '</span>' +
      '<button class="sec-link" data-act="go" data-to="#/teachers">' + t('seeAll') + icon('forward', 16) + '</button></div>' +
      '<div class="rail">' + DB.teachers.slice(0, 6).map(teacherCard).join('') + '</div></div>' +

      '<div class="sec"><div class="sec-head"><span class="h-sec">' + esc(t('storeShort')) + '</span>' +
      '<button class="sec-link" data-act="go" data-to="#/store">' + t('seeAll') + icon('forward', 16) + '</button></div>' +
      '<div class="pgrid">' + DB.products.slice(0, 4).map(productCard).join('') + '</div></div>' +

      '<div class="divider" style="margin:26px 0 16px"></div>' +
      '<div style="text-align:center;padding-bottom:8px">' + logoHTML('md') +
      '<div class="sub" style="margin-top:10px">الخطوة أكاديمي — منصة تعليمية</div>' +
      '<div class="sub" style="margin-top:2px;font-size:10.5px">نموذج تصميمي · بيانات تجريبية</div></div>';
  }
});

/* ---------- courses ---------- */
const FILTERS = { q: '', cat: 'الكل', sort: 'popular' };
const CATS = ['الكل', 'ثانوي', 'تمريض', 'برمجة', 'لغات'];
const SORTS = [
  { id: 'popular', label: 'الأكثر شعبية' },
  { id: 'rating', label: 'الأعلى تقييمًا' },
  { id: 'price', label: 'الأقل سعرًا' },
  { id: 'new', label: 'الأحدث' }
];
function filteredCourses() {
  let list = DB.courses.slice();
  if (FILTERS.cat !== 'الكل') list = list.filter(c => c.subject === FILTERS.cat);
  if (FILTERS.q.trim()) {
    const q = FILTERS.q.trim();
    list = list.filter(c => (c.title + ' ' + DB.teacher(c.teacher).name + ' ' + c.subject).indexOf(q) > -1);
  }
  if (FILTERS.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  else if (FILTERS.sort === 'price') list.sort((a, b) => a.price - b.price);
  else if (FILTERS.sort === 'new') list.reverse();
  return list;
}
function coursesListHTML() {
  const list = filteredCourses();
  if (!list.length) return '<div class="empty">' + icon('search', 42) + '<b>مفيش نتايج</b><span class="sub">جرّب كلمة تانية أو غيّر الفلتر</span></div>';
  return list.map(c => {
    const tch = DB.teacher(c.teacher);
    const en = isEnrolled(c.id);
    const prog = courseProgress(c);
    return '<button class="crow" data-act="go" data-to="#/course/' + c.id + '">' +
      '<span class="thumb">' + coverArt(c.seed, c.glyph) + (en ? '' : '<span class="c-lock">' + icon('lock', 13) + '</span>') + '</span>' +
      '<span class="grow" style="display:block">' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<div class="sub">' + esc(tch.short) + ' · ' + c.lessons + ' درس · ' + c.hours + ' ساعة</div>' +
      '<div class="crow-foot"><span class="row" style="gap:6px">' + starsHTML(c.rating) + '<span class="sub num">' + c.rating + ' (' + c.ratings + ')</span></span>' +
      (en ? '<span class="state-pill open">' + icon('checkCircle', 13) + ' ' + t('enrolled') + '</span>' : priceHTML(c.price)) + '</div>' +
      (en && prog ? '<div class="progress" style="margin-top:8px"><i style="width:' + prog + '%"></i></div>' : '') +
      '</span></button>';
  }).join('');
}
screen('courses', {
  tab: 'courses', title: () => t('courses'), sub: () => DB.courses.length + ' كورس متاح',
  seed: () => accentHex(APP.settings.accent),
  render: () => {
    return '<div class="courses-tools">' +
      '<div class="searchbar">' + icon('search', 21) +
      '<input id="courseSearch" placeholder="' + esc(t('search')) + '" value="' + esc(FILTERS.q) + '" aria-label="بحث">' +
      '<button class="icon-btn sm" data-act="soon" data-msg="البحث بالصوت" style="background:none">' + icon('mic', 19) + '</button></div>' +
      '<div class="chips">' + CATS.map(c => '<button class="chip ' + (FILTERS.cat === c ? 'active' : '') + '" data-act="cat" data-cat="' + c + '">' + esc(c) + '</button>').join('') + '</div>' +
      '<div class="chips">' + SORTS.map(s => '<button class="chip small ' + (FILTERS.sort === s.id ? 'active' : '') + '" data-act="sort" data-sort="' + s.id + '">' + icon('sort', 15) + esc(s.label) + '</button>').join('') + '</div>' +
      '</div>' +
      '<div class="res-count" id="resCount">' + filteredCourses().length + ' كورس</div>' +
      '<div class="clist" id="clist">' + coursesListHTML() + '</div>';
  }
});
action('cat', el => { FILTERS.cat = el.dataset.cat; render(); });
action('sort', el => { FILTERS.sort = el.dataset.sort; render(); });
document.addEventListener('input', e => {
  if (e.target && e.target.id === 'courseSearch') {
    FILTERS.q = e.target.value;
    const list = $('#clist'), count = $('#resCount');
    if (list) list.innerHTML = coursesListHTML();
    if (count) count.textContent = filteredCourses().length + ' كورس';
  }
});
