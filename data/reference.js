/* Arayış — HTML teqləri, CSS xüsusiyyətləri, JS metodları (54 əsas qeyd) */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.WebGuide.refCategories = [
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
  { id: "js", label: "JavaScript" }
];

(function () {
  function r(name, cat, desc, syntax, lesson) {
    return { id: (cat + "-" + name).replace(/[^a-z0-9]/gi, "-").toLowerCase(), name: name, category: cat, desc: desc, syntax: syntax, lessonId: lesson };
  }
  window.WebGuide.refs = [
    /* HTML (18) */
    r("<!DOCTYPE html>", "html", "Sənədin HTML5 standartında olduğunu bildirir.", "<!DOCTYPE html>", 1),
    r("<html>", "html", "Bütün HTML sənədinin kök teqidir.", "<html lang=\"az\">...</html>", 1),
    r("<head>", "html", "Metadata, title və CSS keçidlərini saxlayır.", "<head><meta charset=\"UTF-8\"></head>", 1),
    r("<body>", "html", "Ekranda görünən bütün məzmun.", "<body>...</body>", 1),
    r("<h1>…<h6>", "html", "Altı səviyyəli başlıq iyerarxiyası.", "<h1>Əsas başlıq</h1>", 2),
    r("<p>", "html", "Mətn abzası.", "<p>Paraqraf mətni</p>", 2),
    r("<ul> / <ol> / <li>", "html", "Sırasız və sıralı siyahılar.", "<ul><li>Bənd</li></ul>", 2),
    r("<strong> / <em>", "html", "Semantik vaciblik və vurğu.", "<strong>Vacib</strong>", 2),
    r("<a>", "html", "Hiperlink (daxili, xarici, anchor).", "<a href=\"#id\">Keç</a>", 3),
    r("<img>", "html", "Şəkil əlavə edir (alt məcburidir).", "<img src=\"a.png\" alt=\"Təsvir\">", 3),
    r("<header> / <footer>", "html", "Səhifə və ya bölmə başlığı/altlığı.", "<header>...</header>", 4),
    r("<nav>", "html", "Əsas naviqasiya linkləri bloku.", "<nav><a href=\"#\">Ana</a></nav>", 4),
    r("<main>", "html", "Səhifənin tək əsas məzmunu.", "<main>...</main>", 4),
    r("<section> / <article>", "html", "Tematik bölmə və müstəqil məqalə.", "<article>...</article>", 4),
    r("<form>", "html", "İstifadəçi məlumatlarını toplayan forma.", "<form>...</form>", 5),
    r("<label> / <input>", "html", "Etiketlənmiş giriş sahəsi.", "<label for=\"x\">Ad</label><input id=\"x\">", 5),
    r("<table>", "html", "Semantik məlumat cədvəli.", "<table><thead>...</thead><tbody>...</tbody></table>", 6),
    r("<svg>", "html", "Ölçülənən vektor qrafika.", "<svg viewBox=\"0 0 24 24\"></svg>", 6),

    /* CSS (18) */
    r("color / background", "css", "Mətn və fon rəngini təyin edir.", "color: var(--text); background: var(--bg);", 8),
    r("font-size / clamp()", "css", "Şrift ölçüsü və axıcı ölçü aralığı.", "font-size: clamp(1rem, 2vw, 1.5rem);", 8),
    r("line-height", "css", "Sətir hündürlüyü (oxunaqlılıq üçün 1.6–1.7).", "line-height: 1.7;", 8),
    r("max-width: 72ch", "css", "Optimal oxu sütunu eni.", "max-width: 72ch;", 8),
    r("box-sizing", "css", "border-box padding/border-i width-ə daxil edir.", "box-sizing: border-box;", 9),
    r("padding / margin", "css", "Daxili və xarici boşluqlar.", "padding: 16px; margin: 0 auto;", 9),
    r("border / border-radius", "css", "Sərhəd xətti və künc yumrulaşdırma.", "border-radius: 12px;", 9),
    r("display", "css", "block, inline, flex, grid, none.", "display: flex;", 10),
    r("position", "css", "static, relative, absolute, fixed, sticky.", "position: sticky; top: 0;", 10),
    r("z-index", "css", "Üst-üstə yığılma sırası.", "z-index: 100;", 10),
    r("justify-content", "css", "Flex/Grid əsas ox düzülüşü.", "justify-content: space-between;", 11),
    r("align-items", "css", "Flex/Grid çarpaz ox düzülüşü.", "align-items: center;", 11),
    r("gap", "css", "Flex/Grid elementləri arası məsafə.", "gap: 16px;", 11),
    r("grid-template-columns", "css", "Grid sütun ölçüləri (minmax(0,1fr)).", "grid-template-columns: repeat(2, minmax(0, 1fr));", 12),
    r("@media (min-width)", "css", "Mobile-first responsive breakpoint.", "@media (min-width: 768px) { ... }", 13),
    r("--var / var()", "css", "CSS Custom Properties (tema dəyişənləri).", "color: var(--primary);", 14),
    r(":focus-visible", "css", "Klaviatura fokus göstəricisi.", ":focus-visible { outline: 3px solid var(--accent); }", 14),
    r("transition / @keyframes", "css", "GPU-dostu transform/opacity animasiyaları.", "transition: transform 200ms ease;", 15),

    /* JS (18) */
    r("const / let", "js", "Blok səviyyəli dəyişən elanları.", "const x = 1; let y = 2;", 16),
    r("typeof", "js", "Dəyərin tip adını qaytarır.", "typeof x", 16),
    r("=== / !==", "js", "Tip və dəyər üzrə sərt müqayisə.", "a === b", 17),
    r("if / else / ? :", "js", "Şərti budaqlanma və ternary.", "const r = ok ? 1 : 0;", 17),
    r("for...of", "js", "Massiv elementləri üzrə sadə döngü.", "for (const item of arr) {}", 18),
    r("function / =>", "js", "Funksiya və arrow function.", "const add = (a, b) => a + b;", 19),
    r("Array.map()", "js", "Hər elementi çevirib yeni massiv verir.", "arr.map(x => x * 2)", 20),
    r("Array.filter()", "js", "Şərtə uyan elementləri süzür.", "arr.filter(x => x > 0)", 20),
    r("Array.reduce()", "js", "Massivi tək dəyərə yekunlaşdırır.", "arr.reduce((s, x) => s + x, 0)", 20),
    r("querySelector()", "js", "CSS selektoru ilə ilk DOM elementini tapır.", "document.querySelector('#app')", 21),
    r("createElement()", "js", "Yeni təhlükəsiz DOM elementi yaradır.", "document.createElement('div')", 21),
    r("textContent", "js", "XSS-siz mətn oxuma/yazma.", "el.textContent = 'Salam';", 21),
    r("classList", "js", "add / remove / toggle sinif idarəsi.", "el.classList.toggle('is-open')", 21),
    r("addEventListener()", "js", "Hadisə (click, input, keydown) dinləyicisi.", "btn.addEventListener('click', fn)", 22),
    r("preventDefault()", "js", "Defolt brauzer əməliyyatını saxlayır.", "e.preventDefault();", 22),
    r("localStorage", "js", "Brauzerdə mətn əsaslı qalıcı yaddaş.", "localStorage.getItem('key')", 23),
    r("async / await", "js", "Oxunaqlı asinxron Promise axını.", "const data = await task();", 24),
    r("try / catch", "js", "Xətaları təhlükəsiz tutur və idarə edir.", "try { ... } catch (e) { ... }", 25),

    /* Hero & Real Web (18) */
    r("fetch()", "js", "HTTP sorğu göndərib Promise qaytarır.", "const res = await fetch(url);", 33),
    r("response.ok", "js", "HTTP statusu 200–299 olduqda true.", "if (!res.ok) throw new Error();", 33),
    r("JSON.stringify()", "js", "Obyekti JSON sətrinə çevirir.", "JSON.stringify({ a: 1 })", 33),
    r("JSON.parse()", "js", "JSON sətrini JS obyektinə çevirir.", "JSON.parse(raw)", 33),
    r("Destructuring", "js", "Obyekt/massivdən birbaşa dəyər çıxarır.", "const { name } = user;", 34),
    r("Spread (...)", "js", "Massiv/obyekti dəyişmədən kopyalayır.", "const next = [...arr, 4];", 34),
    r("Optional Chaining (?.)", "js", "Null/undefined olduqda çökməz.", "user?.address?.city", 34),
    r("Nullish Coalescing (??)", "js", "Yalnız null/undefined defoltu.", "val ?? 'defolt'", 34),
    r("RegExp.test()", "js", "Mətnin şablona uyğunluğunu yoxlayır.", "/^\\d{4}$/.test(code)", 35),
    r("aria-label", "html", "İkon düymələrə ekran oxuyucu adı.", "aria-label='Bağla'", 36),
    r("aria-live", "html", "Dinamik mesajları ekran oxuyucuya elan edir.", "aria-live='polite'", 36),
    r("prefers-reduced-motion", "css", "İstifadəçinin animasiya azaltma seçimi.", "@media (prefers-reduced-motion: reduce)", 36),
    r("git status", "js", "Dəyişmiş faylları göstərir.", "git status", 37),
    r("git commit -m", "js", "Dəyişiklikləri tarixçəyə yazır.", "git commit -m 'feat: ...'", 37),
    r("git push", "js", "Commit-ləri GitHub-a göndərir.", "git push origin main", 37),
    r("loading='lazy'", "html", "Aşağıdakı şəkilləri gec yükləyir.", "<img loading='lazy' ...>", 38),
    r("defer", "html", "Script-i HTML bloklamadan yükləyir.", "<script src='a.js' defer></script>", 38),
    r("Core Web Vitals", "html", "LCP, INP və CLS performans ölçüləri.", "DevTools -> Lighthouse", 38)
  ];
})();
