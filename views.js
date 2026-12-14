'use strict';
/* ============ views — part 1 ============ */
const Views = {};

Views.tabbar = function (path) {
  const pending = S.questions.filter(q => q.status === 'pending').length;
  const items = [
    ['home', 'صفحتي', '<path d="M4 11.2 12 4l8 7.2"/><path d="M6.5 9.8V20h11V9.8"/>'],
    ['inbox', 'الوارد', '<path d="M4 6.5h16v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><path d="m4.4 7 7.6 6 7.6-6"/>'],
    ['sent', 'سألت', '<path d="M21 3 10.5 13.5"/><path d="M21 3l-6.5 18-4-8-8-4z"/>'],
    ['settings', 'أنا', '<circle cx="12" cy="8.2" r="3.6"/><path d="M4.5 20c.7-3.6 3.8-5.6 7.5-5.6s6.8 2 7.5 5.6"/>']
  ];
  $('#tabbar').innerHTML = '<div class="tabbar-inner">' + items.map(([k, label, ico]) =>
    `<a class="tab ${path === k || (k === 'home' && path === 'u') ? 'active' : ''}" href="#/${k}" ${path === k ? 'aria-current="page"' : ''}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ico}</svg>
      <span>${label}</span>${k === 'inbox' && pending ? `<i class="badge">${nf(pending)}</i>` : ''}
    </a>`).join('') + '</div>';
};

/* ---------- onboarding ---------- */
Views.onboarding = function () {
  return `
  <section class="hero" style="text-align:start">
    <span class="ad-kicker">أول خطوة</span>
    <h1>اعمل صفحتك في دقيقة</h1>
    <p class="small muted">الناس هتسألك من غير ما تقولك اسمها. هي بس بتختار تلات تلميحات عن نفسها، وإنتِ تحاولي تعرفي مين. كل حاجة بتتخزن على جهازك إنتِ بس.</p>
    <form id="profForm" autocomplete="off">
      <label class="form-label" for="pName">اسمك أو اللقب اللي الناس تعرفك بيه</label>
      <input id="pName" name="name" type="text" maxlength="40" placeholder="مثال: نون" required>
      <label class="form-label" for="pHandle">اسم اللينك (إنجليزي، من غير مسافات)</label>
      <input id="pHandle" name="handle" type="text" maxlength="20" placeholder="noon" required style="direction:ltr;text-align:left">
      <label class="form-label" for="pBio">سطر عنك (اختياري)</label>
      <input id="pBio" name="bio" type="text" maxlength="120" placeholder="بحب القهوة والقصص القديمة">
      <label class="form-label">اختار لون صفحتك</label>
      <div class="emoji-pick" id="colorPick">${AVATAR_COLORS.map((c, i) => `<button type="button" data-color="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}" style="background:linear-gradient(150deg,${c[0]},${c[1]})"></button>`).join('')}</div>
      <button class="btn btn-primary btn-block" type="submit" style="margin-top:20px">افتح صفحتي</button>
    </form>
    <p class="tiny muted" style="margin-top:12px">مفيش إيميل ولا رقم ولا حساب. لو مسحت بيانات المتصفح، البيانات تروح — بنقولها من الأول.</p>
  </section>`;
};

Views.submitProfile = function (form) {
  const name = (form.name.value || '').trim();
  let handle = (form.handle.value || '').trim();
  if (!name) { toast('اكتبي اسم'); return; }
  if (!handle) handle = 'me';
  const colorEl = form.querySelector('#colorPick [aria-pressed="true"]');
  makeProfile({ name, handle, bio: form.bio.value, color: colorEl ? +colorEl.dataset.color : 0 });
  go('#/');
  render();
  toast('صفحتك جاهزة — انسخ اللينك وابعته');
};

