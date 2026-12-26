/* شاشات: صفحة الكورس · مشغل الدرس · الكويز */

/* ---------- payment sheet ---------- */
function openPaySheet(courseOrPkg, kind) {
  const item = courseOrPkg;
  const methods = [
    { id: 'wallet', n: 'محفظة الخطوة', s: 'الرصيد 1,250 ج.م', i: 'wallet' },
    { id: 'instapay', n: 'إنستاباي', s: 'تحويل فوري', i: 'card' },
    { id: 'vodafone', n: 'فودافون كاش', s: '0106 138 6911', i: 'phone' },
    { id: 'fawry', n: 'فوري', s: 'كود دفع', i: 'bag' }
  ];
  openSheet('<h3>إتمام الاشتراك</h3>' +
    '<div class="sheet-sub">' + esc(item.title || item.name) + '</div>' +
    '<div class="card flat" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">' +
    '<span class="sub">الإجمالي</span>' + priceHTML(item.price, 0, 'lg') + '</div>' +
    '<div class="list-card">' + methods.map((m, idx) =>
      '<button class="list-row" data-act="pay-method" data-m="' + m.id + '">' +
      '<span class="lr-ic">' + icon(m.i, 21) + '</span>' +
      '<span class="grow"><b>' + m.n + '</b><span class="sub">' + m.s + '</span></span>' +
      '<span class="lr-trail">' + (idx === 0 ? '<span class="badge">مفضل</span>' : '') + icon('chevron', 18) + '</span></button>').join('') + '</div>' +
    '<button class="btn block" style="margin-top:16px" data-act="pay-confirm" data-id="' + item.id + '" data-kind="' + kind + '">تأكيد الدفع</button>' +
    '<p class="sub" style="text-align:center;margin-top:10px;font-size:10.5px">دفع تجريبي — مفيش أي مبلغ حقيقي</p>');
}
action('pay-method', el => snack('اتختار: ' + (el.querySelector('b') || {}).textContent));
action('pay-confirm', el => {
  const id = el.dataset.id, kind = el.dataset.kind;
  if (kind === 'pkg') {
    DB.packages.find(p => p.id === id);
    DB.courses.filter(c => c.subject).slice(0, 3).forEach(c => { if (APP.st.enrolled.indexOf(c.id) < 0) APP.st.enrolled.push(c.id); });
  } else if (APP.st.enrolled.indexOf(id) < 0) APP.st.enrolled.push(id);
  saveState(); closeSheet(); render(); snack('تم الاشتراك — الكورس مفتوح لك الآن');
});

