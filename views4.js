/* شاشات: الإعدادات · الدعم · لوحة الأدمن · مساعد خطوة */

/* ---------- settings ---------- */
screen('settings', {
  back: true, tab: 'account',
  title: () => t('settings'), sub: () => 'المظهر واللغة والتفضيلات',
  seed: () => accentHex(APP.settings.accent),
  render: () => {
    const S = APP.settings;
    return '<div class="set-group"><div class="set-title">المظهر</div>' +
      '<button class="set-row" data-act="toggle-dark"><span class="set-ic">' + icon('moon', 18) + '</span>' +
      '<span class="grow"><b>' + t('darkMode') + '</b><span class="sub">' + (S.dark ? 'مفعّل — ألوان ليلية' : 'مقفول — ألوان نهارية') + '</span></span>' +
      '<span class="switch ' + (S.dark ? 'on' : '') + '"><i></i></span></button>' +
      '<button class="set-row" data-act="toggle-dynamic"><span class="set-ic">' + icon('palette', 18) + '</span>' +
      '<span class="grow"><b>ألوان ديناميكية من الكورس</b><span class="sub">' + (S.dynamic ? 'الواجهة بتتلوّن بلون كل كورس' : 'ثابت على لون الأكسنت') + '</span></span>' +
      '<span class="switch ' + (S.dynamic ? 'on' : '') + '"><i></i></span></button>' +
      '<div style="padding:4px 16px 6px"><div class="sub" style="font-size:11.5px;font-weight:700">' + t('accent') + '</div></div>' +
      '<div class="swatches">' + ACCENTS.map(a =>
        '<button class="sw-item ' + (S.accent === a.id ? 'on' : '') + '" data-act="accent" data-id="' + a.id + '" aria-label="' + a.name + '">' +
        '<span class="sw-dot" style="background:' + a.hex + '">' + icon('check', 19) + '</span>' +
        '<small>' + a.name + '</small></button>').join('') + '</div></div>' +

      '<div class="set-group"><div class="set-title">اللغة</div>' +
      '<div class="set-row" style="padding-bottom:14px"><span class="set-ic">' + icon('globe', 18) + '</span>' +
      '<span class="grow"><b>' + t('language') + '</b><span class="sub">واجهة المنصة بالكامل</span></span></div>' +
      '<div style="padding:0 16px 16px"><div class="seg">' +
      '<button class="' + (S.lang === 'ar' ? 'on' : '') + '" data-act="lang" data-lang="ar">العربية</button>' +
      '<button class="' + (S.lang === 'en' ? 'on' : '') + '" data-act="lang" data-lang="en">English</button></div></div></div>' +

      '<div class="set-group"><div class="set-title">تفضيلات أخرى</div>' +
      '<button class="set-row" data-act="toggle-motion"><span class="set-ic">' + icon('video', 18) + '</span>' +
      '<span class="grow"><b>تقليل الحركة</b><span class="sub">' + (S.motion ? 'الحركة مفعّلة' : 'الحركة متقفلة') + '</span></span>' +
      '<span class="switch ' + (!S.motion ? 'on' : '') + '"><i></i></span></button>' +
      '<button class="set-row" data-act="about"><span class="set-ic">' + icon('info', 18) + '</span>' +
      '<span class="grow"><b>عن التطبيق</b><span class="sub">الخطوة أكاديمي · نموذج تصميمي</span></span>' +
      '<span class="lr-trail">' + icon('chevron', 18) + '</span></button>' +
      '<button class="set-row" data-act="reset"><span class="set-ic" style="background:var(--err-c);color:var(--on-err-c)">' + icon('close', 18) + '</span>' +
      '<span class="grow"><b>مسح البيانات التجريبية</b><span class="sub">يرجّع النموذج لحالته الأولى</span></span></button>' +
      '</div>' +
      '<p class="sub" style="text-align:center;font-size:10.5px;margin-top:6px">الخطوة أكاديمي · نسخة تجريبية 1.0</p>';
  }
});
action('toggle-dark', () => { APP.settings.dark = !APP.settings.dark; saveSettings(APP.settings); render(); });
action('toggle-dynamic', () => { APP.settings.dynamic = !APP.settings.dynamic; saveSettings(APP.settings); render(); snack(APP.settings.dynamic ? 'الألوان الديناميكية اتفعّلت' : 'اللون ثابت على الأكسنت'); });
action('toggle-motion', () => {
  APP.settings.motion = !APP.settings.motion; saveSettings(APP.settings);
  document.documentElement.classList.toggle('reduce-motion', !APP.settings.motion); render();
});
action('accent', el => { APP.settings.accent = el.dataset.id; saveSettings(APP.settings); render(); snack('لون الأكسنت اتغيّر'); });
action('lang', el => {
  APP.settings.lang = el.dataset.lang; saveSettings(APP.settings);
  document.documentElement.lang = APP.settings.lang;
  document.documentElement.dir = APP.settings.lang === 'en' ? 'ltr' : 'rtl';
  render(); snack(APP.settings.lang === 'en' ? 'Language: English' : 'اللغة: العربية');
});
action('about', () => openSheet('<h3>عن التطبيق</h3><div class="sheet-sub">نموذج تصميم Material You</div>' +
  '<div style="display:grid;place-items:center;padding:6px 0 14px">' + logoHTML('md') + '</div>' +
  '<p class="sub" style="font-size:12.5px;line-height:1.8">الخطوة أكاديمي — منصة تعليمية للثانوية العامة وكليات التمريض. النسخة دي نموذج تصميمي تفاعلي: الدخول والدفع والفيديو محاكاة، والبيانات تجريبية.</p>' +
  '<div class="list-card" style="margin-top:14px"><div class="list-row"><span class="grow"><b>الإصدار</b></span><span class="sub">1.0 (نموذج)</span></div>' +
  '<div class="list-row"><span class="grow"><b>اتجاه التصميم</b></span><span class="sub">Material You</span></div></div>' +
  '<button class="btn block" style="margin-top:14px" data-act="close-sheet">تمام</button>'));