/* ---------- home = my page (owner view) ---------- */
Views.home = function () {
  if (!hasProfile()) return Views.onboarding();
  const p = S.profile;
  const answered = S.questions.filter(q => q.status === 'answered');
  const pending = S.questions.filter(q => q.status === 'pending');
  const link = profileLink(p.handle);
  const waMsg = `اسألني أي حاجة من غير ما تقول اسمك 👇\n${link}`;
  return `
  <section class="hero">
    <div class="avatar" style="background:linear-gradient(150deg,${av(p)},${av(p, 1)})">${esc(initial(p.name))}</div>
    <h1>${esc(p.name)}</h1>
    <span class="handle">@${esc(p.handle)}</span>
    ${p.bio ? `<p class="bio">${esc(p.bio)}</p>` : ''}
    <div class="stats">
      <div class="stat"><b>${nf(answered.length)}</b><span>سؤال اتجاوب</span></div>
      <div class="stat"><b>${nf(pending.length)}</b><span>مستني ردك</span></div>
      <div class="stat"><b>${nf(S.questions.reduce((a, q) => a + (q.likes || 0), 0))}</b><span>قلب</span></div>
    </div>
    <div class="share">
      <input id="myLink" value="${esc(link)}" readonly aria-label="لينك صفحتك">
      <button class="btn btn-primary" data-act="copyLink" type="button">انسخ</button>
      <button class="btn btn-soft" data-act="shareWa" data-val="${esc(waMsg)}" type="button" aria-label="ابعت على واتساب">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2m0 2a8 8 0 1 1-4.1 14.9l-.4-.2-2.7.7.7-2.6-.2-.4A8 8 0 0 1 12 4m-3 3.6c-.2 0-.5 0-.7.4s-.9.9-.9 2.1.9 2.5 1 2.6c.2.2 1.8 2.9 4.4 3.9 2.2.9 2.6.7 3.1.7s1.6-.6 1.8-1.3c.2-.6.2-1.2.2-1.3s-.2-.2-.4-.3l-1.6-.8c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1s-1-.4-1.9-1.2c-.7-.6-1.2-1.4-1.3-1.6s0-.3.1-.4l.4-.5.2-.4v-.4l-.8-1.8c-.2-.4-.4-.4-.6-.4z"/></svg>
      </button>
    </div>
  </section>

  <div class="sec-title"><h2>وصل حديثًا</h2>${pending.length ? `<a class="link" href="#/inbox">الوارد (${nf(pending.length)}) ←</a>` : ''}</div>
  ${pending.length ? `
  <section class="card" style="padding:14px 16px">
    <div class="ask-head"><span class="dot"></span><b>${nf(pending.length)} سؤال مستني ردك</b></div>
    <p class="small muted" style="margin-bottom:12px">افتح الوارد، اكشف تلميح واحد، وبعدين ردّ. الرد بيظهر على صفحتك.</p>
    <a class="btn btn-primary btn-block" href="#/inbox">افتح الوارد</a>
  </section>` : `
  <section class="card" style="padding:16px">
    <div class="ask-head"><span class="dot"></span><b>مفيش أسئلة جديدة</b></div>
    <p class="small muted">ابعت لينك صفحتك لحد، وهو يقدر يسألك من غير ما تقول اسمها. جرّب بنفسك من الكارت اللي تحت.</p>
  </section>`}

  <div class="sec-title"><h2>اسأليني</h2><span class="badge-soft">مجهول</span></div>
  ${Views.askBox()}

  <div class="sec-title"><h2>الردود على صفحتك</h2><span class="small muted">${nf(answered.length)} سؤال</span></div>
  ${answered.length ? answered.map(q => Views.qCard(q, true)).join('') : Views.emptyBox('لسه مفيش ردود', 'أول سؤال يوصلك ويتجاوب هيظهر هنا، والناس تشوفه.')}

  ${Views.adCard(true)}
  `;
};

/* ---------- someone's page ---------- */
Views.profilePage = function (handle) {
  const mine = hasProfile() && S.profile.handle === handle;
  if (mine) return Views.home();
  const answered = S.questions.filter(q => q.status === 'answered');
  return `
  <section class="hero">
    <div class="avatar">🌿</div>
    <h1>@${esc(handle)}</h1>
    <p class="bio">دي صفحة <b>@${esc(handle)}</b> على «بيني وبينك». اكتب سؤالك، واختار تلات تلميحات عن نفسك، وهو يحاول يعرف مين إنت.</p>
    <div class="note" style="margin-top:14px;text-align:start">
      <span class="i">🫧</span>
      <span>إنت على جهاز تاني، فالسؤال مش هيوصل لوحده. هتاخد <b>لينك السؤال</b> تبعتهوله على واتساب، وهو يفتحه ويرد، ويبعتلك <b>لينك الرد</b>.</span>
    </div>
  </section>
  <div class="sec-title"><h2>اسأل @${esc(handle)}</h2></div>
  ${Views.askBox(handle)}
  ${Views.adCard(true)}
  `;
};

