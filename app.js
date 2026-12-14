'use strict';

/* ============ «بيني وبينك» — core ============ */
const LS = 'bini.v1';
const APP_NAME = 'بيني وبينك';
const AD_PHONE = '01008615980';
const AD_WA = '201008615980';

const HINT_GROUPS = [
  { key: 'who', label: 'أنا…', items: [['boy', 'ولد'], ['girl', 'بنت']] },
  { key: 'rel', label: 'علاقتنا', items: [
    ['work', 'من الشغل'], ['school', 'من المدرسة أو الجامعة'], ['neighbor', 'جار أو جارة'],
    ['family', 'من العيلة'], ['online', 'صاحب من النت'], ['stranger', 'مش عارفاني خالص']] },
  { key: 'about', label: 'معلومة عني', items: [
    ['city', 'من نفس المدينة'], ['met', 'شفتك قبل كده'], ['before', 'بعتلك قبل كده'],
    ['like', 'بنحب نفس الحاجة'], ['age', 'قريب من سنّك']] }
];
const HINTS = {};
HINT_GROUPS.forEach(g => g.items.forEach(([k, l]) => HINTS[k] = l));

const AVATAR_COLORS = [
  ['#a8f0d8', '#0f9d76'], ['#bfe6ff', '#0b6b68'], ['#ffd9e8', '#b34a86'],
  ['#ffe8bf', '#c98a1e'], ['#d9dcff', '#4b56b8'], ['#cdf5e6', '#0a5451']
];

const SAMPLE_QUESTIONS = [
  { text: 'إيه أكتر حاجة بتخليكي تصحّي الصبح مبسوطة؟', hints: ['girl', 'school', 'met'],
    answer: 'القهوة، وشمس الشباك. أي حاجة تانية بتتأجل لحد ما دول يحصلوا ☕' },
  { text: 'لو رجع بيكي الزمن سنة، هتغيري إيه؟', hints: ['girl', 'online'],
    answer: 'مكنتش هسيب حاجة كنت خايفة أقولها. الكلام بياخد وقت أقل من الندم.' },
  { text: 'إيه الحاجة اللي الناس بتفهمك غلط فيها؟', hints: ['work', 'city'],
    answer: 'إني هادية يبقى مش مهتمة. أنا بس بسمع أكتر ما بتكلم.' }
];

/* ---------- state ---------- */
let S = null;

function defaultState() {
  return { v: 1, profile: null, questions: [], sent: [], blocked: [], askerTag: null, liked: [], created: Date.now() };
}
function load() {
  try {
    const raw = localStorage.getItem(LS);
    S = raw ? JSON.parse(raw) : defaultState();
  } catch (e) { S = defaultState(); }
  if (!S || typeof S !== 'object') S = defaultState();
  S.questions = S.questions || []; S.sent = S.sent || []; S.blocked = S.blocked || []; S.liked = S.liked || [];
  if (!S.askerTag) S.askerTag = 'ن-' + Math.random().toString(36).slice(2, 6);
  save();
}
function save() {
  try { localStorage.setItem(LS, JSON.stringify(S)); }
  catch (e) { toast('المساحة على الجهاز مليانة — امسح شوية أسئلة'); }
}
function hasProfile() { return !!(S && S.profile && S.profile.handle); }

/* ---------- utils ---------- */
const $ = s => document.querySelector(s);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = n => new Intl.NumberFormat('ar-EG').format(n);
const av = (p, i) => { const c = AVATAR_COLORS[(p && typeof p.color === 'number' ? p.color : 0) % AVATAR_COLORS.length]; return i ? c[1] : c[0]; };
const initial = s => (String(s || '').trim()[0] || 'ن').toUpperCase();

