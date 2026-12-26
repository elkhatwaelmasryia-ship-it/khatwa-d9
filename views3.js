/* شاشات: المحاضرين · الباقات · المتجر · الحساب */

/* ---------- teachers ---------- */
let TEACHERS_VIEW = 'grid';
screen('teachers', {
  back: true, tab: 'home',
  title: () => t('teachers'), sub: () => DB.teachers.length + ' محاضر معتمد',
  seed: () => accentHex(APP.settings.accent),
  actions: () => '<button class="tb-btn" data-act="tview" aria-label="عرض">' + icon(TEACHERS_VIEW === 'grid' ? 'list' : 'grid') + '</button>',
  render: () => {
    const list = DB.teachers;
    if (TEACHERS_VIEW === 'grid') {
      return '<div class="tgrid">' + list.map(tch =>
        '<button class="tcard" data-act="go" data-to="#/teacher/' + tch.id + '">' +
        teacherAv(tch, 76, 'av-round') +
        '<b>' + esc(tch.short) + (tch.verified ? ' ' + icon('checkCircle', 14) : '') + '</b>' +
        '<div class="sub">' + esc(tch.subject) + '</div>' +
        '<div class="tstats"><span>' + icon('star', 13) + tch.rating + '</span>' +
        '<span>' + icon('book', 13) + tch.courses + '</span></div></button>').join('') + '</div>';
    }
    return '<div class="clist">' + list.map(tch =>
      '<button class="trow" data-act="go" data-to="#/teacher/' + tch.id + '">' +
      teacherAv(tch, 52, 'av-round') +
      '<span class="grow"><b>' + esc(tch.name) + (tch.verified ? icon('checkCircle', 14) : '') + '</b>' +
      '<span class="sub">' + esc(tch.subject) + ' · ' + tch.courses + ' كورس</span></span>' +
      '<span class="trow-end"><b>' + tch.rating + ' ' + icon('star', 13) + '</b>' +
      '<span class="sub">' + fmt(tch.students) + ' طالب</span></span></button>').join('') + '</div>';
  }
});
action('tview', () => { TEACHERS_VIEW = TEACHERS_VIEW === 'grid' ? 'list' : 'grid'; render(); });

/* ---------- teacher page ---------- */
screen('teacher', {
  back: true, tab: 'home',
  title: p => DB.teacher(p[0]) ? DB.teacher(p[0]).short : 'محاضر',
  sub: p => DB.teacher(p[0]) ? DB.teacher(p[0]).subject : '',
  seed: p => DB.teacher(p[0]) ? DB.teacher(p[0]).seed : accentHex(APP.settings.accent),
  actions: () => '<button class="tb-btn" data-act="soon" data-msg="متابعة المحاضر">' + icon('plus') + '</button>',
  render: p => {
    const tch = DB.teacher(p[0]) || DB.teachers[0];
    const courses = DB.courses.filter(c => c.teacher === tch.id);
    return '<div class="th-hero">' + teacherAv(tch, 96, 'av-round') +
      '<h1>' + esc(tch.name) + (tch.verified ? icon('checkCircle', 18) : '') + '</h1>' +
      '<div class="sub">' + esc(tch.subject) + ' · ' + tch.years + ' سنة خبرة</div>' +
      '<div class="th-stats"><div class="th-stat"><b class="num">' + tch.rating + '</b><span>التقييم</span></div>' +
      '<div class="th-stat"><b class="num">' + fmt(tch.students) + '</b><span>طالب</span></div>' +
      '<div class="th-stat"><b class="num">' + tch.courses + '</b><span>كورس</span></div></div>' +
      '<p class="th-bio">' + esc(tch.bio) + '</p></div>' +
      '<div class="row" style="gap:9px;margin-top:16px">' +
      '<button class="btn" style="flex:1" data-act="soon" data-msg="متابعة المحاضر">' + icon('plus', 18) + ' متابعة</button>' +
      '<button class="btn tonal" style="flex:1" data-act="assistant">' + icon('chat', 18) + ' اسأل عنه</button></div>' +
      '<div class="sec"><div class="sec-head"><span class="h-sec">كورسات ' + esc(tch.short) + '</span>' +
      '<span class="count">' + courses.length + ' كورس</span></div>' +
      '<div class="clist">' + courses.map(c => {
        const en = isEnrolled(c.id);
        return '<button class="crow" data-act="go" data-to="#/course/' + c.id + '">' +
          '<span class="thumb">' + coverArt(c.seed, c.glyph) + '</span>' +
          '<span class="grow" style="display:block"><h3>' + esc(c.title) + '</h3>' +
          '<div class="sub">' + c.lessons + ' درس · ' + c.hours + ' ساعة</div>' +
          '<div class="crow-foot"><span class="row" style="gap:6px">' + starsHTML(c.rating) + '<span class="sub num">' + c.rating + '</span></span>' +
          (en ? '<span class="state-pill open">' + icon('checkCircle', 13) + ' مشترك</span>' : priceHTML(c.price)) + '</div></span></button>';
      }).join('') + '</div></div>';
  }
});