/* ---------- ask box ---------- */
Views._picked = Views._picked || [];
Views._draft = Views._draft || '';
Views.hintPickHtml = function () {
  const picked = Views._picked;
  return HINT_GROUPS.map(g => `<div class="hint-group"><span class="lbl">${g.label}</span><div class="chips">${g.items.map(([k, l]) =>
    `<button type="button" class="chip" data-hint="${k}" aria-pressed="${picked.includes(k)}">${l}${picked.includes(k) ? `<span class="n">${picked.indexOf(k) + 1}</span>` : ''}</button>`).join('')}</div></div>`).join('');
};

Views.askBox = function (toHandle) {
  return `
  <form class="card ask-card" id="askForm" data-to="${esc(toHandle || '')}" autocomplete="off">
    <div class="ask-head"><span class="dot"></span><b>اكتب سؤالك</b><span class="tiny muted" style="margin-inline-start:auto">مفيش اسم</span></div>
    <textarea id="askText" rows="3" maxlength="500" placeholder="إيه أكتر حاجة نفسك تعرفها عنه؟" required>${esc(Views._draft)}</textarea>
    <div class="counter"><span>من غير بيانات شخصية — متكتبش رقم أو عنوان حد</span><span id="askCount">${nf(Views._draft.length)} / ٥٠٠</span></div>
    <div class="hints-pick">
      <h4>تلات تلميحات عن نفسك <button type="button" class="mini" data-act="hintHelp" style="float:left">إيه ده؟</button></h4>
      <p class="tiny muted" style="margin:0">اختار لحد ٣، بالترتيب اللي تحب تكشف بيه. صاحب الصفحة يشوفهم واحد واحد.</p>
      <div id="hintPick">${Views.hintPickHtml()}</div>
    </div>
    <div class="row" style="margin-top:16px">
      <button class="btn btn-primary grow" type="submit">ابعت السؤال</button>
      <button class="btn btn-ghost" type="button" data-act="go" data-val="#/safety">القواعد</button>
    </div>
    <p class="tiny muted" style="margin-top:10px">بالموافقة إنت بتوافق على إن السؤال يظهر على صفحة صاحبه لو ردّ عليه. ممنوع السبّ والتهديد.</p>
  </form>`;
};

Views.submitAsk = function (form) {
  const ta = form.querySelector('#askText');
  const text = (ta.value || '').trim();
  const picked = (Views._picked || []).slice();
  if (text.length < 3) { toast('اكتب سؤال أطول شوية'); ta.focus(); return; }
  const f = filterCheck(text);
  if (!f.ok) { toast('السؤال فيه كلام مش مناسب. عدّله وجرّب تاني.'); ta.focus(); return; }
  if (!picked.length) { toast('اختار تلميح واحد على الأقل — هي اللي بتخلي الرد حلو'); return; }
  const to = form.dataset.to || (S.profile && S.profile.handle) || '';
  const q = addQuestion(text, picked, { mine: true, to });
  Views._picked = []; Views._draft = '';
  // own page → straight to inbox; other page → produce relay link
  if (hasProfile() && to === S.profile.handle) {
    go('#/inbox');
    toast('وصل! اكشف تلميح وردّ');
    return;
  }
  const payload = enc({ t: q.text, h: picked, a: S.askerTag, to, n: (S.profile && S.profile.name) || '' });
  const link = baseUrl() + '#/q/' + payload;
  Views.relaySheet(link, 'سؤالك جاهز', 'السؤال محفوظ عندك في «سألت». ابعت اللينك ده لصاحب الصفحة على واتساب، وهو يفتحه ويرد، ويبعتلك لينك الرد.');
};