function timeAgo(ts) {
  const d = Math.floor((Date.now() - ts) / 1000);
  if (d < 60) return 'الآن';
  if (d < 3600) return 'من ' + nf(Math.floor(d / 60)) + ' دقيقة';
  if (d < 86400) return 'من ' + nf(Math.floor(d / 3600)) + ' ساعة';
  if (d < 604800) return 'من ' + nf(Math.floor(d / 86400)) + ' يوم';
  return new Date(ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
}

function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.innerHTML = '<span></span>';
  t.querySelector('span').textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2600);
}

function sheet(html) {
  const root = $('#sheet');
  root.innerHTML = '<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>' + html + '</div>';
  root.hidden = false;
  root.onclick = e => { if (e.target === root) closeSheet(); };
  const f = root.querySelector('textarea,input,button');
  if (f && window.innerWidth > 700) f.focus({ preventScroll: true });
}
function closeSheet() { const r = $('#sheet'); r.hidden = true; r.innerHTML = ''; }

/* ---------- word filter ---------- */
function norm(s) {
  return String(s || '')
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[إأآا]/g, 'ا').replace(/[ىي]/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}
const BAD = [
  'شرموط', 'شرموطه', 'قحبه', 'قحبة', 'عرص', 'عاهر', 'عاهره', 'زانيه', 'زانية', 'منيك', 'متناك', 'نيك', 'كس', 'طيز', 'زب', 'لبوه',
  'خول', 'خنيث', 'حشر', 'حقير', 'حيوان', 'غبي', 'غبيه', 'اهبل', 'مجنون', 'معتوه', 'كلب', 'كلبه', 'جحش', 'حمار', 'تافه', 'فاشل',
  'اقتل', 'اقتلك', 'هقتلك', 'اموتك', 'موت', 'تهديد', 'بتفلق', 'هفضحك', 'افضحك', 'صورك', 'عنوانك', 'رقمك',
  'fuck', 'shit', 'bitch', 'slut', 'whore', 'cunt', 'dick', 'pussy', 'kill you', 'nigger', 'rape'
];
function filterCheck(text) {
  const n = ' ' + norm(text) + ' ';
  for (const w of BAD) {
    if (n.includes(' ' + norm(w) + ' ') || n.includes(norm(w))) {
      if (norm(w).length <= 3) { if (n.includes(' ' + norm(w) + ' ')) return { ok: false, word: w }; }
      else return { ok: false, word: w };
    }
  }
  return { ok: true };
}

/* ---------- link relay (no server) ---------- */
function enc(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function dec(str) {
  const b = String(str).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b + '==='.slice((b.length + 3) % 4));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return JSON.parse(new TextDecoder().decode(bytes));
}
function baseUrl() { return location.origin + location.pathname.replace(/index\.html$/, ''); }
function profileLink(handle) { return baseUrl() + '#/u/' + encodeURIComponent(handle); }

/* ---------- actions ---------- */
function makeProfile({ name, handle, bio, color }) {
  S.profile = {
    name: name.trim().slice(0, 40),
    handle: handle.replace(/[^a-zA-Z0-9_\.]/g, '').toLowerCase().slice(0, 20) || 'me',
    bio: (bio || '').trim().slice(0, 120),
    color: typeof color === 'number' ? color : 0,
    created: Date.now()
  };
  seedSamples();
  save();
}
function seedSamples() {
  if (S.questions.length) return;
  const base = Date.now();
  SAMPLE_QUESTIONS.forEach((q, i) => {
    S.questions.push({
      id: uid(), text: q.text, hints: q.hints.map(k => ({ k, r: true })), status: 'answered',
      answer: q.answer, created: base - (i + 1) * 36e5 * 7, answeredAt: base - (i + 1) * 36e5 * 6,
      askerTag: 'ن-مثال', sample: true, likes: [3, 7, 2][i] || 0
    });
  });
  save();
}
function addQuestion(text, hints, opts) {
  opts = opts || {};
  const q = {
    id: uid(), text: text.trim().slice(0, 500), hints: hints.map(k => ({ k, r: false })),
    status: 'pending', answer: '', created: Date.now(), askerTag: opts.askerTag || S.askerTag,
    fromLink: !!opts.fromLink, askerName: opts.askerName || '', likes: 0
  };
  S.questions.unshift(q);
  if (opts.mine) {
    S.sent.unshift({ id: q.id, text: q.text, hints: hints.slice(), created: q.created, status: 'pending', answer: '', to: opts.to || (S.profile && S.profile.handle) || '' });
  }
  save();
  return q;
}
function findQ(id) { return S.questions.find(q => q.id === id) || S.sent.find(q => q.id === id); }