/* ---------- packages ---------- */
screen('packages', {
  tab: 'packages',
  title: () => t('packagesOffers'),
  sub: () => 'وفّر لحد 31% على الباقات',
  seed: () => accentHex(APP.settings.accent),
  render: () => {
    const best = DB.packages[0];
    return '<div class="offers-strip">' + DB.packages.slice(1).map(p =>
      '<button class="mini-offer" data-act="go" data-to="#/packages"><b>' + esc(p.title) + '</b>' +
      '<div class="sub">' + p.courses + ' كورسات · ' + p.lessons + ' درس</div>' +
      '<div style="margin-top:6px">' + priceHTML(p.price, p.old) + '</div></button>').join('') + '</div>' +
      '<div class="sec" style="margin-top:16px"><div class="plist">' +
      packageCard(best, true) + DB.packages.slice(1).map(p => packageCard(p, true)).join('') + '</div></div>' +
      '<div class="notice" style="margin-top:16px">' + icon('info', 19) +
      '<span>الاشتراك في الباقة بيفتح كل كورساتها لمدة سنة كاملة، مع مراجعات نهائية وامتحانات تجريبية.</span></div>' +
      '<div class="sec"><div class="sec-head"><span class="h-sec">إيه اللي جوه الباقة؟</span></div>' +
      '<div class="list-card">' + [
        ['book', 'كل الكورسات', 'فيديوهات كاملة + مذكرات PDF'],
        ['help', 'امتحانات تجريبية', 'تصحيح فوري ودرجات'],
        ['headset', 'دعم أولوية', 'رد في أقل من ساعة'],
        ['trophy', 'شهادة إتمام', 'بعد إنهاء 80% من الكورس']
      ].map(r => '<div class="list-row"><span class="lr-ic">' + icon(r[0], 21) + '</span>' +
        '<span class="grow"><b>' + r[1] + '</b><span class="sub">' + r[2] + '</span></span></div>').join('') + '</div></div>';
  }
});

