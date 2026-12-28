(function () {
  "use strict";
  var WG = window.WebGuide = window.WebGuide || {};
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function makeFrames(track) {
    if (track === "HTML") {
      return {
        title: "Brauzer HTML-i DOM ağacına necə çevirir?",
        frames: [
          { cap: "Mətn oxunur", boxes: [{ t: "HTML faylı", b: "<h1>Salam</h1><p>Mətn</p>", s: "Oxunur", st: "active" }, { t: "Tokenizer", b: "Teqlərə bölünür", s: "Gözləyir" }, { t: "DOM ağacı", b: "Hələ boşdur", s: "Gözləyir" }] },
          { cap: "DOM qurulur", boxes: [{ t: "HTML faylı", b: "UTF-8 yoxlanıldı", s: "Hazır ✓", st: "ok" }, { t: "Tokenizer", b: "h1, p tokenləri", s: "Aktiv", st: "warn" }, { t: "DOM ağacı", b: "document → body → h1, p", s: "Yaranır", st: "active" }] },
          { cap: "Ekrana çəkilir", boxes: [{ t: "HTML faylı", b: "Semantik struktur", s: "Tamamlandı", st: "ok" }, { t: "A11y ağacı", b: "Ekran oxuyucu hazırdır", s: "Aktiv ✓", st: "ok" }, { t: "DOM ağacı", b: "JS ilə dəyişməyə hazırdır", s: "Hazır ✓", st: "ok" }] }
        ]
      };
    }
    if (track === "CSS") {
      return {
        title: "CSS Box Model və render axını",
        frames: [
          { cap: "Selektor uyğunlaşır", boxes: [{ t: "CSS Qaydası", b: ".card { padding: 16px; }", s: "Seçildi", st: "active" }, { t: "Box Model", b: "content + padding + border", s: "Hesablanır", st: "warn" }, { t: "Layout", b: "Flex / Grid yerləşdirir", s: "Gözləyir" }] },
          { cap: "Ölçülər hesablanır", boxes: [{ t: "CSS Qaydası", b: "box-sizing: border-box", s: "Tətbiq edildi", st: "ok" }, { t: "Box Model", b: "En sabit qalır (daşmır)", s: "Dəqiq ✓", st: "ok" }, { t: "Layout", b: "minmax(0, 1fr) sütunları", s: "Aktiv", st: "active" }] },
          { cap: "GPU paint", boxes: [{ t: "Tema Tokenləri", b: "var(--bg), var(--text)", s: "Aktiv ✓", st: "ok" }, { t: "Box Model", b: "Səliqəli boşluqlar", s: "Hazır ✓", st: "ok" }, { t: "GPU qat", b: "transform & opacity 60fps", s: "Axıcı ✓", st: "ok" }] }
        ]
      };
    }
    return {
      title: "JS Event Loop: klik → state → DOM",
      frames: [
        { cap: "İstifadəçi klik edir", boxes: [{ t: "Hadisə (Event)", b: "button.click()", s: "Tətikləndi", st: "active" }, { t: "State / Data", b: "items.push(yeni)", s: "Gözləyir" }, { t: "DOM / UI", b: "Köhnə görünüş", s: "Gözləyir" }] },
        { cap: "Funksiya state-i yeniləyir", boxes: [{ t: "Hadisə (Event)", b: "e.preventDefault()", s: "İdarə olundu", st: "ok" }, { t: "State / Data", b: "localStorage yeniləndi", s: "Dəyişdi", st: "warn" }, { t: "DOM / UI", b: "render() çağırıldı", s: "Yenilənir", st: "active" }] },
        { cap: "Ekran təhlükəsiz yenilənir", boxes: [{ t: "Hadisə (Event)", b: "Hazır gözləyir", s: "Dinləyir", st: "ok" }, { t: "State / Data", b: "JSON yaddaşda qorunur", s: "Saxlanıldı ✓", st: "ok" }, { t: "DOM / UI", b: "textContent ilə yazıldı", s: "Təhlükəsiz ✓", st: "ok" }] }
      ]
    };
  }

  function mountDiagram(container, track) {
    var cfg = makeFrames(track);
    var step = reduced ? cfg.frames.length - 1 : 0;
    var timer = null;
    container.textContent = "";

    var head = document.createElement("div");
    head.className = "row-wrap"; head.style.justifyContent = "space-between"; head.style.marginBottom = "10px";
    var title = document.createElement("strong"); title.className = "small"; title.textContent = cfg.title;
    var label = document.createElement("span"); label.className = "xs muted";
    head.appendChild(title); head.appendChild(label);
    container.appendChild(head);

    var stage = document.createElement("div"); stage.className = "anim-stage";
    var scene = document.createElement("div"); scene.className = "dg-scene dg-scene--3";
    var bar = document.createElement("div"); bar.className = "pull-progress"; bar.style.marginTop = "12px";
    var fill = document.createElement("div"); fill.className = "pull-progress__fill";
    bar.appendChild(fill); stage.appendChild(scene); stage.appendChild(bar);
    container.appendChild(stage);

    var ctrl = document.createElement("div"); ctrl.className = "row-wrap";
    var pBtn = document.createElement("button"); pBtn.type = "button"; pBtn.className = "btn btn--primary btn--sm"; pBtn.textContent = "Başlat";
    var nBtn = document.createElement("button"); nBtn.type = "button"; nBtn.className = "btn btn--secondary btn--sm"; nBtn.textContent = "Addım";
    var rBtn = document.createElement("button"); rBtn.type = "button"; rBtn.className = "btn btn--ghost btn--sm"; rBtn.textContent = "Sıfırla";
    ctrl.appendChild(pBtn); ctrl.appendChild(nBtn); ctrl.appendChild(rBtn);
    container.appendChild(ctrl);

    function render() {
      var f = cfg.frames[step];
      label.textContent = "Addım " + (step + 1) + " / " + cfg.frames.length + " — " + f.cap;
      fill.style.width = Math.round(((step + 1) / cfg.frames.length) * 100) + "%";
      scene.textContent = "";
      f.boxes.forEach(function (b) {
        var box = document.createElement("div");
        box.className = "dg-box" + (b.st ? " is-" + b.st : "");
        var h = document.createElement("div"); h.className = "dg-box__head"; h.textContent = b.t;
        var bd = document.createElement("div"); bd.className = "dg-box__body"; bd.textContent = b.b;
        var st = document.createElement("span"); st.className = "dg-box__status";
        var dot = document.createElement("span"); dot.className = "dg-dot";
        st.appendChild(dot); st.appendChild(document.createTextNode(b.s));
        box.appendChild(h); box.appendChild(bd); box.appendChild(st);
        scene.appendChild(box);
      });
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } pBtn.textContent = "Başlat"; }
    pBtn.addEventListener("click", function () {
      if (timer) { stop(); return; }
      if (reduced) { step = cfg.frames.length - 1; render(); return; }
      if (step >= cfg.frames.length - 1) step = 0;
      pBtn.textContent = "Fasilə";
      timer = setInterval(function () { if (step < cfg.frames.length - 1) { step++; render(); } else stop(); }, 1100);
    });
    nBtn.addEventListener("click", function () { stop(); step = (step + 1) % cfg.frames.length; render(); });
    rBtn.addEventListener("click", function () { stop(); step = 0; render(); });
    render();
  }

  WG.animations = { mountDiagram: mountDiagram };
})();
