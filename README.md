<div align="center">
  <img src="assets/hero-web.svg" alt="HTML, CSS və JavaScript interaktiv dərslik illüstrasiyası" width="290">

  <h1>HTML, CSS & JavaScript — Zero to Hero</h1>
  <p><strong>Sıfırdan başlayanlar üçün Azərbaycan dilində tam oflayn (<code>file://</code>) interaktiv frontend dərsliyi: canlı Sandbox, 38 dərs, 190 test və 72 arayış qeydi.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/B%C3%B6lm%C9%99-10-F97316?style=flat-square" alt="10 bölmə">
    <img src="https://img.shields.io/badge/D%C9%99rs-38-38BDF8?style=flat-square" alt="38 dərs">
    <img src="https://img.shields.io/badge/Test-190-FBBF24?style=flat-square" alt="190 test">
    <img src="https://img.shields.io/badge/Aray%C4%B1%C5%9F-72-34D399?style=flat-square" alt="72 arayış">
    <img src="https://img.shields.io/badge/Oflayn-file%3A%2F%2F-0F172A?style=flat-square" alt="Oflayn file://">
    <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-34D399?style=flat-square" alt="HTML CSS JS">
  </p>

  <p>
    <a href="#-%C9%99sas-imkanlar">İmkanlar</a> ·
    <a href="#-%C3%B6yr%C9%99nm%C9%99-yol-x%C9%99rit%C9%99si">Yol xəritəsi</a> ·
    <a href="#-layih%C9%99-strukturu">Struktur</a> ·
    <a href="#-ba%C5%9Flatmaq">Başlatmaq</a> ·
    <a href="#-klaviatura-q%C4%B1sayollar%C4%B1">Qısayollar</a> ·
    <a href="#-d%C9%99rslik-seriyas%C4%B1">Seriya</a>
  </p>
</div>

---

## ✨ Əsas imkanlar

| İmkan | Təsvir |
|---|---|
| **Tam 0-dan Hero-ya (38 dərs)** | *"Veb sayt necə işləyir?"* dərsindən **Semantik HTML, Flexbox/Grid, Dark/Light tema, DOM, `localStorage`, Fetch API, ES6+, Regex, A11y, GitHub Pages və Core Web Vitals**-a qədər. |
| **Canlı Sandbox (`#sandbox`)** | Kodları birbaşa brauzerdə redaktə edib nəticəni anında gör. |
| **3 praktik mini layihə** | İnteraktiv **Sayğac**, **Mini Viktorina** və **To-Do tətbiqi** (Dərs 29–31). |
| **190 qarışdırılan test** | 38 × 5 sual, hər cəhddə qarışdırılır, klaviaturada `1–4` işləyir. |
| **72 arayış qeydi (`#arayis`)** | HTML, CSS və JS üzrə sürətli axtarış (`Ctrl+K` / `/`) və kopyalama. |
| **Responsive & əlçatan UI/UX** | Dark/Light tema, `320px → 1366px+` sıfır overflow, bütün toxunma sahələri `≥ 48px`, `prefers-reduced-motion` dəstəyi. |

---

## 🗺️ Öyrənmə yol xəritəsi

```mermaid
flowchart LR
    H["HTML5<br/>(Dərs 1–8)"] --> C["CSS3 & Layout<br/>(Dərs 9–18)"]
    C --> J["JavaScript & DOM<br/>(Dərs 19–28)"]
    J --> P["Mini Layihələr<br/>(Dərs 29–32)"]
    P --> R["Hero & Real Veb<br/>(Dərs 33–38)"]
```

## 📊 Məzmun paylanması

```mermaid
pie showData
    title "HTML / CSS / JS məzmunu"
    "HTML dərsləri (8)" : 8
    "CSS dərsləri (10)" : 10
    "JS & Layihələr (14)" : 14
    "Hero Səviyyəsi (6)" : 6
    "Arayış qeydləri (72)" : 72
```

## ⚡ Brauzerdə müasir veb axını

```mermaid
flowchart TD
    HTML["Semantik HTML5"] --> CSS["CSS Grid / Flexbox + Tema"]
    CSS --> JS["JS (DOM + Events + localStorage)"]
    JS --> API["Fetch API + JSON (response.ok)"]
    API --> UX["A11y + Core Web Vitals + GitHub Pages"]
```

---

## 📚 Tədris proqramı

| Track | Dərslər | Əsas mövzular |
|---|---|---|
| **HTML** | 1–8 | Veb necə işləyir, teq/atribut, HTML5 strukturu, mətn/siyahı, link/şəkil, semantik HTML, formalar, cədvəl/media/SVG |
| **CSS** | 9–18 | Selektorlar, tipoqrafiya, Box Model, Display/Position, Flexbox, Grid, Media Queries, Dark/Light tema, animasiyalar |
| **JS** | 19–28 | Dəyişənlər, şərtlər, döngülər, funksiyalar, massiv/obyekt, təhlükəsiz DOM, Events, `localStorage`, `async`/`await`, debug |
| **Layihələr** | 29–32 | İnteraktiv Sayğac, Mini Viktorina, To-Do tətbiqi, Hero yol xəritəsi |
| **Hero & Real Veb** | 33–38 | Fetch API/JSON, ES6+ (Destructuring, `?.`, `??`), Regex, A11y & Reduced Motion, Git/GitHub Pages, Performans & SEO |

---

## 🗂️ Layihə strukturu

```text
html_css_js_dersleri/
├── index.html             # Giriş səhifəsi (file:// ilə birbaşa açılır)
├── assets/
│   └── hero-web.svg       # Orijinal frontend illüstrasiyası
├── css/                   # tokens, base, layout, components, animations, responsive
├── data/
│   ├── lessons-html.js    # HTML (Dərs 1–8)
│   ├── lessons-css.js     # CSS (Dərs 9–18)
│   ├── lessons-js.js      # JS & Layihələr (Dərs 19–32)
│   ├── lessons-hero.js    # Hero & Real Veb (Dərs 33–38)
│   ├── reference.js       # 72 arayış qeydi
│   └── quizzes.js         # 190 test sualı
└── js/                    # app, router, search, sandbox, quiz, progress, animations
```

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/html_css_js_dersleri.git
cd html_css_js_dersleri
```

**`index.html`** faylını birbaşa istənilən müasir brauzerdə (`file://`) açın.

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>s</kbd> | Canlı Sandbox |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə cavab seçimi |
| <kbd>?</kbd> | Qısayollar siyahısı |
| <kbd>Esc</kbd> | Açıq pəncərəni bağla |

---

## ✅ Test, CI və Sənədlər

```bash
node scripts/validate.js
```

- **Avtomatik CI:** `.github/workflows/ci.yml` hər `push` və `pull_request`-də sintaksis, link, təhlükəsizlik (`eval`/`new Function`/`innerHTML`), quiz bütövlüyü və qarışdırma məntiqini yoxlayır.
- **Sandbox təkmilləşdirmələri:** **6 avtomatik tapşırıq**, `HTML yüklə` (standalone `.html` export), `message` listener cleanup (memory leak düzəlişi) və `postMessage` konsol limiti (100 sətir / 2000 simvol).
- **Yaddaş:** `js/progress.js` — `SCHEMA_VERSION = 2`, `exportData()` / `importData()`, prototype-pollution qoruması və in-memory fallback.
- **Əlavə sənədlər:** [AUDIT_REPORT.md](AUDIT_REPORT.md) · [TESTING.md](TESTING.md) · [SECURITY.md](SECURITY.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md)

---

## 🔗 Dərslik seriyası

| Layihə | Mövzu | Həcmi |
|---|---|---|
| **[html_css_js_dersleri](https://github.com/n4dlr/html_css_js_dersleri)** | Frontend (HTML5, CSS3, JS ES6+) | 38 dərs · 190 test · 72 arayış |
| **[php_dersleri](https://github.com/n4dlr/php_dersleri)** | Backend (PHP 8, OOP, PDO, Təhlükəsizlik) | 36 dərs · 180 test · 72 arayış |
| **[Docker-Dersliyi](https://github.com/n4dlr/Docker-Dersliyi)** | Konteynerlər (Docker, Compose, CI/CD) | 46 dərs · 230 test · 121 komanda |
| **[linux_dersleri](https://github.com/n4dlr/linux_dersleri)** | Sistem & Terminal (Linux, Bash, Admin) | 32 dərs · 171 test · 106 arayış |
