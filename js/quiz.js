(function () {
  "use strict";
  var WG = window.WebGuide = window.WebGuide || {};

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function prepareQuestions(questions) {
    return questions.map(function (q) {
      var tagged = q.options.map(function (txt, idx) { return { text: txt, ok: idx === q.answer }; });
      var sh = shuffle(tagged);
      return {
        q: q.q,
        options: sh.map(function (x) { return x.text; }),
        answer: sh.findIndex(function (x) { return x.ok; }),
        explanation: q.explanation
      };
    });
  }

  function mountQuiz(container, lessonId, questions, onComplete) {
    container.textContent = "";
    if (!questions || !questions.length) { container.hidden = true; return; }
    var active = prepareQuestions(questions);
    var answers = {};
    var idx = 0;
    var done = false;

    var wrap = document.createElement("div");
    wrap.className = "card quiz-card";
    var head = document.createElement("div");
    head.className = "row-wrap";
    head.style.justifyContent = "space-between";
    var counter = document.createElement("strong");
    counter.className = "small";
    var badge = document.createElement("span");
    badge.className = "badge badge--neutral";
    head.appendChild(counter); head.appendChild(badge);
    var qEl = document.createElement("h3");
    qEl.style.margin = "0"; qEl.style.fontSize = "1.05rem";
    var opts = document.createElement("div");
    opts.className = "quiz-options";
    var fb = document.createElement("div");
    fb.className = "small";
    fb.setAttribute("aria-live", "polite");
    var nav = document.createElement("div");
    nav.className = "row-wrap";
    nav.style.justifyContent = "space-between";
    var prevBtn = document.createElement("button");
    prevBtn.type = "button"; prevBtn.className = "btn btn--secondary btn--sm"; prevBtn.textContent = "Əvvəlki sual";
    var nextBtn = document.createElement("button");
    nextBtn.type = "button"; nextBtn.className = "btn btn--primary btn--sm"; nextBtn.textContent = "Növbəti sual";
    nav.appendChild(prevBtn); nav.appendChild(nextBtn);
    wrap.appendChild(head); wrap.appendChild(qEl); wrap.appendChild(opts); wrap.appendChild(fb); wrap.appendChild(nav);
    container.appendChild(wrap);

    function score() {
      var s = 0;
      active.forEach(function (q, i) { if (answers[i] === q.answer) s++; });
      return s;
    }
    function render() {
      var q = active[idx];
      var ch = answers[idx];
      var has = typeof ch === "number";
      counter.textContent = "Sual " + (idx + 1) + " / " + active.length;
      badge.textContent = "Düzgün: " + score() + " / " + active.length;
      qEl.textContent = q.q;
      opts.textContent = "";
      q.options.forEach(function (txt, oi) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "quiz-opt" + (has ? (oi === q.answer ? " is-correct" : (oi === ch ? " is-wrong" : "")) : "");
        var k = document.createElement("span");
        k.className = "quiz-opt__key"; k.textContent = String(oi + 1);
        var sp = document.createElement("span"); sp.textContent = txt;
        b.appendChild(k); b.appendChild(sp);
        b.addEventListener("click", function () { if (done) return; answers[idx] = oi; render(); });
        opts.appendChild(b);
      });
      if (has) {
        var ok = ch === q.answer;
        fb.textContent = (ok ? "Doğrudur! " : "Bu dəfə uyğun gəlmədi. ") + q.explanation;
        fb.style.color = ok ? "var(--success)" : "var(--warning)";
      } else {
        fb.textContent = "Variantlar hər cəhddə qarışdırılır (1–4 düymələri işləyir).";
        fb.style.color = "var(--text-muted)";
      }
      prevBtn.disabled = idx === 0;
      nextBtn.textContent = idx === active.length - 1 ? (done ? "Yenidən başla" : "Nəticəni saxla") : "Növbəti sual";
    }
    prevBtn.addEventListener("click", function () { if (idx > 0) { idx--; render(); } });
    nextBtn.addEventListener("click", function () {
      if (idx < active.length - 1) { idx++; render(); return; }
      if (done) { active = prepareQuestions(questions); answers = {}; idx = 0; done = false; render(); return; }
      done = true;
      var sc = score();
      if (WG.progress) WG.progress.setQuizScore(lessonId, sc, active.length);
      if (typeof onComplete === "function") onComplete(sc, active.length);
      render();
    });
    container.setAttribute("tabindex", "-1");
    container.addEventListener("keydown", function (e) {
      if (e.key >= "1" && e.key <= "4") {
        var i = Number(e.key) - 1;
        if (done) return;
        if (i < active[idx].options.length) { answers[idx] = i; render(); }
      }
    });
    render();
  }

  WG.quiz = { prepareQuestions: prepareQuestions, mountQuiz: mountQuiz };
})();
