<div align="center">
  <img src="assets/hero-web.svg" alt="HTML, CSS və JavaScript Zero to Hero" width="300">

  <h1>⚡ İlk Veb Saytını Bu Gün Qur!</h1>
  <p><strong>HTML5, CSS3 və modern JavaScript-i sıfırdan öyrən, elə brauzerin özündə canlı Sandbox-da yaz, sına və <code>.html</code> kimi yüklə!</strong></p>

  <p>
    <img src="https://img.shields.io/badge/D%C9%99rs-38-F97316?style=for-the-badge" alt="38 dərs">
    <img src="https://img.shields.io/badge/Test-190-38BDF8?style=for-the-badge" alt="190 test">
    <img src="https://img.shields.io/badge/Aray%C4%B1%C5%9F-72-34D399?style=for-the-badge" alt="72 arayış">
    <img src="https://img.shields.io/badge/Layih%C9%99-3-FBBF24?style=for-the-badge" alt="3 layihə">
    <img src="https://img.shields.io/badge/Oflayn-100%25-0F172A?style=for-the-badge" alt="100% Oflayn">
  </p>

  <p>
    <em>Zero setup · Canlı iframe Sandbox · 6 avtomatik tapşırıq · 100% Azərbaycan dilində</em>
  </p>
</div>

---

## 🎯 Niyə bu dərslikdən başlamaq əladır?

- **Görərək öyrən:** Kodu redaktorda dəyiş → **`İşə sal ▶`** bas → nəticəni və `console.log()` / `console.error()` çıxışını dərhal gör!
- **Hazırlayıb saxla:** **`HTML yüklə`** düyməsi ilə yazdığın layihəni bir kliklə tək `.html` faylı kimi kompüterinə endir.
- **3 real mini layihə:** İnteraktiv **Sayğac**, **Mini Viktorina** və **To-Do tətbiqi** (Dərs 29–31).
- **Müasir standartlar:** Flexbox, CSS Grid, Dark/Light tema, təhlükəsiz DOM (`textContent` / `createElement`), `fetch()` + JSON, ES6+ (`?.`, `??`, destructuring), Regex, **WCAG A11y**, **Core Web Vitals** və **GitHub Pages** deploy.

---

## 🗺️ Səyahətin: İlk teqdən Canlı Sayta

```mermaid
flowchart LR
    H["HTML5<br/>(Dərs 1–8)"] --> C["CSS3 & Layout<br/>(Dərs 9–18)"]
    C --> J["JavaScript & DOM<br/>(Dərs 19–28)"]
    J --> P["3 Mini Layihə<br/>(Dərs 29–32)"]
    P --> R["Fetch, A11y & Deploy<br/>(Dərs 33–38)"]
```

<details>
<summary><strong>📚 Tam tədris proqramını aç (10 bölmə, 38 dərs)</strong></summary>

| Track | Dərslər | Əsas mövzular |
|---|---|---|
| **HTML** | 1–8 | Veb necə işləyir, teq/atribut, HTML5 strukturu, mətn/siyahı, link/şəkil, semantik HTML, formalar, cədvəl/media/SVG |
| **CSS** | 9–18 | Selektorlar, tipoqrafiya, Box Model, Display/Position, Flexbox, Grid, Media Queries, Dark/Light tema, animasiyalar |
| **JS** | 19–28 | Dəyişənlər, şərtlər, döngülər, funksiyalar, massiv/obyekt, təhlükəsiz DOM, Events, `localStorage`, `async`/`await`, debug |
| **Layihələr** | 29–32 | İnteraktiv Sayğac, Mini Viktorina, To-Do tətbiqi, Hero yol xəritəsi |
| **Hero & Real Veb** | 33–38 | Fetch API/JSON, ES6+ (`?.`, `??`, destructuring), Regex, A11y & Reduced Motion, Git/GitHub Pages, Performans & SEO |

</details>

---

## 🚀 2 addımda başla

```bash
git clone https://github.com/n4dlr/html_css_js_dersleri.git
cd html_css_js_dersleri
```

**`index.html`** faylını istənilən brauzerdə aç!

## ✅ Təhlükəsizlik və Yoxlama (Phase 2)

```bash
node scripts/validate.js
```

- **Sandbox təhlükəsizlik testləri (Playwright):** `5 / 5 PASS` (`sandbox="allow-scripts"`, `allow-same-origin` yoxdur, hər `Run`-da yeni `iframe`, strict `postMessage` sxemi, 100 sətir konsol limiti, 100 000 simvol sənəd limiti)
- **Quiz & statik validator (`validation-report.json`):** `38` dərs, `190` sual, `0` xəta
- **Playwright Chromium:** `320px → 1920px`, `0` console xətası, `0` overflow
- **Sənədlər:** [AUDIT_REPORT.md](AUDIT_REPORT.md) · [TESTING.md](TESTING.md) · [SECURITY.md](SECURITY.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md)

---

## 🔗 Tam Full-Stack & DevOps Dərslik Seriyası

| Sıra | Layihə | Nə öyrənirsən? | Həcmi |
|---|---|---|---|
| 1 | **[linux_dersleri](https://github.com/n4dlr/linux_dersleri)** | Terminal, Bash, Fayl sistemi, Server Admin | 32 dərs · 171 test · 106 arayış |
| 2 | **[html_css_js_dersleri](https://github.com/n4dlr/html_css_js_dersleri)** | HTML5, CSS3, JS ES6+, Canlı Sandbox | 38 dərs · 190 test · 72 arayış |
| 3 | **[php_dersleri](https://github.com/n4dlr/php_dersleri)** | PHP 8, OOP, PDO, Təhlükəsizlik, MVC | 36 dərs · 180 test · 72 arayış |
| 4 | **[Docker-Dersliyi](https://github.com/n4dlr/Docker-Dersliyi)** | Docker, Compose, Swarm, CI/CD, HTTPS | 46 dərs · 230 test · 121 komanda |
