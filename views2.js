'use strict';
/* ============ views — part 2 ============ */

/* ---------- ad ---------- */
Views.adCard = function () {
  return `
  <section class="ad-card" id="ad">
    <span class="ad-kicker">مساحتك الإعلانية</span>
    <h3>مكان إعلانك في «بيني وبينك»</h3>
    <p class="small" style="color:var(--ink-2);margin-bottom:0">المساحة دي بتظهر تحت كل صفحة، لكل اللي بيفتحوا اللينك. مش إعلان عشوائي — ده مكان لمشروعك إنتِ.</p>
    <div class="ad-num" dir="ltr">${AD_PHONE}</div>
    <ul class="ad-list">
      <li>بانر تحت الردود على كل صفحة، وفي صفحة «مساحتك الإعلانية».</li>
      <li>بيظهر لكل زائر بيفتح لينك صفحة — من غير تتبع ولا بيانات.</li>
      <li>مش بنبيع بيانات حد، ومفيش إعلانات طرف تالت.</li>
    </ul>
    <div class="row">
      <a class="btn btn-gold grow" href="https://wa.me/${AD_WA}?text=${encodeURIComponent('عايز أحجز مساحة إعلانية في «بيني وبينك»')}" target="_blank" rel="noopener">كلّميني على واتساب</a>
      <a class="btn btn-ghost" href="#/ad">التفاصيل</a>
    </div>
  </section>`;
};

Views.ad = function () {
  return `
  <div class="sec-title"><h2>مساحتك الإعلانية</h2><a class="link" href="#/">رجوع ←</a></div>
  <section class="card">
    <span class="ad-kicker">الإعلان</span>
    <h1 style="font-size:22px">إعلانك يبقى جزء من التطبيق</h1>
    <p class="small muted">«بيني وبينك» تطبيق أسئلة مجهولة بيستخدمه ناس كتير على الموبايل. المساحة الإعلانية معمولة لأصحاب المشاريع الصغيرة اللي عايزين مكان ثابت يظهر لكل زائر — من غير ما يدفعوا لشركة إعلانات.</p>
    <div class="divider"></div>
    <div class="kv">
      <div><div class="k">فين بيظهر الإعلان</div><div class="v">كارت تحت الردود في كل صفحة، وكارت في صفحة المساحة الإعلانية.</div></div>
      <div><div class="k">مين بيشوفه</div><div class="v">أي حد بيفتح لينك صفحة أو بيسأل. مفيش استهداف ولا تتبع.</div></div>
      <div><div class="k">مدة الحجز</div><div class="v">شهر، ويتجدد لو حبيت.</div></div>
      <div><div class="k">بياناتك</div><div class="v">اسم المشروع، سطرين عنه، لينك أو رقم. مش بنطلب أي حاجة تانية.</div></div>
    </div>
    <div class="divider"></div>
    <div class="k">للحجز والكلام في السعر</div>
    <div class="ad-num" dir="ltr">${AD_PHONE}</div>
    <div class="row">
      <a class="btn btn-gold grow" href="https://wa.me/${AD_WA}?text=${encodeURIComponent('عايز أحجز مساحة إعلانية في «بيني وبينك»')}" target="_blank" rel="noopener">واتساب</a>
      <a class="btn btn-ghost" href="tel:${AD_PHONE}">اتصال</a>
      <button class="btn btn-soft" data-act="copyAskLink" data-val="${AD_PHONE}" type="button">انسخ الرقم</button>
    </div>
    <p class="tiny muted" style="margin-top:12px">الرقم ده هو رقم التواصل الوحيد للإعلانات في «بيني وبينك».</p>
  </section>
`;
};