function revealHint(id, idx) {
  const q = findQ(id);
  if (!q) return;
  const arr = Array.isArray(q.hints) && typeof q.hints[0] === 'string' ? null : q.hints;
  if (arr && arr[idx]) { arr[idx].r = true; save(); }
}
function nextHidden(q) {
  const h = (q.hints || []).filter(x => typeof x === 'object' && !x.r);
  return h.length ? q.hints.indexOf(h[0]) : -1;
}
function answerQuestion(id, text) {
  const q = findQ(id); if (!q) return false;
  const f = filterCheck(text);
  if (!f.ok) { toast('الرد فيه كلام مش مناسب. عدّله وجرّب تاني.'); return false; }
  q.status = 'answered'; q.answer = text.trim().slice(0, 1000); q.answeredAt = Date.now();
  (q.hints || []).forEach(h => { if (typeof h === 'object') h.r = true; });
  const s = S.sent.find(x => x.id === id);
  if (s) { s.status = 'answered'; s.answer = q.answer; s.answeredAt = q.answeredAt; }
  save(); return true;
}
function declineQuestion(id) { const q = findQ(id); if (!q) return; q.status = 'declined'; save(); const s = S.sent.find(x => x.id === id); if (s) s.status = 'declined'; save(); }
function deleteQuestion(id) { S.questions = S.questions.filter(q => q.id !== id); save(); }
function blockAsker(id) {
  const q = findQ(id); if (!q) return;
  if (q.askerTag && !S.blocked.includes(q.askerTag)) S.blocked.push(q.askerTag);
  q.status = 'blocked'; q.reported = true; save();
}
function toggleLike(id) {
  const q = S.questions.find(x => x.id === id); if (!q) return;
  const i = S.liked.indexOf(id);
  if (i >= 0) { S.liked.splice(i, 1); q.likes = Math.max(0, (q.likes || 0) - 1); }
  else { S.liked.push(id); q.likes = (q.likes || 0) + 1; }
  save();
}

/* ---------- share ---------- */
async function copyText(txt, okMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(txt);
    else {
      const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    toast(okMsg || 'اتنسخ');
    return true;
  } catch (e) { toast('مقدرتش أنسخ — حدد اللينك وانسخه بإيدك'); return false; }
}
function waShare(text) {
  const u = 'https://wa.me/?text=' + encodeURIComponent(text);
  window.open(u, '_blank', 'noopener');
}

/* ---------- router ---------- */
function currentRoute() {
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.split('/');
  return { path: parts[0] || 'home', arg: parts.slice(1).join('/') };
}
function go(hash) { location.hash = hash; }