/* ---------- course page ---------- */
screen('course', {
  back: true, tab: 'courses',
  title: p => DB.course(p[0]) ? DB.course(p[0]).title : 'كورس',
  sub: p => DB.course(p[0]) ? DB.teacher(DB.course(p[0]).teacher).short : '',
  seed: p => DB.course(p[0]) ? DB.course(p[0]).seed : accentHex(APP.settings.accent),
  actions: () => '<button class="tb-btn" data-act="soon" data-msg="مشاركة الكورس">' + icon('share') + '</button>',
  render: p => {
    const c = DB.course(p[0]) || DB.courses[0];
    const tch = DB.teacher(c.teacher);
    const en = isEnrolled(c.id);
    const chapters = c.chapters || [];
    const openIdx = APP.openChapter == null ? 0 : APP.openChapter;
    return '<div class="cp-hero">' + coverArt(c.seed, c.glyph) +
      '<span class="cp-scrim"></span>' +
      '<div class="cp-tags"><span>' + esc(c.subject) + '</span><span>' + esc(c.level) + '</span>' +
      (en ? '<span>' + icon('checkCircle', 13) + ' ' + t('enrolled') + '</span>' : '<span>' + icon('lock', 13) + ' مقفول</span>') + '</div></div>' +

      '<div class="cp-head"><h1>' + esc(c.title) + '</h1>' +
      '<div class="cp-facts"><span class="fact">' + starsHTML(c.rating) + '<b class="num">' + c.rating + '</b> (' + c.ratings + ')</span>' +
      '<span class="fact">' + icon('video', 16) + c.lessons + ' درس</span>' +
      '<span class="fact">' + icon('clock', 16) + c.hours + ' ساعة</span>' +
      '<span class="fact">' + icon('users', 16) + fmt(tch.students) + '</span></div>' +

      '<button class="cp-teacher" data-act="go" data-to="#/teacher/' + tch.id + '">' +
      teacherAv(tch, 52, 'av-round') +
      '<span class="grow"><b>' + esc(tch.name) + (tch.verified ? icon('checkCircle', 15) : '') + '</b>' +
      '<span class="sub">' + esc(tch.subject) + ' · ' + tch.years + ' سنة خبرة</span></span>' +
      '<span class="lr-trail">' + icon('chevron', 18) + '</span></button>' +

      '<div class="cp-buy ' + (en ? 'owned' : '') + '">' +
      '<div><div class="lbl">' + (en ? '<span class="badge">' + icon('checkCircle', 13) + ' ' + t('enrolled') + '</span>' : 'سعر الكورس كامل') + '</div>' +
      (en ? '<div class="row" style="gap:6px;margin-top:4px"><b style="font-size:15px">' + courseProgress(c) + '% مكتمل</b></div>'
        : priceHTML(c.price, c.old, 'lg')) + '</div>' +
      (en ? '<button class="btn" data-act="go" data-to="#/lesson/' + c.id + '/l1">' + t('startHere') + '</button>'
        : '<button class="btn" data-act="subscribe" data-id="' + c.id + '">' + t('subscribe') + '</button>') +
      '</div>' +

      (!en ? '<div class="notice" style="margin-top:12px">' + icon('lock', 19) +
        '<span>الشابترات مقفولة لحد ما تشترك. أول درسين في الكورس معاينة مجانية — تقدر تشوفهم قبل الدفع.</span></div>' : '') +

      '<div class="sec"><div class="sec-head"><span class="h-sec">' + t('about') + '</span></div>' +
      '<p class="sub" style="font-size:13.5px;line-height:1.85;color:var(--on-surf-v)">' + esc(c.desc) + '</p></div>' +

      '<div class="sec"><div class="sec-head"><span class="h-sec">' + t('content') + '</span>' +
      '<span class="count">' + chapters.length + ' شابتر · ' + c.lessons + ' درس</span></div>' +
      '<div class="chapters">' + chapters.map((ch, ci) => {
        const lessons = ch.lessons.map((l, li) => {
          const free = l.free || en;
          const doneKey = c.id + ':' + l.id;
          const done = !!APP.st.done[doneKey];
          return '<button class="lesson-row ' + (done ? 'done' : '') + '" data-act="lesson" data-c="' + c.id + '" data-l="' + l.id + '" data-free="' + (free ? 1 : 0) + '">' +
            '<span class="l-ic">' + icon(done ? 'check' : free ? 'play' : 'lock', 17) + '</span>' +
            '<span class="grow"><b>' + esc(l.t) + '</b><span class="sub">' + l.d + ' دقيقة' + (l.free && !en ? ' · معاينة مجانية' : '') + '</span></span>' +
            (free ? '' : '<span class="l-lock">' + icon('lock', 15) + '</span>') + '</button>';
        }).join('');
        return '<div class="chapter ' + (ci === openIdx ? 'open' : '') + '">' +
          '<button class="ch-head" data-act="chapter" data-i="' + ci + '">' +
          '<span class="ch-num num">' + (ci + 1) + '</span>' +
          '<span class="grow"><b>' + esc(ch.title) + '</b><span class="sub">' + ch.lessons.length + ' دروس</span></span>' +
          icon('chevron', 19, 'chev') + '</button>' +
          '<div class="ch-lessons">' + lessons + '</div></div>';
      }).join('') + '</div></div>' +

      '<div class="sec"><div class="sec-head"><span class="h-sec">' + t('reviews') + '</span>' +
      '<span class="count">' + c.ratings + ' تقييم</span></div>' +
      '<div class="card"><div class="rate-sum"><div style="text-align:center"><div class="big num">' + c.rating + '</div>' +
      starsHTML(c.rating) + '<div class="sub" style="font-size:10.5px;margin-top:2px">' + c.ratings + ' تقييم</div></div>' +
      '<div class="bars-mini">' + [5, 4, 3, 2, 1].map((s, i) => {
        const w = [78, 15, 4, 2, 1][i];
        return '<div class="bm"><span>' + s + '</span><div class="progress"><i style="width:' + w + '%"></i></div><span>' + w + '%</span></div>';
      }).join('') + '</div></div>' +
      DB.reviews.map(r => '<div class="review"><span class="av av-44 av-round" style="background:var(--s-c);display:grid;place-items:center;font-weight:800">' +
        esc(r.n.charAt(0)) + '</span><div class="grow"><div class="r-top"><b>' + esc(r.n) + '</b>' + starsHTML(r.r) + '</div>' +
        '<div class="sub" style="font-size:11px">' + esc(r.d) + '</div><p>' + esc(r.b) + '</p></div></div>').join('') +
      '</div></div>' +

      '<button class="btn tonal block" style="margin-top:16px" data-act="soon" data-msg="كتابة تقييم">' + icon('edit') + ' اكتب تقييمك</button>';
  }
});
action('subscribe', el => openPaySheet(DB.course(el.dataset.id), 'course'));
action('chapter', el => {
  const i = Number(el.dataset.i);
  APP.openChapter = (APP.openChapter === i) ? -1 : i;
  render();
});
action('lesson', el => {
  if (el.dataset.free === '0') {
    const c = DB.course(el.dataset.c);
    snack('الدرس مقفول — اشترك في الكورس بـ ' + fmt(c.price) + ' ج.م');
    openPaySheet(c, 'course');
    return;
  }
  go('#/lesson/' + el.dataset.c + '/' + el.dataset.l);
});