/* ---------- safety ---------- */
Views.safety = function () {
  return `
  <div class="sec-title"><h2>الأمان والقواعد</h2><a class="link" href="#/">رجوع ←</a></div>
  <section class="card">
    <h3>مفيش بيانات شخصية</h3>
    <p class="small muted">مفيش تسجيل، مفيش إيميل، مفيش رقم، مفيش إعلانات طرف تالت، ومفيش تتبع. كل اللي بيكتبه حد بيتخزن على جهازه هو بس.</p>
  </section>
  <section class="card">
    <h3>فلتر كلام</h3>
    <p class="small muted">قبل ما السؤال أو الرد يتبعت، بيمر على فلتر بيمنع السبّ والشتيمة والتهديد وطلب بيانات حد. لو الفلتر رفض، بيقولك تعدّل الصياغة — مش بيبعت حاجة.</p>
    <p class="tiny muted">الفلتر مش سحر: بيمسك الكلام الواضح، ومش بيمسك كل تلميح. عشان كده فيه زرار رفض وزرار بلّغ جنب كل سؤال.</p>
  </section>
  <section class="card">
    <h3>إنتِ اللي بتقرري</h3>
    <ul class="plain">
      <li><b>ارفضه</b> — السؤال بيتشال من غير ما يظهر على صفحتك.</li>
      <li><b>بلّغ واحظر</b> — السؤال بيتشال، والمرسل بيتحظر من إنه يبعت تاني.</li>
      <li><b>شيله من الصفحة</b> — أي رد منشور تقدر تشيله في أي وقت.</li>
      <li>مفيش اسم ولا صورة بتوصل لصاحب الصفحة — تلات تلميحات بس، واللي بيسأل هو اللي بيختارها.</li>
    </ul>
  </section>
  <section class="card">
    <h3>قواعد بسيطة</h3>
    <ul class="plain">
      <li>ممنوع السبّ، التهديد، أو الكلام الجنسي.</li>
      <li>ممنوع تنشر رقم حد أو عنوانه أو صوره.</li>
      <li>ممنوع انتحال شخصية حد.</li>
      <li>لو حد أقل من ١٨ سنة، الأهل لازم يعرفوا.</li>
    </ul>
    <p class="tiny muted">لو وصلك تهديد حقيقي، بلّغ من جوه التطبيق وكلّم حد تثق فيه. التطبيق مش بديل عن الشرطة أو المساعدة القانونية.</p>
  </section>`;
};

/* ---------- about (honest) ---------- */
Views.about = function () {
  return `
  <div class="sec-title"><h2>إزاي «بيني وبينك» بيشتغل</h2><a class="link" href="#/">رجوع ←</a></div>
  <section class="card">
    <h3>بصراحة كاملة</h3>
    <p class="small muted">النسخة دي بتشتغل <b>على الجهاز</b>. يعني صفحتك وأسئلتك وردودك كلها متخزنة في متصفحك إنتِ بس. مفيش سيرفر بيستقبل حاجة، ومفيش حد بيشوف بياناتك.</p>
    <p class="small muted">عشان كده في طريقة حقيقية للتبادل: <b>لينك السؤال</b>. اللي بيسأل بياخد لينك فيه سؤاله وتلميحاته، يبعتهولك على واتساب، وإنتِ تفتحيه فيدخل الوارد عندك، تردّي، وتاخدي <b>لينك الرد</b> تبعتهوله. ده مش سيرفر — ده إنتِ واﻟﻠﻲ بيسأل بتبعتوا اللينك لبعض.</p>
  </section>
  <section class="card">
    <h3>اللي ناقص عشان يبقى تطبيق حقيقي لكل الناس</h3>
    <p class="small muted">لو عايزين أي حد يسأل أي حد من غير ما يبعت لينك، لازم سيرفر. السيرفر بيعمل أربع حاجات مفيش طريقة تعملها صفحة ثابتة:</p>
    <ul class="plain">
      <li>حسابات — صفحة لكل شخص ولينك ثابت ليه.</li>
      <li>تخزين — الأسئلة والردود في قاعدة بيانات مش على جهاز.</li>
      <li>توصيل — السؤال يوصل لصاحبه فورًا من غير لينك.</li>
      <li>إشراف — فلتر أقوى، بلاغات، وحظر حقيقي.</li>
    </ul>
    <p class="tiny muted">الميزانية التقريبية: استضافة مجانية (Supabase أو Firebase) بتكفي البداية، دومين .com بحوالي ١٠–١٦ دولار في السنة، والوقت اللي يتكتب فيه السيرفر. مش شرط فلوس كبيرة — بس شرط حساب وشغل مش صفحة ثابتة.</p>
  </section>
  <section class="card">
    <h3>اللينك والدومين</h3>
    <p class="small muted">النسخة دي بتشتغل على لينك مجاني: <code>doctornoun.github.io/bini-wa-baynak</code>. الدومين المدفوع بيخلي اللينك <code>biniwabaynak.com</code> مثلًا — أسهل في الحفظ وأشيك في الإعلان، ومش بيغيّر أي حاجة في الشغل نفسه.</p>
  </section>`;
};