action('reset', () => {
  localStorage.removeItem(STATE_KEY); localStorage.removeItem(SETTINGS_KEY);
  APP.settings = loadSettings(); APP.st = loadState();
  go('#/auth'); snack('اتمسحت البيانات التجريبية');
});

/* ---------- support ---------- */
screen('support', {
  back: true, tab: 'account',
  title: () => t('support'), sub: () => 'فريق الخطوة — من 9 ص لـ 9 م',
  seed: () => accentHex(APP.settings.accent),
  render: () => {
    const faqs = [
      ['إزاي أشترك في كورس؟', 'افتح صفحة الكورس واضغط «اشترك»، اختار طريقة الدفع وأكد. الكورس بيفتح فورًا في «كورساتي».'],
      ['الكورس بيفضل معايا قد إيه؟', 'الاشتراك في الكورس لمدة سنة كاملة من يوم الدفع، والباقة بيفتح كل كورساتها سنة كاملة.'],
      ['ينفع أتفرج على الموبايل؟', 'أيوه، المنصة شغالة على الموبايل والتابلت واللاب. تقدر تكمّل من نفس المكان اللي وقفت عنده.'],
      ['نسيت كلمة السر', 'اضغط «استعادة» في شاشة الدخول، هيوصلك كود على الموبايل. لو الموبايل اتغيّر كلّم الدعم.']
    ];
    return '<div class="sup-hero"><h2>محتاج مساعدة؟</h2>' +
      '<p>فريق الدعم بيرد في أقل من ساعة خلال مواعيد العمل، ومساعد خطوة موجود 24 ساعة للأسئلة السريعة.</p></div>' +
      '<div class="sup-channels">' +
      '<button class="sup-ch" data-act="soon" data-msg="محادثة واتساب">' + icon('chat', 22) + '<b>واتساب</b><div class="sub">رد سريع</div></button>' +
      '<button class="sup-ch" data-act="soon" data-msg="اتصال هاتفي">' + icon('phone', 22) + '<b>اتصال</b><div class="sub">9ص–9م</div></button>' +
      '<button class="sup-ch" data-act="soon" data-msg="إرسال إيميل">' + icon('mail', 22) + '<b>إيميل</b><div class="sub">خلال يوم</div></button>' +
      '</div>' +
      '<div class="sec"><div class="sec-head"><span class="h-sec">أسئلة متكررة</span></div>' +
      '<div class="faq">' + faqs.map((f, i) =>
        '<div class="faq-item" data-i="' + i + '"><button class="faq-q" data-act="faq" data-i="' + i + '">' + esc(f[0]) + icon('down', 18) + '</button>' +
        '<div class="faq-a">' + esc(f[1]) + '</div></div>').join('') + '</div></div>' +
      '<div class="sec"><div class="sec-head"><span class="h-sec">ابعت رسالة للدعم</span></div>' +
      '<div class="card"><label class="field"><span>الموضوع</span><input class="input" id="supSubject" placeholder="مثال: مشكلة في الاشتراك"></label>' +
      '<label class="field"><span>الرسالة</span><textarea class="input" id="supMsg" placeholder="اكتب تفاصيل المشكلة..."></textarea></label>' +
      '<button class="btn block" data-act="send-ticket">' + icon('share') + ' إرسال</button></div></div>';
  }
});
action('faq', el => {
  const item = el.closest('.faq-item');
  const open = item.classList.contains('open');
  $$('.faq-item').forEach(x => x.classList.remove('open'));
  if (!open) item.classList.add('open');
});
action('send-ticket', () => {
  const s = $('#supSubject'), m = $('#supMsg');
  if (!s.value.trim() || !m.value.trim()) { snack('اكتب الموضوع والرسالة'); return; }
  s.value = ''; m.value = '';
  snack('تم إرسال رسالتك — هيرد عليك الدعم قريب');
});

