<div align="center">
  <img src="assets/hero-web.svg" alt="HTML, CSS və JavaScript kod kartları illüstrasiyası" width="280">

  <h1>🌐 HTML, CSS və JavaScript — Zero to Hero Dərsliyi</h1>
  <p><strong>Heç təcrübəsi olmayanlar üçün Azərbaycan dilində tam oflayn (<code>file://</code>) interaktiv veb proqramlaşdırma dərsliyi, lüğət, arayış və canlı konsollu Sandbox.</strong></p>

  <p>
    <strong>9 bölmə</strong> · <strong>32 dərs (0-dan Hero-ya)</strong> · <strong>160 mini test sualı</strong> · <strong>54 arayış qeydi</strong> · <strong>Canlı Konsollu Sandbox</strong>
  </p>

  <p>
    <em>Framework yoxdur · Backend yoxdur · Build addımı yoxdur · Xarici CDN yoxdur · Orijinal SVG qrafika</em>
  </p>
</div>

---

## ✨ Niyə bu versiya "Zero to Hero"-dur?

- **Sıfırdan başlanğıc:** *"Veb sayt necə işləyir?"* və *"Teq, element, atribut nədir?"* dərslərindən başlayır.
- **Yeni terminlər (Lüğət):** Hər dərsdə çətin ingiliscə terminlər (*DOM, Specificity, Viewport, Callback, Promise, CRUD, XSS*) sadə Azərbaycan dilində izah olunur.
- **Canlı Konsollu Sandbox (`#sandbox`):** Təcrid olunmuş `<iframe sandbox="allow-scripts">` içində 5 hazır şablon (*İlk səhifəm*, *Flexbox menyu*, *Responsive Grid*, *Sayğac*, *To-Do*) + `console.log()` nəticələrini birbaşa ekranda göstərən **Konsol paneli**.
- **Dərsdən birbaşa Sandbox-a:** *"Bu dərsi Sandbox-da aç →"* düyməsi həmin dərsin öz kodunu canlı redaktora yükləyir.
- **160 qarışdırılan test sualı:** Hər dərsdə 5 sual, variantlar hər cəhddə qarışdırılır, klaviaturada `1–4` işləyir.
- **54 arayış qeydi (`#arayis`):** HTML (18), CSS (18), JS (18) + `Ctrl+K` / `/` axtarış palitrası.
- **3 real mini layihə:** *İnteraktiv Sayğac*, *Mini Viktorina*, *İnteraktiv To-Do*.
- **Tam oflayn və əlçatan:** `fetch`, `eval`, `innerHTML`, ES module və CDN yoxdur; `320px → 1366px+` sıfır overflow, bütün toxunma sahələri `≥ 48px`, Dark/Light tema, `prefers-reduced-motion`.

---

## 🗺️ Öyrənmə yol xəritəsi (9 bölmə, 32 dərs)

```mermaid
flowchart LR
    S0["0. Sıfırdan<br/>(Dərs 1–2)"] --> H1["1. HTML Əsasları<br/>(Dərs 3–6)"]
    H1 --> H2["2. Formalar & Media<br/>(Dərs 7–8)"]
    H2 --> C1["3. CSS Əsasları<br/>(Dərs 9–13)"]
    C1 --> C2["4. Layout & Responsive<br/>(Dərs 14–16)"]
    C2 --> C3["5. CSS İnteraktivlik<br/>(Dərs 17–18)"]
    C3 --> J1["6. JS Əsasları<br/>(Dərs 19–22)"]
    J1 --> J2["7. JS Data & DOM<br/>(Dərs 23–26)"]
    J2 --> J3["8. Müasir JS & Layihələr<br/>(Dərs 27–32)"]
```

## 📊 Məzmun paylanması

```mermaid
pie showData
    title "Dərs və Arayış paylanması"
    "HTML & Başlanğıc (8)" : 8
    "CSS Dərsləri (10)" : 10
    "JS & Layihələr (14)" : 14
    "Arayış: HTML (18)" : 18
    "Arayış: CSS (18)" : 18
    "Arayış: JS (18)" : 18
```

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/html_css_js_dersleri.git
cd html_css_js_dersleri
```

Sonra **`index.html`** faylını istənilən müasir brauzerdə (`file://`) açın.

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>s</kbd> | Canlı Konsollu Sandbox |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə cavab seçimi |
| <kbd>?</kbd> | Qısayollar siyahısı |
| <kbd>Esc</kbd> | Açıq pəncərəni bağla |