/* ---------- store ---------- */
screen('store', {
  tab: 'store',
  title: () => t('storeShort'),
  sub: () => 'كتب ومذكرات وأدوات',
  seed: () => accentHex(APP.settings.accent),
  actions: () => '<button class="tb-btn" data-act="cart" aria-label="السلة" style="position:relative">' + icon('bag') +
    (APP.st.cart.length ? '<i class="badge" style="position:absolute;top:2px;inset-inline-end:2px;height:18px;padding:0 5px;border-radius:9px">' + APP.st.cart.length + '</i>' : '') + '</button>',
  render: () => {
    const cats = ['الكل', 'كتب', 'مذكرات', 'أدوات'];
    return '<div class="chips">' + cats.map((c, i) =>
      '<button class="chip ' + (i === 0 ? 'active' : '') + '" data-act="soon" data-msg="فلتر ' + c + '">' + c + '</button>').join('') + '</div>' +
      '<div class="pgrid" style="margin-top:14px">' + DB.products.map(productCard).join('') + '</div>' +
      '<div class="notice" style="margin-top:16px">' + icon('info', 19) +
      '<span>الاستلام من الأكاديمية أو توصيل داخل الجيزة والقاهرة — الدفع عند الاستلام أو من المحفظة.</span></div>';
  }
});
action('product', el => {
  const p = DB.prod(el.dataset.id);
  if (!p) return;
  openSheet('<h3>' + esc(p.name) + '</h3><div class="sheet-sub">' + esc(p.cat) + ' · متاح في المخزن</div>' +
    '<div style="border-radius:24px;overflow:hidden;aspect-ratio:16/11;margin-bottom:14px">' + productArt(p.seed, p.glyph) + '</div>' +
    '<div class="row between"><span class="sub">السعر</span>' + priceHTML(p.price, 0, 'lg') + '</div>' +
    '<p class="sub" style="margin:12px 0 16px;font-size:12.5px">منتج أصلي من مطبوعات الخطوة أكاديمي، بيوصلك خلال 2–4 أيام عمل داخل الجيزة والقاهرة.</p>' +
    '<button class="btn block" data-act="add-cart" data-id="' + p.id + '">' + icon('plus') + ' أضف للسلة</button>');
});
action('add-cart', el => {
  APP.st.cart.push(el.dataset.id); saveState(); closeSheet(); render();
  snack('اتضاف للسلة — ' + APP.st.cart.length + ' منتج');
});
action('cart', () => {
  const items = APP.st.cart.map(id => DB.prod(id)).filter(Boolean);
  const total = items.reduce((a, p) => a + p.price, 0);
  if (!items.length) { openSheet('<h3>السلة فاضية</h3><div class="sheet-sub">ضيف كتاب أو مذكرة من المتجر.</div>' +
    '<button class="btn block" data-act="close-sheet">تصفح المتجر</button>'); return; }
  openSheet('<h3>سلة المشتريات</h3><div class="sheet-sub">' + items.length + ' منتج</div>' +
    items.map(p => '<div class="att-row"><span class="att-ic">' + icon('bag', 18) + '</span>' +
      '<span class="grow"><b>' + esc(p.name) + '</b><span class="sub">' + esc(p.cat) + '</span></span>' +
      priceHTML(p.price) + '</div>').join('') +
    '<div class="divider"></div><div class="row between"><b>الإجمالي</b>' + priceHTML(total, 0, 'lg') + '</div>' +
    '<button class="btn block" style="margin-top:14px" data-act="checkout">إتمام الطلب</button>' +
    '<p class="sub" style="text-align:center;margin-top:10px;font-size:10.5px">طلب تجريبي — مفيش دفع حقيقي</p>');
});
action('checkout', () => { APP.st.cart = []; saveState(); closeSheet(); render(); snack('تم تسجيل الطلب — هيوصلك خلال 2–4 أيام'); });