Views.relaySheet = function (link, title, body) {
  const msg = 'عندي سؤال ليك على «بيني وبينك» 👇\n' + link;
  sheet(`<h3>${esc(title)}</h3>
    <p class="small muted">${esc(body)}</p>
    <div class="share" style="margin-top:12px"><input value="${esc(link)}" readonly aria-label="اللينك"><button class="btn btn-primary" data-act="copyAskLink" data-val="${esc(link)}" type="button">انسخ</button></div>
    <div class="row" style="margin-top:12px">
      <button class="btn btn-primary grow" data-act="shareWa" data-val="${esc(msg)}" type="button">ابعته على واتساب</button>
      <button class="btn btn-ghost" data-act="closeSheet" type="button">بعدين</button>
    </div>`);
};

/* ---------- question card (public) ---------- */
Views.qCard = function (q, owner) {
  const liked = S.liked.includes(q.id);
  return `
  <article class="card q-card" data-qid="${q.id}">
    <p class="q-text">${esc(q.text)}</p>
    <div class="hint-badges">${(q.hints || []).map(h => {
      const k = typeof h === 'string' ? h : h.k, r = typeof h === 'object' ? h.r : true;
      return `<span class="hb ${r ? '' : 'locked'}">${r ? esc(HINTS[k] || k) : 'تلميح مخفي'}</span>`;
    }).join('')}</div>
    ${q.status === 'answered' ? `
    <div class="answer">
      <div class="who"><span class="mini-av" style="background:linear-gradient(150deg,${av(S.profile || {}, 0)},${av(S.profile || {}, 1)})">${esc(initial((S.profile && S.profile.name) || 'ن'))}</span><span>${esc(S.profile ? S.profile.name : 'صاحب الصفحة')} ردّ</span></div>
      <p>${esc(q.answer)}</p>
    </div>` : `<div class="q-meta"><span class="pending-tag">مستني الرد</span></div>`}
    <div class="q-actions">
      ${q.sample ? '<span class="badge-soft">مثال</span>' : ''}
      <button class="mini ${liked ? 'on' : ''}" data-act="like" data-id="${q.id}" aria-label="قلب">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="${liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/></svg>
        ${q.likes ? nf(q.likes) : ''}
      </button>
      <span class="tiny muted" style="margin-inline-start:auto">${timeAgo(q.answeredAt || q.created)}</span>
      ${owner ? `<button class="mini danger" data-act="del" data-id="${q.id}">شيله من الصفحة</button>` : ''}
      <button class="mini danger" data-act="report" data-id="${q.id}">بلّغ</button>
    </div>
  </article>`;
};

Views.emptyBox = function (title, body) {
  return `<div class="card empty"><span class="big"><svg viewBox="0 0 48 48" width="46" height="46" fill="none"><path d="M8 15a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H22l-7 6v-6h-2a5 5 0 0 1-5-5z" fill="#d8f6ea" stroke="#0f9d76" stroke-width="2"/><circle cx="18" cy="21" r="2" fill="#0b6b68"/><circle cx="24" cy="21" r="2" fill="#0b6b68"/><circle cx="30" cy="21" r="2" fill="#0b6b68"/></svg></span><b>${esc(title)}</b><p class="small muted" style="margin-top:6px">${esc(body)}</p></div>`;
};

/* ---------- inbox ---------- */
Views.inbox = function () {
  const pending = S.questions.filter(q => q.status === 'pending');
  const done = S.questions.filter(q => q.status === 'answered').slice(0, 30);
  return `
  <div class="sec-title"><h2>الوارد</h2><span class="badge-soft">${nf(pending.length)} مستني</span></div>
  ${pending.length ? pending.map(q => Views.inboxItem(q)).join('') : Views.emptyBox('مفيش أسئلة مستنية', 'كل سؤال وصلك اتجاوب. ابعتي لينك صفحتك عشان يوصلك أكتر.')}
  <div class="sec-title"><h2>اتجاوبت</h2><span class="small muted">${nf(done.length)}</span></div>
  ${done.length ? done.map(q => Views.qCard(q, true)).join('') : Views.emptyBox('لسه', 'الردود اللي هتكتبيها هتظهر هنا وفي صفحتك.')}
  ${Views.adCard(true)}
  `;
};