/* ---------- lesson player ---------- */
let LESSON_TAB = 'next';
screen('lesson', {
  back: true, tabbar: false,
  title: p => {
    const c = DB.course(p[0]);
    return c ? c.title : 'الدرس';
  },
  sub: p => {
    const c = DB.course(p[0]);
    if (!c) return '';
    let n = 0, idx = 0;
    (c.chapters || []).forEach(ch => ch.lessons.forEach(l => { n++; if (l.id === p[1]) idx = n; }));
    return 'الدرس ' + (idx || 1) + ' من ' + c.lessons;
  },
  seed: p => DB.course(p[0]) ? DB.course(p[0]).seed : accentHex(APP.settings.accent),
  actions: () => '<button class="tb-btn" data-act="soon" data-msg="تحميل الدرس">' + icon('download') + '</button>',
  render: p => {
    const c = DB.course(p[0]) || DB.courses[0];
    const all = [];
    (c.chapters || []).forEach(ch => ch.lessons.forEach(l => all.push(Object.assign({ ch: ch.title }, l))));
    const i = Math.max(0, all.findIndex(l => l.id === p[1]));
    const l = all[i] || all[0];
    const next = all[i + 1];
    const doneKey = c.id + ':' + l.id;
    const done = !!APP.st.done[doneKey];
    const note = APP.st.notes[doneKey] || '';
    const rate = APP.st.ratings[doneKey] || 0;
    const tabs = [
      { id: 'next', l: t('nextLesson'), i: 'play' },
      { id: 'files', l: t('attachments'), i: 'file' },
      { id: 'quiz', l: t('quiz'), i: 'help' },
      { id: 'notes', l: t('notes'), i: 'edit' },
      { id: 'rate', l: t('rate'), i: 'star' },
      { id: 'support', l: 'دعم', i: 'headset' }
    ];
    let panel = '';
    if (LESSON_TAB === 'next') {
      panel = '<div class="panel"><h4>' + icon('play') + ' الدرس التالي</h4>' +
        (next ? '<button class="next-card" data-act="go" data-to="#/lesson/' + c.id + '/' + next.id + '">' +
          '<span class="thumb">' + coverArt(c.seed, c.glyph) + '</span>' +
          '<span class="grow"><b>' + esc(next.t) + '</b><span class="sub">' + esc(next.ch) + ' · ' + next.d + ' دقيقة</span></span>' +
          icon('chevron', 18) + '</button>'
          : '<div class="sub">دي آخر درس في الكورس — راجع الكويز النهائي.</div>') +
        '<button class="btn tonal block" style="margin-top:12px" data-act="quiz" data-c="' + c.id + '">' + icon('help') + ' كويز الشابتر</button></div>';
    } else if (LESSON_TAB === 'files') {
      const files = [
        { n: 'مذكرة الدرس (PDF)', s: '2.4 ميجا · 12 صفحة' },
        { n: 'ورقة المسائل المحلولة', s: '860 كيلو · 4 صفحات' },
        { n: 'شرح الدرس مكتوب', s: '1.1 ميجا · 8 صفحات' }
      ];
      panel = '<div class="panel"><h4>' + icon('file') + ' مرفقات الدرس</h4>' +
        files.map(f => '<div class="att-row"><span class="att-ic">' + icon('file', 18) + '</span>' +
          '<span class="grow"><b>' + f.n + '</b><span class="sub">' + f.s + '</span></span>' +
          '<button class="icon-btn sm" data-act="soon" data-msg="تحميل المرفق">' + icon('download', 18) + '</button></div>').join('') + '</div>';
    } else if (LESSON_TAB === 'quiz') {
      panel = '<div class="panel"><h4>' + icon('help') + ' كويز على الدرس</h4>' +
        '<p class="sub" style="font-size:12.5px">5 أسئلة اختيار من متعدد — نتيجة فورية ومراجعة لكل سؤال.</p>' +
        '<button class="btn block" style="margin-top:12px" data-act="quiz" data-c="' + c.id + '">ابدأ الكويز</button></div>';
    } else if (LESSON_TAB === 'notes') {
      panel = '<div class="panel"><h4>' + icon('edit') + ' ملاحظاتك</h4>' +
        '<textarea class="input" id="noteBox" placeholder="اكتب ملاحظاتك على الدرس هنا...">' + esc(note) + '</textarea>' +
        '<button class="btn block" style="margin-top:10px" data-act="save-note" data-key="' + doneKey + '">' + icon('check') + ' حفظ الملاحظة</button></div>';
    } else if (LESSON_TAB === 'rate') {
      panel = '<div class="panel"><h4>' + icon('star') + ' قيّم الدرس</h4>' +
        '<div class="star-pick">' + [1, 2, 3, 4, 5].map(n =>
          '<button class="' + (n <= rate ? 'on' : '') + '" data-act="rate" data-n="' + n + '" data-key="' + doneKey + '" aria-label="' + n + ' نجوم">' + icon('star', 30) + '</button>').join('') + '</div>' +
        '<div class="sub" style="text-align:center">' + (rate ? 'شكرًا! تقييمك ' + rate + '/5' : 'اضغط على النجوم للتقييم') + '</div></div>';
    } else {
      panel = '<div class="panel"><h4>' + icon('headset') + ' محتاج مساعدة؟</h4>' +
        '<p class="sub" style="font-size:12.5px">فريق الدعم متاح من 9 ص لـ 9 م — أو اسأل مساعد خطوة.</p>' +
        '<div class="row" style="gap:8px;margin-top:12px">' +
        '<button class="btn tonal sm" data-act="go" data-to="#/support">' + icon('chat', 18) + ' الدعم</button>' +
        '<button class="btn sm" data-act="assistant">' + icon('sparkle', 18) + ' مساعد خطوة</button></div></div>';
    }
    return '<div class="player"><span class="p-art">' + coverArt(c.seed, c.glyph, { side: 1 }) + '</span><span class="p-scrim"></span>' +
      '<div class="p-center"><button class="p-play" data-act="play-toggle" aria-label="تشغيل">' + icon('play', 28) + '</button></div>' +
      '<div class="p-bottom"><div class="p-bar"><i style="width:38%"></i><u style="inset-inline-start:38%"></u></div>' +
      '<div class="p-times"><span class="num">14:20</span><span class="p-tools">' + icon('pause', 17) + icon('settings', 17) + icon('video', 17) + '</span><span class="num">38:00</span></div></div></div>' +

      '<div class="ls-head"><div class="crumb">' + icon('book', 14) + esc(l.ch) + '</div>' +
      '<h1>' + esc(l.t) + '</h1></div>' +
      '<div class="ls-actions">' +
      '<button class="btn ' + (done ? 'tonal' : '') + '" data-act="complete" data-key="' + doneKey + '">' +
      icon(done ? 'checkCircle' : 'check', 18) + (done ? 'تمّيت الدرس' : 'علّم كمكتمل') + '</button>' +
      '<button class="icon-btn ' + (APP.st.saved.indexOf(c.id) > -1 ? 'tonal' : '') + '" data-act="save-course" data-id="' + c.id + '" aria-label="حفظ">' + icon('bookmark') + '</button>' +
      '<button class="icon-btn" data-act="soon" data-msg="مشاركة الدرس" aria-label="مشاركة">' + icon('share') + '</button></div>' +
      '<div class="chips" style="margin-top:14px">' + tabs.map(tb =>
        '<button class="chip small ' + (LESSON_TAB === tb.id ? 'active' : '') + '" data-act="ltab" data-tab="' + tb.id + '">' + icon(tb.i, 15) + tb.l + '</button>').join('') + '</div>' +
      panel;
  }
});
action('ltab', el => { LESSON_TAB = el.dataset.tab; render(); });
action('play-toggle', el => {
  el.innerHTML = icon('pause', 28);
  snack('الفيديو هيشتغل هنا — النموذج بيحاكي المشغل');
  setTimeout(() => { el.innerHTML = icon('play', 28); }, 1400);
});
action('complete', el => {
  const k = el.dataset.key;
  APP.st.done[k] = !APP.st.done[k];
  if (APP.st.done[k]) DB.student.points += 2;
  saveState(); render();
  snack(APP.st.done[k] ? 'تمام! اتضاف +2 نقاط' : 'اتشال من المكتمل');
});
action('save-course', el => {
  const id = el.dataset.id, i = APP.st.saved.indexOf(id);
  if (i > -1) APP.st.saved.splice(i, 1); else APP.st.saved.push(id);
  saveState(); render();
  snack(i > -1 ? 'اتشال من المحفوظات' : 'اتحفظ في المحفوظات');
});
action('save-note', el => {
  const box = $('#noteBox');
  APP.st.notes[el.dataset.key] = box ? box.value : '';
  saveState(); snack('الملاحظة اتحفظت');
});
action('rate', el => {
  APP.st.ratings[el.dataset.key] = Number(el.dataset.n);
  saveState(); render(); snack('شكرًا على تقييمك');
});
action('quiz', el => { QZ = { i: 0, a: {}, done: false }; go('#/quiz/' + el.dataset.c); });