/* ---------- settings ---------- */
Views.settings = function () {
  const p = S.profile || {};
  return `
  <div class="sec-title"><h2>أنا</h2></div>
  <section class="card" style="text-align:center">
    <div class="avatar" style="width:70px;height:70px;font-size:28px;margin-bottom:10px;background:linear-gradient(150deg,${av(p)},${av(p, 1)})">${esc(initial(p.name || 'ن'))}</div>
    <h3 style="margin-bottom:2px">${esc(p.name || '')}</h3>
    <span class="handle">@${esc(p.handle || '')}</span>
    <div class="row" style="margin-top:14px;justify-content:center">
      <button class="btn btn-soft btn-sm" data-act="editProfile" type="button">تعديل بياناتي</button>
      <button class="btn btn-ghost btn-sm" data-act="copyLink" type="button">انسخ اللينك</button>
    </div>
  </section>
  <section class="card">
    <h3>على الموبايل</h3>
    <p class="small muted">ثبّت التطبيق على الشاشة، وهيفتح زي أي تطبيق من غير متصفح.</p>
    <button class="btn btn-primary btn-block" data-act="install" type="button" style="margin-top:10px">إزاي أثبّته؟</button>
  </section>
  <section class="card">
    <h3>بياناتك</h3>
    <p class="small muted">كل حاجة على الجهاز. خد نسخة لو هتغيّر الموبايل.</p>
    <div class="row" style="margin-top:10px">
      <button class="btn btn-soft btn-sm" data-act="exportData" type="button">نسخة احتياطية</button>
      <button class="btn btn-ghost btn-sm" data-act="importData" type="button">استرجاع نسخة</button>
      <button class="btn btn-ghost btn-sm" data-act="seed" type="button">رجّع الأمثلة</button>
    </div>
  </section>
  <section class="card">
    <h3>روابط</h3>
    <div class="kv">
      <div><a href="#/about">إزاي بيشتغل · اللي ناقص · الدومين</a></div>
      <div><a href="#/safety">الأمان والقواعد</a></div>
      <div><a href="#/ad">مساحتك الإعلانية</a></div>
    </div>
  </section>
  <section class="card">
    <h3 style="color:#8c2f2f">منطقة الخطر</h3>
    <p class="small muted">مسح كل حاجة على الجهاز — صفحتك وأسئلتك وردودك.</p>
    <button class="btn btn-danger btn-block" data-act="reset" type="button" style="margin-top:10px">امسح كل حاجة</button>
  </section>
  <p class="tiny muted" style="text-align:center;margin-top:14px">«بيني وبينك» — فكرة نون · نسخة ١٫٠</p>`;
};

Views.editSheet = function () {
  const p = S.profile || {};
  sheet(`<h3>بياناتي</h3>
    <form id="profForm">
      <label class="form-label" for="pName">الاسم</label>
      <input id="pName" name="name" type="text" maxlength="40" value="${esc(p.name || '')}" required>
      <label class="form-label" for="pHandle">اسم اللينك</label>
      <input id="pHandle" name="handle" type="text" maxlength="20" value="${esc(p.handle || '')}" required style="direction:ltr;text-align:left">
      <label class="form-label" for="pBio">سطر عنك</label>
      <input id="pBio" name="bio" type="text" maxlength="120" value="${esc(p.bio || '')}">
      <label class="form-label">لون صفحتك</label>
      <div class="emoji-pick" id="colorPick">${AVATAR_COLORS.map((c, i) => `<button type="button" data-color="${i}" aria-pressed="${(p.color || 0) === i ? 'true' : 'false'}" style="background:linear-gradient(150deg,${c[0]},${c[1]})"></button>`).join('')}</div>
      <div class="row" style="margin-top:16px">
        <button class="btn btn-primary grow" type="submit">احفظ</button>
        <button class="btn btn-ghost" type="button" data-act="closeSheet">إلغاء</button>
      </div>
    </form>`);
};

