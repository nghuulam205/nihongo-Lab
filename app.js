(() => {
  const HIRAGANA = [
    ["あ", "a"], ["い", "i"], ["う", "u"], ["え", "e"], ["お", "o"],
    ["か", "ka"], ["き", "ki"], ["く", "ku"], ["け", "ke"], ["こ", "ko"],
    ["さ", "sa"], ["し", "shi"], ["す", "su"], ["せ", "se"], ["そ", "so"],
    ["た", "ta"], ["ち", "chi"], ["つ", "tsu"], ["て", "te"], ["と", "to"],
    ["な", "na"], ["に", "ni"], ["ぬ", "nu"], ["ね", "ne"], ["の", "no"],
    ["は", "ha"], ["ひ", "hi"], ["ふ", "fu"], ["へ", "he"], ["ほ", "ho"],
    ["ま", "ma"], ["み", "mi"], ["む", "mu"], ["め", "me"], ["も", "mo"],
    ["や", "ya"], ["", ""], ["ゆ", "yu"], ["", ""], ["よ", "yo"],
    ["ら", "ra"], ["り", "ri"], ["る", "ru"], ["れ", "re"], ["ろ", "ro"],
    ["わ", "wa"], ["", ""], ["", ""], ["", ""], ["を", "wo"],
    ["ん", "n"], ["", ""], ["", ""], ["", ""], ["", ""]
  ];

  const KATAKANA = [
    ["ア", "a"], ["イ", "i"], ["ウ", "u"], ["エ", "e"], ["オ", "o"],
    ["カ", "ka"], ["キ", "ki"], ["ク", "ku"], ["ケ", "ke"], ["コ", "ko"],
    ["サ", "sa"], ["シ", "shi"], ["ス", "su"], ["セ", "se"], ["ソ", "so"],
    ["タ", "ta"], ["チ", "chi"], ["ツ", "tsu"], ["テ", "te"], ["ト", "to"],
    ["ナ", "na"], ["ニ", "ni"], ["ヌ", "nu"], ["ネ", "ne"], ["ノ", "no"],
    ["ハ", "ha"], ["ヒ", "hi"], ["フ", "fu"], ["ヘ", "he"], ["ホ", "ho"],
    ["マ", "ma"], ["ミ", "mi"], ["ム", "mu"], ["メ", "me"], ["モ", "mo"],
    ["ヤ", "ya"], ["", ""], ["ユ", "yu"], ["", ""], ["ヨ", "yo"],
    ["ラ", "ra"], ["リ", "ri"], ["ル", "ru"], ["レ", "re"], ["ロ", "ro"],
    ["ワ", "wa"], ["", ""], ["", ""], ["", ""], ["ヲ", "wo"],
    ["ン", "n"], ["", ""], ["", ""], ["", ""], ["", ""]
  ];

  const FALLBACK_VOCAB = [
    { id: "b1_l1", jp: "わたし", kana: "わたし", kanji: "私", vi: "Tôi", book: "b1", lessonNum: 1, lesson: "Bài 1", cat: "n5" },
    { id: "b2_l26", jp: "おきます", kana: "おきます", kanji: "起きます", vi: "Đặt, để", book: "b2", lessonNum: 26, lesson: "Bài 26", cat: "n4" },
    { id: "au_1", jp: "えんじんおいる", kana: "えんじんおいる", kanji: "エンジンオイル", vi: "Dầu động cơ", book: "b2", lessonNum: 41, lesson: "Bài 41 · Ô tô", cat: "auto" }
  ];

  const VOCAB =
    Array.isArray(window.VOCAB_DATA) && window.VOCAB_DATA.length
      ? window.VOCAB_DATA
      : FALLBACK_VOCAB;

  const KAIWA = [
    { jp: "どこが気になりますか？", romaji: "Doko ga ki ni narimasu ka?", vi: "Chỗ nào làm bạn bận tâm ạ?" },
    { jp: "オイル交換が必要です。", romaji: "Oiru kōkan ga hitsuyō desu.", vi: "Cần thay dầu máy." }
  ];

  const KEY = "nihongo_lab_v1";
  const today = () => new Date().toISOString().slice(0, 10);
  const state = (() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || { learned: [], streak: 0, lastDay: "" }; }
    catch { return { learned: [], streak: 0, lastDay: "" }; }
  })();
  let slow = false;
  let scriptMode = "hiragana";
  let showKanjiHint = false;

  const toast = (msg) => {
    const wrap = document.getElementById("toast-wrap");
    if (!wrap) return;
    wrap.innerHTML = `<div class="toast">${msg}</div>`;
    setTimeout(() => { wrap.innerHTML = ""; }, 1600);
  };

  const speak = (text) => {
    if (!("speechSynthesis" in window) || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP";
    u.rate = slow ? 0.72 : 1;
    speechSynthesis.speak(u);
  };

  const touchStreak = () => {
    const d = today();
    if (state.lastDay === d) return;
    const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streak = state.lastDay === y ? state.streak + 1 : 1;
    state.lastDay = d;
    localStorage.setItem(KEY, JSON.stringify(state));
    const el = document.getElementById("streak-val");
    if (el) el.textContent = String(state.streak);
  };

  const streakEl = document.getElementById("streak-val");
  if (streakEl) streakEl.textContent = String(state.streak);

  const slowBtn = document.getElementById("slow-toggle");
  if (slowBtn) {
    slowBtn.onclick = (e) => {
      slow = !slow;
      e.target.textContent = slow ? "Tốc độ: Chậm" : "Tốc độ: Thường";
    };
  }

  // Kana
  const kanaGrid = document.getElementById("kana-grid");
  const hiraBtn = document.getElementById("script-hiragana");
  const kataBtn = document.getElementById("script-katakana");
  const kanaTitle = document.getElementById("kana-title");

  const renderKana = () => {
    if (!kanaGrid) return;
    const list = scriptMode === "hiragana" ? HIRAGANA : KATAKANA;
    if (kanaTitle) kanaTitle.textContent = scriptMode === "hiragana" ? "Bảng Hiragana" : "Bảng Katakana";
    if (hiraBtn) hiraBtn.style.cssText = scriptMode === "hiragana" ? "border-color:#1f7a4c;color:#1f7a4c;font-weight:600;" : "";
    if (kataBtn) kataBtn.style.cssText = scriptMode === "katakana" ? "border-color:#1f7a4c;color:#1f7a4c;font-weight:600;" : "";

    kanaGrid.innerHTML = list.map(([c, r]) => {
      if (!c) return `<div style="visibility:hidden;"></div>`;
      return `<button type="button" class="kana-btn" data-jp="${c}"><strong>${c}</strong><span>${r}</span></button>`;
    }).join("");
  };

  if (hiraBtn) hiraBtn.onclick = () => { scriptMode = "hiragana"; renderKana(); };
  if (kataBtn) kataBtn.onclick = () => { scriptMode = "katakana"; renderKana(); };
  if (kanaGrid) {
    kanaGrid.onclick = (e) => {
      const b = e.target.closest(".kana-btn");
      if (b) { speak(b.dataset.jp); touchStreak(); }
    };
  }
  renderKana();

  // Vocab (bài 1–50, hiển thị Hiragana)
  const vocabList = document.getElementById("vocab-list");
  const catSel = document.getElementById("vocab-cat");
  const bookSel = document.getElementById("vocab-book");
  const lessonSel = document.getElementById("vocab-lesson");
  const searchInp = document.getElementById("vocab-search");

  if (lessonSel) {
    const opts = ['<option value="all">Tất cả bài (1–50)</option>'];
    for (let i = 1; i <= 50; i++) {
      opts.push(`<option value="${i}">Bài ${i}</option>`);
    }
    lessonSel.innerHTML = opts.join("");
  }

  const renderVocab = () => {
    if (!vocabList) return;
    const cat = catSel ? catSel.value : "all";
    const book = bookSel ? bookSel.value : "all";
    const lesson = lessonSel ? lessonSel.value : "all";
    const q = (searchInp ? searchInp.value : "").trim().toLowerCase();

    const rows = VOCAB.filter((v) =>
      (cat === "all" || v.cat === cat) &&
      (book === "all" || v.book === book) &&
      (lesson === "all" || String(v.lessonNum) === lesson) &&
      (!q || (v.kana || v.jp).includes(q) || (v.kanji || "").includes(q) || v.vi.toLowerCase().includes(q))
    );

    vocabList.innerHTML = rows.map((v) => {
      const done = state.learned.includes(v.id);
      const bookLabel = v.book === "b1" ? "Sơ cấp I" : "Sơ cấp II";
      const hiraText = v.kana || v.jp;
      const kanjiPart = showKanjiHint && v.kanji && v.kanji !== hiraText
        ? ` <span class="meta">[${v.kanji}]</span>`
        : "";
      return `
        <div class="item-card">
          <div>
            <div class="jp">${hiraText}${kanjiPart}</div>
            <div class="meta">${v.vi} · <small>${bookLabel} · ${v.lesson}</small></div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn-mini" data-sp="${hiraText}">Nghe</button>
            <button type="button" class="btn-mini ${done ? "done" : ""}" data-lr="${v.id}">${done ? "Đã thuộc" : "Học"}</button>
          </div>
        </div>
      `;
    }).join("") || `<p class="note">Không tìm thấy từ phù hợp.</p>`;
  };

  if (catSel) catSel.onchange = renderVocab;
  if (bookSel) bookSel.onchange = renderVocab;
  if (lessonSel) lessonSel.onchange = renderVocab;
  if (searchInp) searchInp.oninput = renderVocab;

  if (vocabList) {
    vocabList.onclick = (e) => {
      if (e.target.dataset.sp) { speak(e.target.dataset.sp); touchStreak(); }
      if (e.target.dataset.lr) {
        const id = e.target.dataset.lr;
        state.learned = state.learned.includes(id)
          ? state.learned.filter((x) => x !== id)
          : [...state.learned, id];
        localStorage.setItem(KEY, JSON.stringify(state));
        touchStreak();
        renderVocab();
        toast("Đã lưu tiến độ");
      }
    };
  }
  renderVocab();

  // Kaiwa
  const kaiwaList = document.getElementById("kaiwa-list");
  if (kaiwaList) {
    kaiwaList.innerHTML = KAIWA.map((k) => `
      <div class="item-card">
        <div>
          <div class="jp">${k.jp}</div>
          <div class="meta">${k.romaji} — ${k.vi}</div>
        </div>
        <button type="button" class="btn-mini" data-sp="${k.jp}">Nghe</button>
      </div>
    `).join("");
    kaiwaList.onclick = (e) => {
      if (e.target.dataset.sp) { speak(e.target.dataset.sp); touchStreak(); }
    };
  }

  // Quiz
  let qIdx = 0;
  const renderQuiz = () => {
    const box = document.getElementById("quiz-box");
    if (!box || !VOCAB.length) return;
    const t = VOCAB[qIdx % VOCAB.length];
    const pool = VOCAB.filter((x) => x.id !== t.id).slice(0, 3);
    const opts = [t, ...pool].sort(() => Math.random() - 0.5);

    box.innerHTML = `
      <div class="jp">${t.kana || t.jp}</div>
      <div class="quiz-options">
        ${opts.map((o) => `<button type="button" class="opt-btn" data-ok="${o.id === t.id}">${o.vi}</button>`).join("")}
      </div>
    `;
    box.querySelector(".quiz-options").onclick = (e) => {
      const b = e.target.closest(".opt-btn");
      if (!b) return;
      const ok = b.dataset.ok === "true";
      b.classList.add(ok ? "ok" : "no");
      touchStreak();
      toast(ok ? "Đúng rồi!" : `Đáp án: ${t.vi}`);
    };
  };

  const nextQuizBtn = document.getElementById("next-quiz-btn");
  if (nextQuizBtn) nextQuizBtn.onclick = () => { qIdx++; renderQuiz(); };
  renderQuiz();

  // Tabs
  const nav = document.getElementById("bottom-nav");
  if (nav) {
    nav.onclick = (e) => {
      const b = e.target.closest(".nav-btn");
      if (!b) return;
      const tab = b.dataset.target;
      document.querySelectorAll("section.card[data-tab]").forEach((s) => { s.hidden = s.dataset.tab !== tab; });
      document.querySelectorAll("#bottom-nav .nav-btn").forEach((x) => x.classList.toggle("active", x === b));
    };
  }  const loadN5N4Json = async () => {
    try {
      const res = await fetch("./data/minna-n5-n4.json", { cache: "no-store" });
      if (!res.ok) return;
      const rows = await res.json();
      if (!Array.isArray(rows) || !rows.length) return;

      const map = new Map(VOCAB.map((v) => [`${v.lessonNum || 0}_${v.kana || v.jp}`, v]));
      rows.forEach((r, i) => {
        const lessonNum = Number(r.lesson || r.lessonNum || 0);
        const kana = r.kana || r.jp;
        if (!lessonNum || !kana) return;
        const cat = r.cat === "n5" ? "n5" : "n4";
        const key = `${lessonNum}_${kana}`;
        map.set(key, {
          id: r.id || `n4_${lessonNum}_${i}`,
          jp: kana,
          kana,
          kanji: r.kanji || kana,
          vi: r.vi || "",
          book: r.book || (lessonNum <= 25 ? "b1" : "b2"),
          lessonNum,
          lesson: `Bài ${lessonNum}`,
          cat
        });
      });

      VOCAB.splice(0, VOCAB.length, ...map.values());
      renderVocab();
      renderQuiz();
    } catch {
      // Mở file:// trực tiếp thì dùng sẵn dữ liệu JS
    }
  };
  loadN5N4Json();
})();