/* ---------- quiz ---------- */
let QZ = { i: 0, a: {}, done: false };
screen('quiz', {
  back: true, tabbar: false,
  title: () => 'كويز الدرس',
  sub: p => DB.course(p[0]) ? DB.quiz.c1.title : '',
  seed: p => DB.course(p[0]) ? DB.course(p[0]).seed : accentHex(APP.settings.accent),
  render: p => {
    const c = DB.course(p[0]) || DB.courses[0];
    const quiz = DB.quiz[p[0]] || DB.quiz.c1;
    const qs = quiz.qs;
    if (QZ.done) {
      const right = qs.filter((q, i) => QZ.a[i] === q.a).length;
      const pct = Math.round(right / qs.length * 100);
      const circ = 2 * Math.PI * 64;
      const ok = pct >= 60;
      return '<div class="result-hero"><div class="ring">' +
        '<svg viewBox="0 0 148 148" width="148" height="148"><circle cx="74" cy="74" r="64" fill="none" stroke="var(--surf-3)" stroke-width="11"/>' +
        '<circle cx="74" cy="74" r="64" fill="none" stroke="' + (ok ? 'var(--ok)' : 'var(--err)') + '" stroke-width="11" stroke-linecap="round" ' +
        'stroke-dasharray="' + (circ * pct / 100) + ' ' + circ + '"/></svg>' +
        '<div class="ring-in"><b class="num">' + pct + '%</b><span>' + right + ' من ' + qs.length + '</span></div></div>' +
        '<h2 style="font-size:20px;font-weight:800;margin-top:14px">' + (ok ? 'أداء حلو!' : 'محتاج مراجعة') + '</h2>' +
        '<p class="sub" style="margin-top:4px">' + (ok ? 'جاوبت ' + right + ' صح من ' + qs.length + ' — كمّل كده' : 'راجع الأسئلة اللي غلطت فيها وبعدين أعِد الكويز') + '</p>' +
        '<div class="row" style="gap:9px;margin-top:18px"><button class="btn tonal" style="flex:1" data-act="quiz-again">' + icon('refresh', 18) + ' إعادة</button>' +
        '<button class="btn" style="flex:1" data-act="go" data-to="#/course/' + c.id + '">' + icon('book', 18) + ' الكورس</button></div></div>' +

        '<div class="sec"><div class="sec-head"><span class="h-sec">مراجعة الإجابات</span><span class="count">' + qs.length + ' أسئلة</span></div>' +
        '<div class="card">' + qs.map((q, i) => {
          const mine = QZ.a[i], good = mine === q.a;
          return '<div class="review-item ' + (good ? 'ok' : 'no') + '">' +
            '<span class="r-ic">' + icon(good ? 'check' : 'close', 16) + '</span>' +
            '<div class="grow"><b>' + esc(q.q) + '</b>' +
            '<div class="sub">إجابتك: ' + esc(q.o[mine] || '—') + (good ? '' : ' · الصح: ' + esc(q.o[q.a])) + '</div></div></div>';
        }).join('') + '</div></div>';
    }
    const q = qs[QZ.i];
    const picked = QZ.a[QZ.i];
    const pct = Math.round((QZ.i + 1) / qs.length * 100);
    return '<div class="quiz-top"><span class="sub">سؤال ' + (QZ.i + 1) + ' من ' + qs.length + '</span>' +
      '<span class="sub num">' + esc(c.title.split('—')[0]) + '</span></div>' +
      '<div class="progress" style="margin-bottom:14px"><i style="width:' + pct + '%"></i></div>' +
      '<div class="q-card"><div class="q-num">سؤال ' + (QZ.i + 1) + '</div>' +
      '<h2>' + esc(q.q) + '</h2>' +
      '<div class="opts">' + q.o.map((o, oi) =>
        '<button class="opt ' + (picked === oi ? 'on' : '') + '" data-act="opt" data-i="' + oi + '">' +
        '<span class="o-mark">' + 'أبجد'[oi] + '</span><span class="t">' + esc(o) + '</span></button>').join('') + '</div></div>' +
      '<div class="quiz-foot">' +
      (QZ.i > 0 ? '<button class="btn tonal" data-act="qprev">السابق</button>' : '') +
      '<button class="btn" style="flex:2" data-act="qnext" ' + (picked == null ? 'disabled' : '') + '>' +
      (QZ.i === qs.length - 1 ? 'اعرض النتيجة' : 'التالي') + icon('forward', 18) + '</button></div>';
  }
});
action('opt', el => { QZ.a[QZ.i] = Number(el.dataset.i); render(); });
action('qnext', () => {
  const c = parseHash().params[0] || 'c1';
  const quiz = DB.quiz[c] || DB.quiz.c1;
  if (QZ.i < quiz.qs.length - 1) { QZ.i++; render(); }
  else { QZ.done = true; render(); }
});
action('qprev', () => { if (QZ.i > 0) { QZ.i--; render(); } });
action('quiz-again', () => { QZ = { i: 0, a: {}, done: false }; render(); });