Views.exportSheet = function () {
  const data = JSON.stringify(S, null, 1);
  sheet(`<h3>نسخة احتياطية</h3><p class="small muted">انسخ النص ده واحفظه في مكان آمن. فيه صفحتك وأسئلتك وردودك.</p>
    <textarea rows="6" readonly>${esc(data)}</textarea>
    <div class="row" style="margin-top:12px"><button class="btn btn-primary grow" data-act="copyAskLink" data-val="${esc(data)}" type="button">انسخ النسخة</button><button class="btn btn-ghost" data-act="closeSheet" type="button">تمام</button></div>`);
};

Views.importSheet = function () {
  sheet(`<h3>استرجاع نسخة</h3><p class="small muted">الصق النص اللي نسخته قبل كده.</p>
    <textarea rows="6" id="impText" placeholder='{"v":1,…}'></textarea>
    <div class="row" style="margin-top:12px"><button class="btn btn-primary grow" id="impGo" type="button">استرجع</button><button class="btn btn-ghost" data-act="closeSheet" type="button">إلغاء</button></div>`);
  const btn = $('#impGo');
  btn.onclick = () => {
    try {
      const obj = JSON.parse($('#impText').value);
      if (!obj || !obj.profile) throw 0;
      S = obj; S.questions = S.questions || []; S.sent = S.sent || []; S.blocked = S.blocked || []; S.liked = S.liked || [];
      save(); closeSheet(); render(); toast('رجعت النسخة');
    } catch (e) { toast('النص مش نسخة صحيحة'); }
  };
};

Views.install = function () {
  sheet(`<h3>تثبيت على الموبايل</h3>
    <p class="small muted"><b>أندرويد (كروم):</b> من القائمة (⋮) اختار «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».</p>
    <p class="small muted"><b>آيفون (سفاري):</b> زرار المشاركة ← «إضافة إلى الشاشة الرئيسية».</p>
    <p class="tiny muted">لو ظهر زرار «ثبّت التطبيق» فوق، اضغطيه وهو هيعمل كل حاجة لوحده.</p>
    <button class="btn btn-primary btn-block" data-act="closeSheet" style="margin-top:12px">تمام</button>`);
};

/* ---------- relay: incoming question ---------- */
Views.incoming = function (payload) {
  let p;
  try { p = dec(payload); } catch (e) {
    return `<div class="card empty"><span class="big">🔗</span><b>اللينك مش مظبوط</b><p class="small muted">اللينك ناقص أو اتعدّل. خلّي اللي بعته يبعتلك هو تاني.</p><a class="btn btn-ghost" href="#/" style="margin-top:12px">الرئيسية</a></div>`;
  }
  if (!p || !p.t) return Views.emptyBox('اللينك فاضي', 'مفيش سؤال في اللينك ده.');
  let q = S.questions.find(x => x.text === p.t && x.fromLink);
  if (!q) {
    if (S.blocked.includes(p.a)) {
      return `<div class="card empty"><span class="big">🚫</span><b>المرسل محظور</b><p class="small muted">إنت حظرت اللي بعت السؤال ده قبل كده.</p></div>`;
    }
    q = addQuestion(p.t, p.h || [], { fromLink: true, askerTag: p.a, askerName: p.n, mine: false });
    q.status = 'pending';
    save();
  }
  const hints = q.hints || [];
  const allRevealed = hints.every(h => typeof h === 'object' && h.r);
  return `
  <div class="sec-title"><h2>سؤال وصل بلينك</h2><span class="badge-soft">جديد</span></div>
  <section class="card">
    <p class="q-text">${esc(q.text)}</p>
    <p class="tiny muted" style="margin-top:6px">${p.n ? 'من ' + esc(p.n) : 'من حد مش عارف اسمه'} · ${timeAgo(q.created)}</p>
    <div class="reveal-zone">
      ${hints.map((h, i) => {
        const r = typeof h === 'object' && h.r, k = typeof h === 'string' ? h : h.k;
        return `<div class="reveal-row ${r ? 'done' : ''}"><span class="q">تلميح ${nf(i + 1)}</span>
          ${r ? `<span class="val">${esc(HINTS[k] || k)}</span>` : `<button class="btn btn-soft btn-sm" data-act="reveal" data-id="${q.id}" data-val="${i}" type="button">اكشف</button>`}</div>`;
      }).join('')}
    </div>
    <form id="answerForm" data-id="${q.id}" style="margin-top:14px">
      <textarea name="answer" rows="4" maxlength="1000" placeholder="اكتب ردك…" required></textarea>
      <div class="row" style="margin-top:12px">
        <button class="btn btn-primary grow" type="submit">ردّ وابعتله الرد</button>
        <button class="btn btn-ghost" type="button" data-act="decline" data-id="${q.id}">ارفضه</button>
      </div>
    </form>
    <p class="tiny muted" style="margin-top:10px">${allRevealed ? 'كشفت التلميحات كلها — تقدر تردّ.' : 'تقدر تردّ من غير ما تكشف الباقي.'}</p>
  </section>`;
};