/* ---------- admin ---------- */
screen('admin', {
  back: true, tabbar: false,
  title: () => 'لوحة الأدمن', sub: () => 'نظرة سريعة على المنصة',
  seed: () => accentHex(APP.settings.accent),
  actions: () => '<button class="tb-btn" data-act="soon" data-msg="تقرير الشهر">' + icon('download') + '</button>',
  render: () => {
    const A = DB.admin;
    const max = Math.max.apply(null, A.chart);
    return '<div class="kpis">' + A.kpis.map(k =>
      '<div class="kpi"><div class="k-top">' + icon(k.icon, 18) + '<span class="trend">' + icon('up', 12) + k.t + '</span></div>' +
      '<b>' + k.v + '</b><span>' + k.l + '</span></div>').join('') + '</div>' +
      '<div class="chart-card"><div class="ch-head"><h4>الاشتراكات آخر ٧ أيام</h4>' +
      '<span class="badge">+19%</span></div>' +
      '<div class="bars">' + A.chart.map((v, i) =>
        '<div class="bar ' + (v === max ? 'hi' : '') + '"><i style="height:' + Math.round(v / max * 100) + '%"></i><span>' + A.chartLabels[i] + '</span></div>').join('') + '</div></div>' +
      '<div class="sec"><div class="sec-head"><span class="h-sec">أعلى الكورسات</span>' +
      '<span class="count">آخر 30 يوم</span></div>' +
      '<div class="list-card">' + DB.courses.slice(0, 4).map((c, i) =>
        '<div class="list-row"><span class="lr-ic" style="background:' + artHsl(c.seed, 0, 16, 30) + ';color:' + artHsl(c.seed, 0, 10, -22) + '">' + (i + 1) + '</span>' +
        '<span class="grow"><b>' + esc(c.title) + '</b><span class="sub">' + fmt(c.ratings * 7) + ' مشاهدة · ' + c.rating + ' تقييم</span></span>' +
        '<span class="sub num">' + fmt(c.price * 12) + ' ج.م</span></div>').join('') + '</div></div>' +
      '<div class="sec"><div class="sec-head"><span class="h-sec">آخر الطلاب</span>' +
      '<button class="sec-link" data-act="soon" data-msg="كل الطلاب">' + t('seeAll') + icon('forward', 16) + '</button></div>' +
      '<div class="list-card">' + A.students.map(s =>
        '<div class="list-row"><span class="av av-44 av-round" style="background:var(--p-c);display:grid;place-items:center;font-weight:800;color:var(--on-p-c)">' + esc(s.n.charAt(0)) + '</span>' +
        '<span class="grow"><b>' + esc(s.n) + '</b><span class="sub">' + esc(s.g) + '</span></span>' +
        '<span style="text-align:end"><span class="badge ' + (s.s === 'نشط' ? '' : s.s === 'متأخر' ? 'warn' : 'ghost') + '">' + s.s + '</span>' +
        '<div class="sub num" style="font-size:10px;margin-top:3px">' + s.p + ' إكمال</div></span></div>').join('') + '</div></div>' +
      '<div class="row" style="gap:9px;margin-top:16px">' +
      '<button class="btn tonal" style="flex:1" data-act="soon" data-msg="إضافة كورس">' + icon('plus', 18) + ' كورس</button>' +
      '<button class="btn tonal" style="flex:1" data-act="soon" data-msg="إرسال إشعار">' + icon('bell', 18) + ' إشعار</button></div>';
  }
});

