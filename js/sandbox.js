/* Live HTML/CSS/JS Sandbox with sandboxed iframe preview */
(function () {
  "use strict";
  var WG = window.WebGuide = window.WebGuide || {};

  var TEMPLATES = [
    {
      id: "card", label: "Salam kartı",
      html: "<div class=\"card\">\n  <h2>Salam, Dünya!</h2>\n  <p>HTML, CSS və JS kodunu dəyişib canlı nəticəyə bax.</p>\n  <button id=\"btn\">Rəngi dəyiş</button>\n</div>",
      css: "body { font-family: system-ui, sans-serif; padding: 24px; background: #0f1e33; color: #e8f1fb; }\n.card { background: #162a45; border: 1px solid #24405f; border-radius: 14px; padding: 20px; max-width: 340px; }\nbutton { background: #2496ed; color: #07111f; border: 0; padding: 10px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }",
      js: "const btn = document.getElementById('btn');\nbtn.addEventListener('click', () => {\n  const colors = ['#22d3c5', '#fbbf24', '#34d399', '#2496ed'];\n  btn.style.background = colors[Math.floor(Math.random() * colors.length)];\n});"
    },
    {
      id: "flex", label: "Flexbox menyu",
      html: "<nav class=\"bar\">\n  <strong>Brend</strong>\n  <div class=\"links\">\n    <a href=\"#\">Ana</a>\n    <a href=\"#\">Dərslər</a>\n    <a href=\"#\">Əlaqə</a>\n  </div>\n</nav>",
      css: "body { margin: 0; font-family: system-ui, sans-serif; background: #f5f9fd; }\n.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 20px; background: #0d1b2a; color: #fff; }\n.links { display: flex; gap: 16px; }\na { color: #7dd3fc; text-decoration: none; font-weight: 600; }",
      js: "console.log('Flexbox menyu hazırdır!');"
    },
    {
      id: "counter", label: "Sayğac",
      html: "<div class=\"box\">\n  <h1 id=\"num\">0</h1>\n  <button id=\"dec\">− Azalt</button>\n  <button id=\"inc\">+ Artır</button>\n</div>",
      css: "body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 220px; background: #07111f; color: #e8f1fb; }\n.box { text-align: center; }\nh1 { font-size: 3rem; margin: 0 0 12px; color: #22d3c5; }\nbutton { padding: 10px 18px; margin: 4px; border: 0; border-radius: 8px; font-weight: 700; cursor: pointer; }",
      js: "let n = 0;\nconst el = document.getElementById('num');\ndocument.getElementById('inc').onclick = () => { n++; el.textContent = n; };\ndocument.getElementById('dec').onclick = () => { n--; el.textContent = n; };"
    },
    {
      id: "todo", label: "To-Do siyahısı",
      html: "<form id=\"f\">\n  <input id=\"inp\" placeholder=\"Yeni tapşırıq...\" required>\n  <button>Əlavə et</button>\n</form>\n<ul id=\"list\"></ul>",
      css: "body { font-family: system-ui, sans-serif; padding: 20px; background: #0f1e33; color: #e8f1fb; }\nform { display: flex; gap: 8px; margin-bottom: 12px; }\ninput { flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #24405f; background: #07111f; color: #fff; }\nbutton { padding: 10px 14px; border: 0; border-radius: 8px; background: #34d399; color: #07111f; font-weight: 700; cursor: pointer; }\nul { padding-left: 0; list-style: none; display: grid; gap: 6px; }\nli { padding: 8px 12px; background: #162a45; border-radius: 8px; cursor: pointer; }\nli.done { text-decoration: line-through; opacity: 0.65; }",
      js: "const f = document.getElementById('f'), inp = document.getElementById('inp'), list = document.getElementById('list');\nf.addEventListener('submit', e => {\n  e.preventDefault();\n  const t = inp.value.trim(); if (!t) return;\n  const li = document.createElement('li'); li.textContent = t;\n  li.onclick = () => li.classList.toggle('done');\n  list.appendChild(li); inp.value = '';\n});"
    }
  ];

  function mountSandbox(host) {
    host.textContent = "";
    var active = TEMPLATES[0];

    var notice = document.createElement("div"); notice.className = "callout callout--note section-block";
    var np = document.createElement("p"); np.className = "callout__body";
    np.textContent = "Canlı redaktor təcrid olunmuş iframe daxilində işləyir. Şablon seçin, kodu dəyişin və 'İşə sal' düyməsinə basın.";
    notice.appendChild(np); host.appendChild(notice);

    var bar = document.createElement("div"); bar.className = "chip-bar"; bar.style.marginBottom = "12px";
    host.appendChild(bar);

    var layout = document.createElement("div"); layout.className = "grid grid--2"; layout.style.alignItems = "start";
    var editors = document.createElement("div"); editors.className = "stack";

    function makeField(labelText, val) {
      var wrap = document.createElement("div"); wrap.className = "stack"; wrap.style.gap = "4px";
      var lbl = document.createElement("label"); lbl.className = "xs muted"; lbl.style.fontWeight = "700"; lbl.textContent = labelText;
      var ta = document.createElement("textarea"); ta.className = "sandbox-editor"; ta.value = val;
      ta.setAttribute("aria-label", labelText);
      wrap.appendChild(lbl); wrap.appendChild(ta); editors.appendChild(wrap);
      return ta;
    }

    var hTa = makeField("HTML", active.html);
    var cTa = makeField("CSS", active.css);
    var jTa = makeField("JavaScript", active.js);

    var runRow = document.createElement("div"); runRow.className = "row-wrap";
    var runBtn = document.createElement("button"); runBtn.type = "button"; runBtn.className = "btn btn--primary"; runBtn.textContent = "İşə sal ▶";
    var rstBtn = document.createElement("button"); rstBtn.type = "button"; rstBtn.className = "btn btn--secondary"; rstBtn.textContent = "Şablonu sıfırla";
    runRow.appendChild(runBtn); runRow.appendChild(rstBtn);
    editors.appendChild(runRow);

    var previewCard = document.createElement("div"); previewCard.className = "card stack";
    var pTitle = document.createElement("strong"); pTitle.className = "small"; pTitle.textContent = "Canlı önizləmə";
    var frame = document.createElement("iframe"); frame.className = "sandbox-frame";
    frame.setAttribute("title", "Canlı HTML/CSS/JS önizləməsi");
    frame.setAttribute("sandbox", "allow-scripts");
    previewCard.appendChild(pTitle); previewCard.appendChild(frame);

    function run() {
      var doc = "<!DOCTYPE html><html lang=\"az\"><head><meta charset=\"UTF-8\"><style>" +
        cTa.value + "</style></head><body>" +
        hTa.value + "<scr" + "ipt>" + jTa.value + "</scr" + "ipt></body></html>";
      frame.setAttribute("srcdoc", doc);
    }

    function renderChips() {
      bar.textContent = "";
      TEMPLATES.forEach(function (tpl) {
        var b = document.createElement("button"); b.type = "button";
        b.className = "chip" + (tpl.id === active.id ? " is-active" : "");
        b.textContent = tpl.label;
        b.addEventListener("click", function () {
          active = tpl; hTa.value = tpl.html; cTa.value = tpl.css; jTa.value = tpl.js;
          renderChips(); run();
        });
        bar.appendChild(b);
      });
    }

    runBtn.addEventListener("click", run);
    rstBtn.addEventListener("click", function () { hTa.value = active.html; cTa.value = active.css; jTa.value = active.js; run(); });
    renderChips();
    run();
    layout.appendChild(editors); layout.appendChild(previewCard);
    host.appendChild(layout);
  }

  WG.sandbox = { mountSandbox: mountSandbox };
})();
