(function () {
  'use strict';
  var H = {
    board: {
      n: { ar: 'السبورة', en: 'Whiteboard' },
      ar: ['اختر «قلم» واكتب بإصبعك أو بالماوس، وغيّر اللون من الدوائر الملونة.', '«بطاقة نص» و«صورة» تضيفان كلمة أو صورة على السبورة. «غطِّ الكل» تخفيها، و«اكشف التالي» تُظهرها واحدة بعد الأخرى.', '«عرض نظيف» يخفي الأزرار أثناء الشرح في زوم، و«حفظ صورة» تحفظ السبورة كصورة.'],
      en: ['Choose "Pen" and write with your finger or mouse. Change the color from the colored dots.', '"Text card" and "Image" add a word or a picture to the board. "Cover all" hides them, and "Reveal next" shows them one by one.', '"Clean view" hides the buttons while you teach in Zoom, and "Save image" saves the board as a picture.']
    },
    quiz: {
      n: { ar: 'مسابقة الفرق', en: 'Team Quiz' },
      ar: ['اكتب أسئلتك في الأسفل، سؤال وإجابة في كل سطر، ثم اضغط «السؤال التالي».', 'اقرأ السؤال للطلاب، ثم اضغط «أظهر الإجابة».', 'أعطِ النقاط للفريق الفائز. يمكنك إضافة فريق أو تصفير النقاط.'],
      en: ['Type your questions below, one per line with its answer, then press "Next question".', 'Read the question to the students, then press "Show answer".', 'Give points to the winning team. You can add a team or reset the scores.']
    },
    wheel: {
      n: { ar: 'عجلة الاختيار', en: 'Spin Wheel' },
      ar: ['اكتب الأسماء أو الأسئلة، كل واحد في سطر.', 'اضغط «لف العجلة» لتختار عنصرًا عشوائيًا.', 'فعّل «استبعاد المختار تلقائيًا» حتى لا يتكرر نفس الاسم.'],
      en: ['Type names or questions, one per line.', 'Press "Spin the wheel" to pick one at random.', 'Turn on "Auto-exclude picked" so the same name does not come up twice.']
    },
    bingo: {
      n: { ar: 'بنجو', en: 'Bingo' },
      ar: ['اضغط «اسحب التالي» ليظهر حرف أو كلمة.', 'الطلاب يعلّمونها على ورقتهم، وأول من يكمل صفًا يقول «بنجو!».', 'لتغيير الحروف أو الكلمات اضغط «غيّر العناصر».'],
      en: ['Press "Draw next" to show a letter or word.', 'Students mark it on their paper, and the first to finish a row says "Bingo!".', 'To change the letters or words, press "Change items".']
    },
    cloud: {
      n: { ar: 'سحابة الكلمات', en: 'Word Cloud' },
      ar: ['اسأل الطلاب سؤالًا، ثم اكتب كل إجابة واضغط Enter.', 'الكلمة التي تتكرر تكبر في السحابة.', 'زر «امسح الكل» يبدأ سحابة جديدة.'],
      en: ['Ask the students a question, then type each answer and press Enter.', 'A word that is repeated grows bigger in the cloud.', 'The "Clear all" button starts a new cloud.']
    },
    hunter: {
      n: { ar: 'صائد الأخطاء', en: 'Error Hunter' },
      ar: ['اكتب جملك أولًا من زر «غيّر العناصر»: الجملة الخاطئة | الصواب.', 'اعرض الجملة واطلب من الطلاب أن يجدوا الخطأ، ثم اضغط «أظهر الصواب».', 'أزرار «السابق» و«التالي» تنقلك بين الجمل.'],
      en: ['First write your sentences with "Change items": wrong sentence | correct sentence.', 'Show a sentence and let the students find the mistake, then press "Show the fix".', 'Use "Previous" and "Next" to move between sentences.']
    },
    chain: {
      n: { ar: 'سلسلة الكلمات', en: 'Word Chain' },
      ar: ['اكتب كلمة البداية.', 'الطالب التالي يقول كلمة تبدأ بآخر حرف فيها، فتكتبها أنت.', 'تنبّهك الأداة إذا تكررت الكلمة أو لم تبدأ بالحرف المطلوب. «سلسلة جديدة» تبدأ من جديد.'],
      en: ['Type the starting word.', 'The next student says a word that starts with its last letter, and you type it.', 'The tool warns you if a word is repeated or does not start with the needed letter. "New chain" starts over.']
    },
    chal: {
      n: { ar: 'تحديات سريعة', en: 'Quick Challenges' },
      ar: ['اضغط «تحدٍّ جديد» ليظهر تحدٍّ عشوائي مع مؤقّت.', 'اقرأ التحدي للطلاب واطلب منهم تنفيذه قبل انتهاء الوقت.', 'اضغط «تحدٍّ جديد» مرة أخرى للانتقال إلى تحدٍّ آخر.'],
      en: ['Press "New challenge" to get a random challenge with a timer.', 'Read it to the students and let them do it before time runs out.', 'Press "New challenge" again for another one.']
    },
    timer: {
      n: { ar: 'مؤقّت', en: 'Timer' },
      ar: ['اختر المدة بالدقائق والثواني، ثم اضغط «ابدأ».', 'زر «إيقاف مؤقت» يوقفه، وزر «إعادة» يرجعه إلى البداية.', 'مناسب للأنشطة والاختبارات القصيرة.'],
      en: ['Choose the minutes and seconds, then press "Start".', '"Pause" stops it and "Reset" returns it to the start.', 'Good for activities and short quizzes.']
    }
  };
  var T = { ar: { q: 'كيف أستخدم هذه الأداة؟', start: 'للبدء', title: 'شرح سريع', close: 'إغلاق' }, en: { q: 'How to use this tool', start: 'To start', title: 'Quick guide', close: 'Close' } };
  function lang() { try { return JSON.parse(localStorage.getItem('tt.lang.v1')) === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } }
  function norm(s) { return (s || '').replace(/[\u064B-\u065F\u0670]/g, '').replace(/\s+/g, ' ').trim(); }
  function find(name) {
    var n = norm(name);
    for (var k in H) { if (norm(H[k].n.ar) === n || norm(H[k].n.en) === n) return k; }
    return null;
  }
  var css = '.sn-q{margin-inline-start:auto;min-width:40px;min-height:40px;border-radius:50%;border:2px solid #14553f;background:#fff;color:#14553f;font-size:28px;font-weight:800;font-family:inherit;cursor:pointer;line-height:1;padding:0 0 3px;flex:none}' +
    '.sn-q[aria-expanded="true"]{background:#14553f;color:#fff}' +
    '.sn-card{margin:10px 12px 0;padding:12px 14px;border:1px solid #cfe3d8;background:#f1f8f4;border-radius:14px;color:#17382b;font-size:15px;line-height:1.7}' +
    '.sn-card b{display:block;margin-bottom:4px;color:#14553f}.sn-card ol{margin:6px 0 0;padding-inline-start:22px}.sn-card li{margin:2px 0}' +
    '.sn-card .sn-x{display:block;margin:8px 0 0 auto;margin-inline-start:auto;background:transparent;border:0;color:#14553f;font-size:14px;font-weight:700;font-family:inherit;text-decoration:underline;cursor:pointer;min-height:32px;padding:0 4px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function build(bar) {
    var full = bar.parentNode, nm = bar.querySelector('.tt-topname');
    var key = bar.classList.contains('bd-bar') ? 'board' : (nm ? find(nm.textContent.replace(/[^\u0600-\u06FFA-Za-z ]/g, '')) : null);
    if (!key) return;
    var L = lang(), d = H[key], t = T[L];
    var old = bar.querySelector('.sn-q');
    if (old && old.getAttribute('data-k') === key + L) return;
    if (old) { old.remove(); var oc = bar.nextSibling; if (oc && oc.classList && oc.classList.contains('sn-card')) oc.remove(); }
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'sn-q'; btn.setAttribute('data-k', key + L);
    btn.setAttribute('aria-label', t.q); btn.setAttribute('title', t.q); btn.setAttribute('aria-expanded', 'false'); btn.textContent = '?';
    var card = document.createElement('div'); card.className = 'sn-card'; card.hidden = true; card.setAttribute('role', 'region'); card.setAttribute('aria-label', t.title);
    card.dir = L === 'en' ? 'ltr' : 'rtl';
    var b = document.createElement('b'); b.textContent = t.title + ' - ' + d.n[L]; card.appendChild(b);
    var ol = document.createElement('ol');
    d[L].forEach(function (s, i) { var li = document.createElement('li'); li.textContent = (i === 0 ? t.start + ': ' : '') + s; ol.appendChild(li); });
    card.appendChild(ol);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'sn-x'; x.textContent = t.close; card.appendChild(x);
    function set(o) { card.hidden = !o; btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    btn.onclick = function () { set(card.hidden); }; x.onclick = function () { set(false); btn.focus(); };
    if (key === 'board') { btn.style.marginInlineStart = '0'; var bk = bar.querySelector('.tt-back'); bar.insertBefore(btn, bk ? bk.nextSibling : bar.firstChild); } else { bar.appendChild(btn); }
    bar.parentNode.insertBefore(card, bar.nextSibling);
  }
  var busy = false;
  function scan() { if (busy) return; busy = true; try { var cs = document.querySelectorAll('.sn-card'); for (var j = 0; j < cs.length; j++) { var pv = cs[j].previousSibling; if (!pv || !pv.querySelector || !pv.querySelector('.sn-q')) cs[j].remove(); }
    var bars = document.querySelectorAll('.tt-full:not([hidden]) .tt-topbar, .tt-full:not([hidden]) .bd-bar'); for (var i = 0; i < bars.length; i++) build(bars[i]); } catch (e) {} busy = false; }
  new MutationObserver(function () { scan(); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var c = document.querySelector('.sn-card:not([hidden])'); if (c) { c.hidden = true; var q = document.querySelector('.sn-q'); if (q) q.setAttribute('aria-expanded', 'false'); } } });
  scan();
})();