/* ---------- assistant sheet ---------- */
const CHAT = [{ me: false, txt: 'أهلاً يا أحمد 👋 أنا مساعد خطوة. أقدر أرشحلك درس، أشرح سؤال، أو أقولك فاضل إيه في كورساتك.' }];
function chatHTML() {
  return '<h3>مساعد خطوة</h3><div class="sheet-sub">ردود تجريبية على الأسئلة الشائعة</div>' +
    '<div style="max-height:46vh;overflow:auto;display:flex;flex-direction:column;gap:9px;padding:2px 0 12px">' +
    CHAT.map(m => '<div style="align-self:' + (m.me ? 'flex-end' : 'flex-start') + ';max-width:86%;background:' + (m.me ? 'var(--p)' : 'var(--surf-3)') + ';color:' + (m.me ? 'var(--on-p)' : 'var(--on-surf)') + ';padding:11px 14px;border-radius:18px;font-size:13px;line-height:1.65">' + esc(m.txt) + '</div>').join('') +
    '</div>' +
    '<div class="chips" style="margin-bottom:10px">' + ['فاضل إيه في كورساتي؟', 'رشحلي كورس', 'إزاي أدفع؟'].map(q =>
      '<button class="chip small" data-act="ask" data-q="' + q + '">' + q + '</button>').join('') + '</div>' +
    '<div class="searchbar" style="height:50px"><input id="chatInput" placeholder="اكتب سؤالك..."><button class="icon-btn sm filled" data-act="ask-input">' + icon('forward', 18) + '</button></div>';
}
function chatReply(q) {
  const s = q.trim();
  if (s.indexOf('كورسات') > -1 || s.indexOf('فاضل') > -1) return 'في كورساتك: الفيزياء 42% (فاضل 14 درس) والرياضيات 68%. أقرب حاجة تكمّلها درس «قانون كيرشوف» — 38 دقيقة.';
  if (s.indexOf('رشح') > -1 || s.indexOf('كورس') > -1) return 'على حسب مستواك: لو بتحب البرمجة جرّب «أساسيات بايثون» (4.9)، ولو عايز تقفل الثانوية خد «كيمياء عضوية» مع باقة علمي علوم.';
  if (s.indexOf('دفع') > -1 || s.indexOf('أدفع') > -1) return 'الدفع متاح بمحفظة الخطوة، إنستاباي، فودافون كاش، أو فوري. أي مبلغ بيوصل رصيدك فورًا والكورس بيفتح على طول.';
  return 'تحت أمرك — اسألني عن أي كورس أو درس، وأقدر أوصلك للدعم البشري لو محتاج.';
}
action('assistant', () => openSheet(chatHTML()));
action('ask', el => { const q = el.dataset.q; CHAT.push({ me: true, txt: q }); CHAT.push({ me: false, txt: chatReply(q) }); openSheet(chatHTML()); });
action('ask-input', () => {
  const i = $('#chatInput'); if (!i || !i.value.trim()) { snack('اكتب سؤالك'); return; }
  const q = i.value; CHAT.push({ me: true, txt: q }); CHAT.push({ me: false, txt: chatReply(q) });
  openSheet(chatHTML());
});