/* ---------- relay: answer coming back ---------- */
Views.reply = function (payload) {
  let p;
  try { p = dec(payload); } catch (e) {
    return Views.emptyBox('اللينك مش مظبوط', 'اللينك ناقص أو اتعدّل — اطلب من صاحب الصفحة يبعته تاني.');
  }
  // record it in my sent list if I asked it
  const known = S.sent.find(x => x.text === p.q);
  if (known) { known.status = 'answered'; known.answer = p.a; known.answeredAt = Date.now(); save(); }
  else { S.sent.unshift({ id: uid(), text: p.q || '', hints: p.h || [], created: Date.now(), status: 'answered', answer: p.a, answeredAt: Date.now(), to: p.f || '' }); save(); }
  return `
  <div class="sec-title"><h2>وصلك رد</h2><span class="badge-soft">اتجاوب</span></div>
  <section class="card">
    <p class="tiny muted">سؤالك</p>
    <p class="q-text">${esc(p.q || '')}</p>
    <div class="answer" style="margin-top:14px">
      <div class="who"><span class="spark"></span><span>${esc(p.f || 'صاحب الصفحة')} ردّ</span></div>
      <p>${esc(p.a || '')}</p>
    </div>
    <div class="row" style="margin-top:14px">
      <a class="btn btn-primary grow" href="#/sent">شوف كل اللي سألته</a>
      <a class="btn btn-ghost" href="#/">الرئيسية</a>
    </div>
  </section>`;
};

/* ---------- delegated UI bits ---------- */
document.addEventListener('click', e => {
  const chip = e.target.closest('.chip[data-hint]');
  if (chip) {
    const k = chip.dataset.hint;
    Views._picked = Views._picked || [];
    const i = Views._picked.indexOf(k);
    if (i >= 0) Views._picked.splice(i, 1);
    else if (Views._picked.length < 3) Views._picked.push(k);
    else { toast('تلات تلميحات كفاية'); return; }
    const box = document.getElementById('hintPick');
    if (box) box.innerHTML = Views.hintPickHtml();
    return;
  }
  const em = e.target.closest('#colorPick [data-color]');
  if (em) {
    em.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false'));
    em.setAttribute('aria-pressed', 'true');
    return;
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'askText') {
    Views._draft = e.target.value;
    const c = document.getElementById('askCount');
    if (c) c.textContent = nf(e.target.value.length) + ' / ٥٠٠';
  }
});

/* answer form on the relay page needs to build the reply link */
document.addEventListener('submit', e => {
  if (e.target.id !== 'answerForm') return;
  if (currentRoute().path !== 'q') return;
  e.preventDefault();
  const f = e.target, id = f.dataset.id, text = (f.answer.value || '').trim();
  if (text.length < 2) { toast('اكتب رد'); return; }
  if (!answerQuestion(id, text)) return;
  const q = findQ(id);
  const payload = enc({ q: q.text, a: q.answer, h: (q.hints || []).map(h => h.k), f: (S.profile && S.profile.name) || '' });
  const link = baseUrl() + '#/a/' + payload;
  const msg = 'ردّيت على سؤالك في «بيني وبينك» 👇\n' + link;
  render();
  sheet(`<h3>ردّك جاهز</h3><p class="small muted">الرد اتنشر على صفحتك. ابعت اللينك ده لصاحب السؤال عشان يشوفه.</p>
    <div class="share" style="margin-top:12px"><input value="${esc(link)}" readonly aria-label="لينك الرد"><button class="btn btn-primary" data-act="copyAnswerLink" data-val="${esc(link)}" type="button">انسخ</button></div>
    <div class="row" style="margin-top:12px">
      <button class="btn btn-primary grow" data-act="shareWa" data-val="${esc(msg)}" type="button">ابعته على واتساب</button>
      <a class="btn btn-ghost" href="#/inbox">الوارد</a>
    </div>`);
});
