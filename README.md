<div align="center">
  <img src="assets/hero-web.svg" alt="HTML, CSS və JavaScript kod kartları illüstrasiyası" width="280">

  <h1>🌐 HTML, CSS və JavaScript İnteraktiv Dərsliyi</h1>
  <p><strong>Azərbaycan dilində sıfırdan veb proqramlaşdırma öyrənmək üçün tam oflayn (<code>file://</code>) interaktiv dərslik, arayış və canlı Sandbox.</strong></p>

  <p>
    <strong>8 bölmə</strong> · <strong>26 dərs</strong> · <strong>130 mini test sualı</strong> · <strong>54 arayış qeydi</strong> · <strong>Canlı Sandbox</strong> · <strong>Dark / Light tema</strong>
  </p>

  <p>
    <em>Framework yoxdur · Backend yoxdur · Build addımı yoxdur · Xarici CDN yoxdur · Orijinal SVG qrafika</em>
  </p>
</div>

---

## ✨ Əsas imkanlar

- **Tam oflayn (`file://`):** `fetch`, ES `import`/`export`, `eval`, `innerHTML` və xarici CDN yoxdur — sadəcə `index.html` faylını brauzerdə açın.
- **26 tam dərs (8 bölmə):** məqsəd, sadə izah, həyatdan bənzətmə, interaktiv vizual sxem, sintaksis, açar sözlər cədvəli, nümunə, ümumi səhvlər, praktik tapşırıq (ipucu + gizli cavab), **5 suallıq qarışdırılan mini test**, yekun.
- **Canlı HTML/CSS/JS Sandbox (`#sandbox`):** Təcrid olunmuş `<iframe sandbox="allow-scripts">` içində 4 hazır şablon (*Salam kartı*, *Flexbox menyu*, *Sayğac*, *To-Do siyahısı*) ilə anlıq kod sınağı.
- **Arayış (`#arayis`):** HTML (18), CSS (18), JavaScript (18) — cəmi **54** əsas teq, xüsusiyyət və metod.
- **Sürətli axtarış:** `Ctrl+K` / `Cmd+K` / `/` komanda palitrası və 1 kliklə **Kopyala**.
- **Responsive & Əlçatan:** `320px → 1366px+` üfüqi overflow yoxdur (`body overflow-x: visible`), bütün toxunma sahələri `≥ 48px`, `prefers-reduced-motion`, Dark/Light tema.

---

## 🗺️ Öyrənmə yol xəritəsi

```mermaid
flowchart LR
    H1["1. HTML Əsasları<br/>(Dərs 1–4)"] --> H2["2. HTML Formalar & Media<br/>(Dərs 5–6)"]
    H2 --> C1["3. CSS Əsasları<br/>(Dərs 7–10)"]
    C1 --> C2["4. CSS Layout & Responsive<br/>(Dərs 11–13)"]
    C2 --> C3["5. CSS İnteraktivlik<br/>(Dərs 14–15)"]
    C3 --> J1["6. JS Əsasları<br/>(Dərs 16–19)"]
    J1 --> J2["7. JS Data & DOM<br/>(Dərs 20–23)"]
    J2 --> J3["8. Müasir JS & Layihə<br/>(Dərs 24–26)"]
```

## 📊 Məzmun paylanması

```mermaid
pie showData
    title "Dərs və Arayış paylanması"
    "HTML Dərsləri (6)" : 6
    "CSS Dərsləri (9)" : 9
    "JavaScript Dərsləri (11)" : 11
    "Arayış: HTML (18)" : 18
    "Arayış: CSS (18)" : 18
    "Arayış: JS (18)" : 18
```

## 🧱 Arxitektura

```mermaid
flowchart TB
    HTML["index.html (file://)"]
    HTML --> CSS["css/ — tokens, base, layout,<br/>components, animations, responsive"]
    HTML --> ASSETS["assets/hero-web.svg"]
    HTML --> DATA["data/ — lessons-html, lessons-css,<br/>lessons-js, reference, quizzes"]
    HTML --> JS["js/ — progress, animations, quiz,<br/>search, sandbox, router, app"]
    DATA --> STORE["window.WebGuide"]
    JS --> STORE
    JS --> LS["localStorage (try/catch)"]
```

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/html_css_js_dersleri.git
cd html_css_js_dersleri
```

Sonra `index.html` faylını istənilən müasir brauzerdə açın.

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>s</kbd> | Canlı Sandbox |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə cavab seçimi |
| <kbd>?</kbd> | Qısayollar siyahısı |
| <kbd>Esc</kbd> | Açıq pəncərəni bağla |
