/* رسومات مولّدة (SVG): أغلفة الكورسات · مونوجرام المحاضرين · أغلفة الباقات والمنتجات */
let ART_ID = 0;

function artHsl(hex, dh, ds, dl) {
  const c = hexToHsl(hex);
  return hsl(c.h + (dh || 0), Math.max(8, Math.min(92, c.s + (ds || 0))), Math.max(6, Math.min(96, c.l + (dl || 0))));
}

/* غلاف الكورس: تدرّج غني + بقع عضوية + شبكة نقط + رمز المادة */
function coverArt(seed, glyph, opt) {
  const o = opt || {};
  const id = 'cg' + (++ART_ID);
  const h = hexToHsl(seed).h;
  const top = hsl(h, Math.min(86, hexToHsl(seed).s + 14), 60);
  const mid = hsl(h + 12, hexToHsl(seed).s, 44);
  const bot = hsl(h + 30, Math.max(30, hexToHsl(seed).s - 6), 26);
  const blob = hsl(h - 34, Math.min(80, hexToHsl(seed).s + 8), 66);
  const g = ICONS[glyph] || ICONS.book;
  const gs = o.side ? 58 : 88;
  const gx = o.side ? 236 : (320 - gs) / 2;
  const gy = o.side ? 34 : (200 - gs) / 2 - 6;
  return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="">' +
    '<defs>' +
    '<linearGradient id="' + id + '" x1="0" y1="0" x2=".85" y2="1">' +
    '<stop offset="0" stop-color="' + top + '"/><stop offset=".52" stop-color="' + mid + '"/><stop offset="1" stop-color="' + bot + '"/></linearGradient>' +
    '<radialGradient id="' + id + 'r" cx=".2" cy=".06" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
    '<pattern id="' + id + 'd" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1.6" cy="1.6" r="1.25" fill="#fff" fill-opacity=".16"/></pattern>' +
    '</defs>' +
    '<rect width="320" height="200" fill="url(#' + id + ')"/>' +
    '<rect width="320" height="200" fill="url(#' + id + 'r)"/>' +
    '<ellipse cx="266" cy="26" rx="132" ry="96" fill="' + blob + '" opacity=".34"/>' +
    '<ellipse cx="16" cy="204" rx="104" ry="76" fill="#fff" opacity=".07"/>' +
    '<rect width="320" height="200" fill="url(#' + id + 'd)" opacity=".55"/>' +
    '<g transform="translate(' + gx + ' ' + gy + ') scale(' + (gs / 24) + ')" fill="none" stroke="#fff" stroke-opacity="' + (o.side ? '.5' : '.92') + '" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">' + g + '</g>' +
    '</svg>';
}

/* مونوجرام المحاضر — حرف الاسم على تدرّج هادي (بدل رسم كرتوني) */
function avatarArt(teacher) {
  const seed = teacher.seed || '#2F5AA8';
  const id = 'mg' + (++ART_ID);
  const c = hexToHsl(seed);
  const a = hsl(c.h, Math.min(76, c.s + 10), 58), b = hsl(c.h + 24, c.s, 34);
  const nm = (teacher.short || teacher.name || '؟').replace(/^(أ\.|د\.|م\.|مستر|مسيو)\s*/, '').trim();
  const parts = nm.split(/\s+/).filter(Boolean);
  const letter = ((parts[0] || '؟').charAt(0) + (parts[1] ? parts[1].charAt(0) : '')).slice(0, 2);
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + (teacher.short || '') + '">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs>' +
    '<rect width="100" height="100" fill="url(#' + id + ')"/>' +
    '<circle cx="82" cy="16" r="34" fill="#fff" opacity=".13"/>' +
    '<circle cx="12" cy="92" r="26" fill="#fff" opacity=".08"/>' +
    '<text x="50" y="50" text-anchor="middle" dominant-baseline="central" font-family="Noto Sans Arabic, sans-serif" font-size="34" font-weight="800" fill="#fff" fill-opacity=".96">' + letter + '</text>' +
    '</svg>';
}

/* خلفية الباقة / المحفظة */
function panelArt(seed, glyph) {
  const id = 'pn' + (++ART_ID);
  const c = hexToHsl(seed);
  const a = hsl(c.h, Math.min(84, c.s + 12), 56), b = hsl(c.h + 28, Math.max(34, c.s - 4), 32);
  const g = ICONS[glyph] || ICONS.box;
  return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs>' +
    '<rect width="320" height="200" fill="url(#' + id + ')"/>' +
    '<circle cx="300" cy="16" r="86" fill="#fff" opacity=".13"/>' +
    '<circle cx="18" cy="196" r="66" fill="#fff" opacity=".07"/>' +
    '<g transform="translate(214 108) scale(3.6)" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' + g + '</g>' +
    '</svg>';
}

/* غلاف منتج المتجر */
function productArt(seed, glyph) {
  const id = 'pd' + (++ART_ID);
  const c = hexToHsl(seed);
  const a = hsl(c.h, Math.min(88, c.s + 16), 66), b = hsl(c.h + 20, c.s, 46);
  const g = ICONS[glyph] || ICONS.box;
  return '<svg viewBox="0 0 160 140" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs>' +
    '<rect width="160" height="140" fill="url(#' + id + ')"/>' +
    '<circle cx="138" cy="14" r="42" fill="#fff" opacity=".2"/>' +
    '<circle cx="16" cy="132" r="30" fill="#fff" opacity=".1"/>' +
    '<g transform="translate(52 38) scale(2.4)" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">' + g + '</g>' +
    '</svg>';
}

function tintTile(seed, glyph, size) {
  return '<span class="ic-wrap" style="background:' + artHsl(seed, 0, 16, 30) + ';color:' + artHsl(seed, 0, 10, -22) + '">' + icon(glyph, 18) + '</span>';
}
