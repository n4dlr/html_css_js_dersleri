/* Live HTML/CSS/JS Sandbox — isolated iframe + live Console panel + lesson preload */
(function () {
  "use strict";
  var WG = window.WebGuide = window.WebGuide || {};
  var pendingSnippet = null;

  var TEMPLATES = [
    {
      id: "hello", label: "İlk səhifəm",
      html: "<div class=\"card\">\n  <h1>Salam, Dünya!</h1>\n  <p>HTML, CSS və JS kodunu dəyişib canlı nəticəyə bax.</p>\n  <button id=\"btn\">Rəngi dəyiş</button>\n</div>",
      css: "body { font-family: system-ui, sans-serif; padding: 24px; background: #0f1e33; color: #e8f1fb; }\n.card { background: #162a45; border: 1px solid #24405f; border-radius: 14px; padding: 20px; max-width: 340px; }\nbutton { background: #2496ed; color: #07111f; border: 0; padding: 10px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }",
      js: "const btn = document.getElementById('btn');\nbtn.addEventListener('click', () => {\n  const colors = ['#22d3c5', '#fbbf24', '#34d399', '#2496ed'];\n  const c = colors[Math.floor(Math.random() * colors.length)];\n  btn.style.background = c;\n  console.log('Yeni rəng:', c);\n});"
    },
    {
      id: "flex", label: "Flexbox menyu",
      html: "<nav class=\"bar\">\n  <strong>Brend</strong>\n  <div class=\"links\"><a href=\"#\">Ana</a><a href=\"#\">Dərslər</a><a href=\"#\">Əlaqə</a></div>\n</nav>",
      css: "body { margin: 0; font-family: system-ui, sans-serif; background: #f5f9fd; }\n.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 20px; background: #0d1b2a; color: #fff; }\n.links { display: flex; gap: 16px; }\na { color: #7dd3fc; text-decoration: none; font-weight: 600; }",
      js: "console.log('Flexbox menyu hazırdır!');"
    },
    {
      id: "grid", label: "Responsive Grid",
      html: "<div class=\"grid\">\n  <div class=\"c\">HTML</div><div class=\"c\">CSS</div><div class=\"c\">JS</div><div class=\"c\">Layihə</div>\n</div>",
      css: "body { font-family: system-ui, sans-serif; padding: 16px; background: #07111f; color: #e8f1fb; }\n.grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr)); }\n.c { background: #162a45; border: 1px solid #304a69; border-radius: 10px; padding: 20px; text-align: center; font-weight: 700; }",
      js: "console.log('Grid sütunları avtomatik uyğunlaşır!');"
    },
    {
      id: "counter", label: "Sayğac",
      html: "<div class=\"box\">\n  <h1 id=\"num\">0</h1>\n  <button id=\"dec\">−1</button>\n  <button id=\"rst\">Sıfırla</button>\n  <button id=\"inc\">+1</button>\n</div>",
      css: "body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 220px; background: #07111f; color: #e8f1fb; }\n.box { text-align: center; }\nh1 { font-size: 3rem; margin: 0 0 12px; color: #22d3c5; }\nbutton { padding: 10px 16px; margin: 4px; border: 0; border-radius: 8px; font-weight: 700; cursor: pointer; }",
      js: "let n = 0;\nconst el = document.getElementById('num');\nconst r = () => { el.textContent = n; console.log('Say:', n); };\ndocument.getElementById('inc').onclick = () => { n++; r(); };\ndocument.getElementById('dec').onclick = () => { n--; r(); };\ndocument.getElementById('rst').onclick = () => { n = 0; r(); };"
    },
    {
      id: "todo", label: "To-Do",
      html: "<form id=\"f\"><input id=\"inp\" placeholder=\"Yeni tapşırıq...\" required><button>Əlavə et</button></form><ul id=\"list\"></ul>",
      css: "body { font-family: system-ui, sans-serif; padding: 16px; background: #0f1e33; color: #e8f1fb; }\nform { display: flex; gap: 8px; margin-bottom: 12px; }\ninput { flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #24405f; background: #07111f; color: #fff; font-size: 16px; }\nbutton { padding: 10px 14px; border: 0; border-radius: 8px; background: #34d399; color: #07111f; font-weight: 700; cursor: pointer; }\nul { padding: 0; list-style: none; display: grid; gap: 6px; }\nli { padding: 8px 12px; background: #162a45; border-radius: 8px; cursor: pointer; }\nli.done { text-decoration: line-through; opacity: 0.65; }",
      js: "const f = document.getElementById('f'), inp = document.getElementById('inp'), list = document.getElementById('list');\nf.addEventListener('submit', e => {\n  e.preventDefault(); const t = inp.value.trim(); if (!t) return;\n  const li = document.createElement('li'); li.textContent = t;\n  li.onclick = () => { li.classList.toggle('done'); console.log('Dəyişdi:', t); };\n  list.appendChild(li); inp.value = ''; console.log('Əlavə edildi:', t);\n});"
    }
  ];

  function loadSnippet(snippet) {
    if (snippet && typeof snippet === "object") pendingSnippet = snippet;
  }

  function mountSandbox(host) {
    host.textContent = "";
    var active = pendingSnippet ? { id: "lesson", label: "Dərs nümunəsi", html: pendingSnippet.html, css: pendingSnippet.css, js: pendingSnippet.js } : TEMPLATES[0];
    pendingSnippet = null;

    var notice = document.createElement("div"); notice.className = "callout callout--note section-block";
    var np = document.createElement("p"); np.className = "callout__body";
    np.textContent = "Canlı redaktor təcrid olunmuş iframe daxilində işləyir. console.log() nəticələri aşağıdakı Konsol panelində görünür.";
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
    var rstBtn = document.createElement("button"); rstBtn.type = "button"; rstBtn.className = "btn btn--secondary"; rstBtn.textContent = "Sıfırla";
    var expBtn = document.createElement("button"); expBtn.type = "button"; expBtn.className = "btn btn--ghost"; expBtn.textContent = "HTML yüklə";
    runRow.appendChild(runBtn); runRow.appendChild(rstBtn); runRow.appendChild(expBtn);
    editors.appendChild(runRow);

    var right = document.createElement("div"); right.className = "stack";
    var previewCard = document.createElement("div"); previewCard.className = "stack"; previewCard.style.gap = "0";
    var chrome = document.createElement("div"); chrome.className = "preview-chrome";
    var dots = document.createElement("div"); dots.className = "window-dots"; dots.setAttribute("aria-hidden", "true");
    dots.appendChild(document.createElement("span")); dots.appendChild(document.createElement("span")); dots.appendChild(document.createElement("span"));
    var pTitle = document.createElement("span"); pTitle.className = "xs muted mono"; pTitle.textContent = "canlı-önizləmə.html";
    chrome.appendChild(dots); chrome.appendChild(pTitle);
    var frame = document.createElement("iframe"); frame.className = "sandbox-frame";
    frame.setAttribute("title", "Canlı HTML/CSS/JS önizləməsi");
    frame.setAttribute("sandbox", "allow-scripts");
    previewCard.appendChild(chrome); previewCard.appendChild(frame);

    var consoleCard = document.createElement("div"); consoleCard.className = "code-block";
    var cHead = document.createElement("div"); cHead.className = "code-block__head";
    var cTitle = document.createElement("span"); cTitle.className = "code-block__lang"; cTitle.textContent = "KONSOL (console.log)";
    var clrBtn = document.createElement("button"); clrBtn.type = "button"; clrBtn.className = "btn btn--ghost btn--sm"; clrBtn.textContent = "Təmizlə";
    cHead.appendChild(cTitle); cHead.appendChild(clrBtn);
    var cOut = document.createElement("div");
    cOut.className = "code-block__pre"; cOut.style.minHeight = "80px"; cOut.style.maxHeight = "160px"; cOut.style.overflowY = "auto";
    cOut.style.whiteSpace = "pre-wrap"; cOut.setAttribute("aria-live", "polite");
    consoleCard.appendChild(cHead); consoleCard.appendChild(cOut);
    clrBtn.addEventListener("click", function () { cOut.textContent = ""; });

    var msgCount = 0;
    var MAX_LOGS = 100;
    var MAX_MSG_LEN = 2000;

    function addLog(text, isErr) {
      if (msgCount >= MAX_LOGS) {
        if (msgCount === MAX_LOGS) {
          var cap = document.createElement("div");
          cap.style.color = "#FBBF24";
          cap.textContent = "> [Təhlükəsizlik limiti] Maksimum " + MAX_LOGS + " konsol sətri göstərildi.";
          cOut.appendChild(cap);
          msgCount++;
        }
        return;
      }
      msgCount++;
      var line = document.createElement("div");
      line.style.color = isErr ? "#FCA5A5" : "#6EE7B7";
      var safe = String(text || "").slice(0, MAX_MSG_LEN);
      line.textContent = "> " + safe;
      cOut.appendChild(line);
      cOut.scrollTop = cOut.scrollHeight;
    }

    function onMsg(ev) {
      if (!frame || ev.source !== frame.contentWindow) return;
      var d = ev.data;
      if (!d || typeof d !== "object" || d.__wgConsole !== true) return;
      if (typeof d.text !== "string" && typeof d.text !== "number") return;
      addLog(String(d.text), d.isErr === true);
    }
    if (WG.sandbox._msgHandler) {
      window.removeEventListener("message", WG.sandbox._msgHandler);
    }
    WG.sandbox._msgHandler = onMsg;
    window.addEventListener("message", onMsg);

    var MAX_DOC_BYTES = 100000;
    function buildDoc() {
      var bridge = "<scr" + "ipt>(function(){" +
        "var ol=console.log,oe=console.error,sent=0;" +
        "function send(args,isErr){if(sent>=120)return;sent++;var a=Array.prototype.slice.call(args).map(function(x){try{return typeof x==='object'?JSON.stringify(x):String(x);}catch(e){return String(x);}}).join(' ').slice(0,2000);parent.postMessage({__wgConsole:true,text:a,isErr:isErr},'*');}" +
        "console.log=function(){send(arguments,false);ol.apply(console,arguments);};" +
        "console.error=function(){send(arguments,true);oe.apply(console,arguments);};" +
        "window.onerror=function(m){send([m],true);};" +
        "})();</scr" + "ipt>";
      return "<!DOCTYPE html><html lang=\"az\"><head><meta charset=\"UTF-8\"><style>" +
        cTa.value + "</style></head><body>" +
        hTa.value + bridge + "<scr" + "ipt>" + jTa.value + "</scr" + "ipt></body></html>";
    }

    expBtn.addEventListener("click", function () {
      var htmlOut = "<!DOCTYPE html>\n<html lang=\"az\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Sandbox Layihə</title>\n<style>\n" + cTa.value + "\n</style>\n</head>\n<body>\n" + hTa.value + "\n<script>\n" + jTa.value + "\n</script>\n</body>\n</html>";
      try {
        var blob = new Blob([htmlOut], { type: "text/html;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url; a.download = "sandbox-layihe.html";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        addLog("Fayl yükləndi: sandbox-layihe.html", false);
      } catch (e) { addLog("Yükləmə xətası: " + e.message, true); }
    });

    var CHALLENGES = [
      { id: "w1", label: "Semantik HTML teqi işlət (<nav>, <main>, <article> və ya <form>)", test: function (h) { return /<(nav|main|article|section|form)\b/i.test(h); } },
      { id: "w2", label: "Flexbox və ya CSS Grid düzülüşü yaz", test: function (h, c) { return /display\s*:\s*(flex|grid)/i.test(c); } },
      { id: "w3", label: "Responsiv qayda (auto-fit, minmax və ya @media) yaz", test: function (h, c) { return /(auto-fit|minmax|@media)/i.test(c); } },
      { id: "w4", label: "addEventListener və ya onclick hadisəsi qoş", test: function (h, c, j) { return /(addEventListener|\.onclick\s*=)/.test(j); } },
      { id: "w5", label: "Təhlükəsiz DOM yeniləməsi (textContent / createElement)", test: function (h, c, j) { return /(textContent|createElement)/.test(j); } },
      { id: "w6", label: "console.log() ilə nəticəni yoxla", test: function (h, c, j) { return /console\.log\s*\(/.test(j); } }
    ];
    var doneMap = {};
    var chCard = document.createElement("div"); chCard.className = "card stack"; chCard.style.gap = "8px";
    var chTitle = document.createElement("h3"); chTitle.style.margin = "0";
    var chList = document.createElement("div"); chList.className = "stack"; chList.style.gap = "6px";
    chCard.appendChild(chTitle); chCard.appendChild(chList);

    function renderChallenges() {
      var cnt = 0; chList.textContent = "";
      CHALLENGES.forEach(function (ch) {
        if (ch.test(hTa.value, cTa.value, jTa.value)) doneMap[ch.id] = true;
        if (doneMap[ch.id]) cnt++;
        var row = document.createElement("div"); row.className = "small";
        row.style.color = doneMap[ch.id] ? "var(--success)" : "var(--text-muted)";
        row.textContent = (doneMap[ch.id] ? "✓ " : "○ ") + ch.label;
        chList.appendChild(row);
      });
      chTitle.textContent = "Praktik Tapşırıqlar (" + cnt + " / " + CHALLENGES.length + ")";
    }

    function run() {
      cOut.textContent = "";
      msgCount = 0;
      var doc = buildDoc();
      if (doc.length > MAX_DOC_BYTES) {
        addLog("Təhlükəsizlik limiti: sənəd çox böyükdür (" + doc.length + " > " + MAX_DOC_BYTES + " simvol).", true);
        return;
      }
      /* Recreate iframe on every run to fully isolate old scripts/listeners/timers */
      var freshFrame = document.createElement("iframe");
      freshFrame.className = "sandbox-frame";
      freshFrame.setAttribute("title", "Canlı HTML/CSS/JS önizləməsi");
      freshFrame.setAttribute("sandbox", "allow-scripts");
      freshFrame.setAttribute("srcdoc", doc);
      if (frame && frame.parentNode) frame.parentNode.replaceChild(freshFrame, frame);
      frame = freshFrame;
      renderChallenges();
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
    right.appendChild(previewCard); right.appendChild(consoleCard); right.appendChild(chCard);
    layout.appendChild(editors); layout.appendChild(right);
    host.appendChild(layout);
  }

  WG.sandbox = { loadSnippet: loadSnippet, mountSandbox: mountSandbox };
})();