Views.inboxItem = function (q) {
  const hints = q.hints || [];
  const revealed = hints.filter(h => typeof h === 'object' && h.r).length;
  return `
  <article class="inbox-item new" data-qid="${q.id}">
    <p class="q-text">${esc(q.text)}</p>
    <div class="q-meta">
      <span>${timeAgo(q.created)}</span>
      <span>·</span><span>${nf(hints.length)} تلميحات</span>
      ${q.fromLink ? '<span class="badge-soft" style="margin-inline-start:auto">وصل بلينك</span>' : ''}
    </div>
    <div class="reveal-zone">
      ${hints.map((h, i) => {
        const r = typeof h === 'object' && h.r, k = typeof h === 'string' ? h : h.k;
        return `<div class="reveal-row ${r ? 'done' : ''}">
          <span class="q">تلميح ${nf(i + 1)}</span>
          ${r ? `<span class="val">${esc(HINTS[k] || k)}</span>` : `<button class="btn btn-soft btn-sm" data-act="reveal" data-id="${q.id}" data-val="${i}" type="button">اكشف</button>`}
        </div>`;
      }).join('')}
    </div>
    <div class="row" style="margin-top:12px">
      <button class="btn btn-primary grow" data-act="answer" data-id="${q.id}" type="button">ردّ عليه</button>
      <button class="btn btn-ghost btn-sm" data-act="decline" data-id="${q.id}" type="button">ارفضه</button>
      <button class="btn btn-danger btn-sm" data-act="block" data-id="${q.id}" type="button">بلّغ واحظر</button>
    </div>
    ${revealed < hints.length ? `<p class="tiny muted" style="margin-top:8px">لسه ${nf(hints.length - revealed)} تلميح مخفي — تقدر تردّ من غير ما تكشفهم كلهم.</p>` : ''}
  </article>`;
};

Views.answerSheet = function (id) {
  const q = findQ(id); if (!q) return;
  sheet(`<h3>ردّك على السؤال</h3>
    <p class="small muted" style="margin-bottom:10px">${esc(q.text)}</p>
    <form id="answerForm" data-id="${id}">
      <textarea name="answer" rows="4" maxlength="1000" placeholder="اكتب ردك… الناس هتشوفه على صفحتك" required></textarea>
      <p class="tiny muted" style="margin-top:6px">الرد بيظهر للكل. خلي بالك متكتبش حاجة خاصة عن حد.</p>
      <div class="row" style="margin-top:12px">
        <button class="btn btn-primary grow" type="submit">انشر الرد</button>
        <button class="btn btn-ghost" type="button" data-act="closeSheet">إلغاء</button>
      </div>
    </form>`);
};

Views.submitAnswer = function (form) {
  const id = form.dataset.id;
  const text = (form.answer.value || '').trim();
  if (text.length < 2) { toast('اكتب رد'); return; }
  if (!answerQuestion(id, text)) return;
  closeSheet(); go('#/inbox'); render();
  toast('اتنشر على صفحتك ✨');
};

/* ---------- sent ---------- */
Views.sent = function () {
  const list = S.sent;
  return `
  <div class="sec-title"><h2>اللي سألته</h2><span class="small muted">${nf(list.length)} سؤال</span></div>
  ${list.length ? list.map(s => `
    <article class="card q-card">
      <p class="q-text">${esc(s.text)}</p>
      <div class="hint-badges">${(s.hints || []).map(k => `<span class="hb">${esc(HINTS[k] || k)}</span>`).join('')}</div>
      ${s.status === 'answered' ? `<div class="answer"><div class="who">✨ <span>اتجاوب</span></div><p>${esc(s.answer)}</p></div>`
        : s.status === 'declined' ? `<div class="q-meta"><span class="pending-tag">اترفض</span></div>`
        : `<div class="q-meta"><span class="pending-tag">لسه مستني</span>${s.to ? `<span>عند @${esc(s.to)}</span>` : ''}</div>`}
      <div class="q-meta" style="margin-top:8px"><span>${timeAgo(s.created)}</span></div>
    </article>`).join('')
    : Views.emptyBox('لسه مسألتش حد', 'افتحي صفحة حد، اكتبي سؤالك، وابعتيله اللينك. اللي تسأليه هيظهر هنا مع الرد.')}
  `;
};