/* ---------- account ---------- */
const ACCOUNT_TABS = ['overview', 'courses', 'saved', 'notifications', 'wallet'];
screen('account', {
  tab: 'account',
  title: p => {
    const tab = p[0] || 'overview';
    return { overview: 'حسابي', courses: 'كورساتي', saved: 'المحفوظات', notifications: 'الإشعارات', wallet: 'المحفظة' }[tab] || 'حسابي';
  },
  sub: () => DB.student.grade,
  seed: () => accentHex(APP.settings.accent),
  actions: () => '<button class="tb-btn" data-act="go" data-to="#/settings" aria-label="الإعدادات">' + icon('settings') + '</button>',
  render: p => {
    const tab = p[0] || 'overview';
    const S = DB.student;
    if (tab === 'courses') {
      const mine = DB.courses.filter(c => isEnrolled(c.id));
      return '<div class="clist">' + mine.map(c => {
        const prog = courseProgress(c);
        return '<button class="crow" data-act="go" data-to="#/course/' + c.id + '">' +
          '<span class="thumb">' + coverArt(c.seed, c.glyph) + '</span>' +
          '<span class="grow" style="display:block"><h3>' + esc(c.title) + '</h3>' +
          '<div class="sub">' + esc(DB.teacher(c.teacher).short) + ' · ' + c.lessons + ' درس</div>' +
          '<div class="progress" style="margin-top:9px"><i style="width:' + prog + '%"></i></div>' +
          '<div class="crow-foot"><span class="sub">' + prog + '% مكتمل</span><span class="state-pill open">' + icon('play', 13) + ' كمّل</span></div></span></button>';
      }).join('') + '</div>' +
        (mine.length ? '' : '<div class="empty">' + icon('book', 42) + '<b>مفيش كورسات</b><span class="sub">اشترك في كورس وابدأ</span></div>');
    }
    if (tab === 'saved') {
      const items = DB.courses.filter(c => APP.st.saved.indexOf(c.id) > -1);
      return items.length ? '<div class="clist">' + items.map(c =>
        '<button class="crow" data-act="go" data-to="#/course/' + c.id + '">' +
        '<span class="thumb">' + coverArt(c.seed, c.glyph) + '</span>' +
        '<span class="grow" style="display:block"><h3>' + esc(c.title) + '</h3>' +
        '<div class="sub">' + esc(DB.teacher(c.teacher).short) + ' · ' + c.lessons + ' درس</div>' +
        '<div class="crow-foot"><span class="row" style="gap:6px">' + starsHTML(c.rating) + '<span class="sub num">' + c.rating + '</span></span>' + priceHTML(c.price) + '</div></span></button>').join('') + '</div>'
        : '<div class="empty">' + icon('bookmark', 42) + '<b>مفيش محفوظات</b><span class="sub">احفظ أي كورس من صفحته</span></div>';
    }
    if (tab === 'notifications') {
      APP.st.readNotif = true; saveState();
      return '<div class="list-card">' + DB.notifications.map(n =>
        '<div class="list-row"><span class="lr-ic" style="background:' + artHsl(n.seed, 0, 16, 30) + ';color:' + artHsl(n.seed, 0, 10, -22) + '">' + icon(n.icon, 21) + '</span>' +
        '<span class="grow"><b>' + esc(n.t) + '</b><span class="sub">' + esc(n.b) + '</span>' +
        '<span class="sub" style="font-size:10px;opacity:.8">' + esc(n.ago) + '</span></span>' +
        (n.unread ? '<i style="width:8px;height:8px;border-radius:50%;background:var(--p);flex:0 0 auto"></i>' : '') + '</div>').join('') + '</div>';
    }
    if (tab === 'wallet') {
      return '<div class="wallet-card"><span class="w-art">' + panelArt(accentHex(APP.settings.accent), 'wallet') + '</span>' +
        '<div class="w-lbl">رصيد المحفظة</div>' +
        '<div class="w-amount num">' + fmt(DB.wallet.balance) + '<small>ج.م</small></div>' +
        '<div class="w-row"><span class="w-points">' + icon('trophy', 14) + ' ' + S.points + ' نقطة</span>' +
        '<button class="btn" data-act="soon" data-msg="شحن المحفظة">شحن الرصيد</button></div></div>' +
        '<div class="sec"><div class="sec-head"><span class="h-sec">آخر العمليات</span></div>' +
        '<div class="list-card">' + DB.wallet.tx.map(x =>
          '<div class="list-row"><span class="lr-ic" style="background:' + (x.v > 0 ? 'var(--ok-c)' : 'var(--surf-3)') + ';color:' + (x.v > 0 ? 'var(--ok)' : 'var(--on-surf-v)') + '">' + icon(x.v > 0 ? 'plus' : 'card', 20) + '</span>' +
          '<span class="grow"><b>' + esc(x.t) + '</b><span class="sub">' + esc(x.d) + '</span></span>' +
          '<span class="price" style="font-size:14px;color:' + (x.v > 0 ? 'var(--ok)' : 'var(--on-surf)') + '">' +
          (x.v > 0 ? '+' : '−') + fmt(Math.abs(x.v)) + '<span class="cur">ج.م</span></span></div>').join('') + '</div></div>';
    }
    // overview
    return '<div class="acc-hero">' +
      '<span class="av av-76 av-round" style="background:var(--p-c);display:grid;place-items:center;font-size:26px;font-weight:800;color:var(--on-p-c)">' + esc(S.first.charAt(0)) + '</span>' +
      '<div class="grow"><h2>' + esc(S.name) + '</h2><div class="sub">' + esc(S.grade) + '</div>' +
      '<span class="acc-badge">' + icon('checkCircle', 12) + ' حساب موثّق</span></div>' +
      '<button class="icon-btn sm" data-act="go" data-to="#/settings">' + icon('edit', 18) + '</button></div>' +

      '<div class="wallet-card" style="margin-top:12px"><span class="w-art">' + panelArt(accentHex(APP.settings.accent), 'wallet') + '</span>' +
      '<div class="w-lbl">رصيد المحفظة</div>' +
      '<div class="w-amount num">' + fmt(DB.wallet.balance) + '<small>ج.م</small></div>' +
      '<div class="w-row"><span class="w-points">' + icon('trophy', 14) + ' ' + S.points + ' نقطة</span>' +
      '<button class="btn" data-act="go" data-to="#/account/wallet">التفاصيل</button></div></div>' +

      '<div class="acc-grid">' +
      '<button class="acc-tile" data-act="go" data-to="#/account/courses">' + icon('book', 21) +
      '<b>' + t('myCourses') + '</b><span class="sub">' + DB.courses.filter(c => isEnrolled(c.id)).length + ' كورس شغال</span></button>' +
      '<button class="acc-tile" data-act="go" data-to="#/account/saved">' + icon('bookmark', 21) +
      '<b>' + t('saved') + '</b><span class="sub">' + APP.st.saved.length + ' محفوظ</span></button>' +
      '<button class="acc-tile" data-act="go" data-to="#/account/notifications">' + icon('bell', 21) +
      '<b>' + t('notifications') + '</b><span class="sub">' + DB.notifications.filter(n => n.unread).length + ' جديد</span></button>' +
      '<button class="acc-tile" data-act="go" data-to="#/account/wallet">' + icon('wallet', 21) +
      '<b>' + t('wallet') + '</b><span class="sub">' + fmt(DB.wallet.balance) + ' ج.م</span></button>' +
      '</div>' +

      '<div class="sec"><div class="list-card">' +
      '<button class="list-row" data-act="go" data-to="#/settings"><span class="lr-ic">' + icon('settings', 21) + '</span>' +
      '<span class="grow"><b>' + t('settings') + '</b><span class="sub">المظهر واللون واللغة</span></span><span class="lr-trail">' + icon('chevron', 18) + '</span></button>' +
      '<button class="list-row" data-act="go" data-to="#/support"><span class="lr-ic">' + icon('headset', 21) + '</span>' +
      '<span class="grow"><b>' + t('support') + '</b><span class="sub">فريق الخطوة جاهز يساعدك</span></span><span class="lr-trail">' + icon('chevron', 18) + '</span></button>' +
      '<button class="list-row" data-act="go" data-to="#/admin"><span class="lr-ic">' + icon('chart', 21) + '</span>' +
      '<span class="grow"><b>' + t('admin') + '</b><span class="sub">أرقام المنصة والطلاب</span></span><span class="lr-trail">' + icon('chevron', 18) + '</span></button>' +
      '<button class="list-row" data-act="logout"><span class="lr-ic" style="background:var(--err-c);color:var(--on-err-c)">' + icon('logout', 21) + '</span>' +
      '<span class="grow"><b>' + t('logout') + '</b><span class="sub">تسجيل الخروج من الحساب</span></span></button>' +
      '</div></div>' +

      '<div style="text-align:center;padding:24px 0 6px">' + logoHTML('md') +
      '<div class="sub" style="margin-top:10px;font-size:10.5px">الخطوة أكاديمي · الإصدار 1.0 (نموذج)</div></div>';
  }
});
action('logout', () => {
  APP.st.authed = false; saveState(); go('#/auth'); snack('خرجت من الحساب');
});