function render() {
  const { path, arg } = currentRoute();
  const view = $('#view');
  const key = path + '/' + arg;
  if (Views._routeKey !== key) { Views._routeKey = key; Views._draft = ''; Views._picked = []; }
  const sh0 = $('#sheet'); if (sh0 && !sh0.hidden) closeSheet();
  let html = '';
  if (!hasProfile() && !['q', 'a', 'about', 'safety', 'ad'].includes(path)) html = Views.onboarding();
  else {
    switch (path) {
      case 'home': html = Views.home(); break;
      case 'u': html = Views.profilePage(decodeURIComponent(arg)); break;
      case 'inbox': html = Views.inbox(); break;
      case 'sent': html = Views.sent(); break;
      case 'settings': html = Views.settings(); break;
      case 'about': html = Views.about(); break;
      case 'safety': html = Views.safety(); break;
      case 'ad': html = Views.ad(); break;
      case 'q': html = Views.incoming(arg); break;
      case 'a': html = Views.reply(arg); break;
      default: html = Views.home();
    }
  }
  view.innerHTML = html;
  Views.tabbar(path);
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, id = el.dataset.id, val = el.dataset.val;
  const handlers = {
    go: () => go(val),
    closeSheet,
    copyLink: () => copyText(profileLink(S.profile.handle), 'لينك صفحتك اتنسخ'),
    copyAskLink: () => copyText(val, 'لينك السؤال اتنسخ — ابعتهوله'),
    copyAnswerLink: () => copyText(val, 'لينك الرد اتنسخ — ابعتهوله'),
    shareWa: () => waShare(val),
    reveal: () => { revealHint(id, +val); render(); },
    like: () => { toggleLike(id); render(); },
    decline: () => { declineQuestion(id); render(); toast('اترفض. مش هيظهر على صفحتك.'); },
    del: () => { deleteQuestion(id); render(); toast('اتشال'); },
    block: () => { blockAsker(id); render(); toast('اتبلّغ واتحظر. مش هيقدر يبعت تاني من نفس الجهاز.'); },
    report: () => { blockAsker(id); render(); toast('شكرًا. السؤال اتشال والمرسل اتحظر.'); },
    answer: () => { Views.answerSheet(id); },
    hintHelp: () => sheet('<h3>التلات تلميحات</h3><p class="small muted">اللي بيسأل بيختار تلات حاجات عن نفسه — زي «بنت»، «من الشغل»، «من نفس المدينة». إنتِ بتكشفي تلميح واحد في المرة، وبعدين تردّي. الاسم عمره ما بيوصلك.</p><button class="btn btn-primary btn-block" data-act="closeSheet">تمام</button>'),
    install: () => Views.install(),
    reset: () => sheet('<h3>تمسحي كل حاجة؟</h3><p class="small muted">كل الأسئلة والردود وصفحتك هتتشال من الجهاز. مفيش نسخة تانية عندنا.</p><div class="row"><button class="btn btn-danger grow" data-act="resetYes">امسح كل حاجة</button><button class="btn btn-ghost grow" data-act="closeSheet">لا</button></div>'),
    resetYes: () => { localStorage.removeItem(LS); load(); closeSheet(); go('#/'); render(); toast('اتمسح. نبدأ من جديد'); },
    seed: () => { seedSamples(); render(); toast('الأمثلة رجعت'); },
    saveProfile: () => { const f = $('#profForm'); if (f) Views.submitProfile(f); },
    editProfile: () => Views.editSheet(),
    exportData: () => Views.exportSheet(),
    importData: () => Views.importSheet()
  };
  if (handlers[act]) { e.preventDefault(); handlers[act](); }
});

document.addEventListener('submit', e => {
  const f = e.target;
  if (f.id === 'askForm') { e.preventDefault(); Views.submitAsk(f); }
  if (f.id === 'answerForm' && currentRoute().path !== 'q') { e.preventDefault(); Views.submitAnswer(f); }
  if (f.id === 'profForm') { e.preventDefault(); Views.submitProfile(f); }
});

window.addEventListener('hashchange', render);

/* ---------- boot ---------- */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferredPrompt = e;
  const b = $('#installBtn'); if (b) b.hidden = false;
});
window.addEventListener('appinstalled', () => { const b = $('#installBtn'); if (b) b.hidden = true; toast('اتثبت على الشاشة 🎉'); });

function boot() {
  load();
  render();
  const b = $('#installBtn');
  if (b && window.matchMedia('(display-mode: standalone)').matches) b.hidden = true;
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
document.addEventListener('DOMContentLoaded', boot);
