/* ZERO TO HERO HTML/CSS/JS — Hero Səviyyəsi (Dərs 33–38) */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.WebGuide.sections.push(
  { id: "hero", title: "9. Hero Səviyyəsi (Real Veb)", order: 10, track: "JS", description: "Fetch API, ES6+, Regex doğrulama, Əlçatanlıq, Git/GitHub Pages və Performans." }
);

(function () {
  var L = window.WebGuide.lessons;
  function add(o) { o.track = "JS"; o.sectionId = "hero"; o.sectionTitle = "9. Hero Səviyyəsi (Real Veb)"; L.push(o); }

  add({
    id: 33, title: "Fetch API və JSON ilə Real Data", readTime: "7 dəq", difficulty: "Orta",
    goals: ["fetch() + async/await ilə REST API-dən JSON data oxuyacaqsan.", "response.ok, loading və error vəziyyətlərini düzgün idarə edəcəksən."],
    explanation: [
      "Real veb tətbiqlər məlumatı serverdən fetch() ilə alır. Unutma ki, fetch() 404 və ya 500 cavabında xəta atmır — həmişə response.ok yoxla.",
      "İstifadəçiyə 3 vəziyyət göstərmək peşəkar UX-dir: yüklənir (loading), uğurlu data və aydın xəta mesajı."
    ],
    analogy: { title: "Həyatdan bənzətmə: Kuryer sifarişi", body: "fetch() sifarişi göndərir, await cavabı gözləyir, response.ok isə qutunun salamat gəldiyini yoxlayır." },
    glossary: [
      { term: "JSON", def: "Server və brauzer arasında məlumat mübadiləsi formatı." },
      { term: "response.ok", def: "HTTP statusu 200–299 aralığındadırsa true olur." }
    ],
    syntax: "const res = await fetch(url);\nif (!res.ok) throw new Error('HTTP ' + res.status);\nconst data = await res.json();",
    flags: [
      { flag: "response.ok", desc: "HTTP status 200–299 yoxlaması.", example: "if (!res.ok) throw ..." },
      { flag: "res.json()", desc: "Cavabı JS obyekt/massivinə çevirir.", example: "const d = await res.json();" },
      { flag: "POST + headers", desc: "JSON göndərmək üçün başlıq.", example: "'Content-Type': 'application/json'" }
    ],
    examples: [
      { title: "1. Təhlükəsiz GET sorğusu", code: "async function loadUsers() {\n  try {\n    const res = await fetch('https://api.example.com/users');\n    if (!res.ok) throw new Error('Server xətası: ' + res.status);\n    return await res.json();\n  } catch (err) {\n    console.error(err.message);\n    return [];\n  }\n}", note: "Həm şəbəkə, həm HTTP status xətası tutulur." },
      { title: "2. POST ilə JSON göndərmək", code: "await fetch('/api/notes', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ title: 'Salam' })\n});", note: "Obyekti JSON sətrinə çevirmək üçün JSON.stringify() işlət." }
    ],
    mistakes: [
      { problem: "response.ok yoxlamadan res.json() çağırmaq", solution: "404/500 cavabları HTML qaytara bilər və JSON xətası verər." },
      { problem: "API cavabını innerHTML ilə səhifəyə yazmaq", solution: "XSS-dən qorunmaq üçün createElement + textContent işlət." }
    ],
    task: { title: "Tapşırıq: POST body", prompt: "{ name: 'Aysel' } obyektini JSON sətrinə çevirən JS ifadəsini yaz.", hint: "JSON.stringify", answer: "JSON.stringify({ name: 'Aysel' })" },
    summary: ["Həmişə response.ok yoxla.", "Loading, success və error vəziyyətlərini birlikdə dizayn et."]
  });

  add({
    id: 34, title: "Modern ES6+ (Destructuring, ?., ??)", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Destructuring və Spread (...) ilə daha təmiz kod yazacaqsan.", "Optional chaining (?.) və Nullish coalescing (??) ilə undefined xətalarını önləyəcəksən."],
    explanation: [
      "Müasir JavaScript kodu qısa və oxunaqlıdır: obyektin içindən dəyər çıxarmaq üçün destructuring, kopyalamaq üçün spread (...), boş ola bilən sahələr üçün ?. və defolt dəyər üçün ?? işlədilir."
    ],
    analogy: { title: "Həyatdan bənzətmə: Hazır qablaşdırma", body: "Destructuring qutudan yalnız lazım olan 2 aləti bir hərəkətlə götürmək kimidir." },
    glossary: [
      { term: "Optional Chaining (?.)", def: "Sol tərəf null/undefined olarsa çökmək əvəzinə undefined qaytarır." },
      { term: "Nullish Coalescing (??)", def: "Yalnız null və ya undefined olduqda sağdakı defolt dəyəri verir." }
    ],
    syntax: "const { name, role = 'user' } = user;\nconst city = user?.address?.city ?? 'Bakı';",
    flags: [
      { flag: "{ a, b } = obj", desc: "Obyekt destructuring.", example: "const { name } = user;" },
      { flag: "[...arr]", desc: "Massivi dəyişmədən kopyalayır (spread).", example: "const next = [...arr, 4];" },
      { flag: "?. və ??", desc: "Təhlükəsiz oxuma və null/undefined defoltu.", example: "u?.name ?? 'Qonaq'" }
    ],
    examples: [
      { title: "1. Destructuring + Spread", code: "const user = { name: 'Nadir', score: 90 };\nconst { name } = user;\nconst updated = { ...user, score: 95 };\nconsole.log(name, updated.score);", note: "Orijinal user obyekti dəyişmir (immutability)." },
      { title: "2. 0 və '' ilə ?? fərqi", code: "const count = 0;\nconsole.log(count || 10); // 10 (səhv ola bilər!)\nconsole.log(count ?? 10); // 0 (düzgün!)", note: "?? yalnız null/undefined zamanı defolt verir." }
    ],
    mistakes: [
      { problem: "0 və ya false ola bilən rəqəmdə || işlətmək", solution: "Yalnız null/undefined yoxlamaq istəyirsənsə ?? işlət." },
      { problem: "user.profile.avatar oxuyarkən profile yoxdur", solution: "user?.profile?.avatar yaz ki, TypeError atmasın." }
    ],
    task: { title: "Tapşırıq: Təhlükəsiz oxuma", prompt: "obj.meta.title boşdursa 'Başlıqsız' qaytaran ifadəni yaz.", hint: "?. və ??", answer: "obj?.meta?.title ?? 'Başlıqsız'" },
    summary: ["Destructuring + Spread kodu qısaldır və təmiz saxlayır.", "?. və ?? undefined xətalarını kəsir."]
  });

  add({
    id: 35, title: "Regex və Forma Doğrulama", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Sadə Regex şablonları ilə email, telefon və parol yoxlayacaqsan.", "HTML5 constraint validation ilə JS yoxlamasını birləşdirəcəksən."],
    explanation: [
      "Mətnin müəyyən qaydaya uyğun olub-olmadığını yoxlamaq üçün Regular Expressions (Regex) işlədilir. Unutma: brauzer yoxlaması yalnız rahatlıq üçündür — server tərəfdə (PHP/Node) təkrar yoxlama məcburidir!"
    ],
    analogy: { title: "Həyatdan bənzətmə: Şablon xətkeş", body: "Regex mətnin şablon deşiyindən keçib-keçmədiyini yoxlayır." },
    glossary: [
      { term: "Regex", def: "Mətn nümunəsini təsvir edən axtarış və yoxlama şablonu." },
      { term: "Client-side validation", def: "İstifadəçiyə anında ipucu verən brauzer yoxlaması." }
    ],
    syntax: "const isEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);",
    flags: [
      { flag: "^ və $", desc: "Sətrin başlanğıcı və sonu.", example: "/^\\d+$/" },
      { flag: "\\d", desc: "İstənilən rəqəm (0–9).", example: "/^\\d{4}$/" },
      { flag: "pattern.test(s)", desc: "Uyğunluğa görə true/false qaytarır.", example: "/^abc/.test('abcdef')" }
    ],
    examples: [
      { title: "1. Güclü parol yoxlaması", code: "const hasMin = pass.length >= 8;\nconst hasNum = /\\d/.test(pass);\nconst hasUpper = /[A-Z]/.test(pass);\nconst ok = hasMin && hasNum && hasUpper;", note: "Tək nəhəng Regex əvəzinə oxunaqlı ayrı yoxlamalar daha yaxşıdır." }
    ],
    mistakes: [
      { problem: "Yalnız JS ilə yoxlayıb serverdə yoxlamamaq", solution: "Brauzer yoxlaması bypass edilə bilər; backend həmişə yenidən yoxlamalıdır." }
    ],
    task: { title: "Tapşırıq: 4 rəqəmli kod", prompt: "Mətnin tam 4 rəqəmdən ibarət olduğunu yoxlayan Regex yaz.", hint: "^\\d{4}$", answer: "/^\\d{4}$/.test(code)" },
    summary: ["Oxunaqlı kiçik Regex-lər yaz.", "Əsl təhlükəsizlik yoxlaması həmişə serverdədir."]
  });

  add({
    id: 36, title: "Əlçatanlıq (A11y) və Reduced Motion", readTime: "5 dəq", difficulty: "Orta",
    goals: ["Klaviatura naviqasiyası və :focus-visible qaydalarını tətbiq edəcəksən.", "prefers-reduced-motion və aria-live ilə hamı üçün rahat UI quracaqsan."],
    explanation: [
      "Yaxşı veb sayt təkcə siçanla yox, klaviatura və ekran oxuyucu (screen reader) ilə də rahat işləməlidir. Kontrast ən azı 4.5:1, toxunma sahəsi ən azı 48×48px olmalıdır."
    ],
    analogy: { title: "Həyatdan bənzətmə: Pandus və lift", body: "Pandus təkcə əlil arabası üçün deyil, uşaq arabası və çamadan daşıyan hamı üçün rahatlıqdır." },
    glossary: [
      { term: "WCAG 2.2 AA", def: "Veb əlçatanlığı üçün beynəlxalq keyfiyyət standartı." },
      { term: "aria-live", def: "Dinamik dəyişiklikləri (toast, test nəticəsi) ekran oxuyucuya elan edir." }
    ],
    syntax: "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after { animation-duration: 0.01ms !important; }\n}",
    flags: [
      { flag: ":focus-visible", desc: "Yalnız klaviatura fokusunda aydın çərçivə göstərir.", example: "outline: 3px solid var(--accent);" },
      { flag: "aria-label", desc: "Yalnız ikonu olan düymənin adını verir.", example: "aria-label='Axtarış'" },
      { flag: "aria-live='polite'", desc: "Dinamik nəticəni ekran oxuyucuya oxuyur.", example: "<div aria-live='polite'></div>" }
    ],
    examples: [
      { title: "1. İkon düymə", code: "<button type=\"button\" aria-label=\"Menyunu aç\">\n  <svg aria-hidden=\"true\">...</svg>\n</button>", note: "Düymədə aydın aria-label, dekorativ SVG-də aria-hidden='true'." }
    ],
    mistakes: [
      { problem: "outline: none; yazıb əvəzində fokus stili verməmək", solution: "Klaviatura istifadəçisi harada olduğunu görmür; həmişə :focus-visible ver." }
    ],
    task: { title: "Tapşırıq: İkon düymə", prompt: "Yalnız X ikonu olan bağlama düyməsinə hansı atribut əlavə edilməlidir?", hint: "aria-label", answer: "aria-label=\"Bağla\"" },
    summary: ["4.5:1 kontrast, 48px toxunma sahəsi və :focus-visible əsas qaydadır."]
  });

  add({
    id: 37, title: "Git, GitHub və GitHub Pages Deploy", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["init, add, commit və push ilə layihəni GitHub-a yükləyəcəksən.", "Statik HTML/CSS/JS saytını GitHub Pages ilə pulsuz yayımlayacaqsan."],
    explanation: [
      "Kompüterdəki layihəni dünyaya göstərmək üçün 2 addım var: kodu GitHub repozitoriyasına push et və Settings → Pages bölməsindən main branch-i seç. Bir dəqiqəyə saytın HTTPS linki hazır olur."
    ],
    analogy: { title: "Həyatdan bənzətmə: Buludda tarixçəli dəftər", body: "Git hər saxladığın versiyanı (commit) qoruyur — səhv etsən geri qayıda bilirsən." },
    glossary: [
      { term: "Commit", def: "Layihənin konkret andakı yadda saxlanmış vəziyyəti." },
      { term: "GitHub Pages", def: "Statik HTML/CSS/JS saytlar üçün pulsuz HTTPS hostinq." }
    ],
    syntax: "git init -b main\ngit add -A\ngit commit -m \"feat: ilk versiya\"\ngit push -u origin main",
    flags: [
      { flag: "git status", desc: "Dəyişmiş və izlənməyən faylları göstərir.", example: "git status" },
      { flag: "git diff", desc: "Sətirbəsətir hansı dəyişikliklərin edildiyini göstərir.", example: "git diff" },
      { flag: ".gitignore", desc: "node_modules, .env kimi faylları Git-dən kənarda saxlayır.", example: ".env\nnode_modules/" }
    ],
    examples: [
      { title: "1. İlk dəfə GitHub-a push", code: "git init -b main\ngit add -A\ngit commit -m \"feat: portfolio saytı\"\ngit remote add origin https://github.com/istifadeci/repo.git\ngit push -u origin main", note: "Bundan sonra sadəcə git push kifayətdir." }
    ],
    mistakes: [
      { problem: "Açar söz və parolları GitHub-a push etmək", solution: "Push-dan əvvəl git status və git diff ilə yoxla." }
    ],
    task: { title: "Tapşırıq: Vəziyyət yoxlaması", prompt: "Hansı faylların dəyişdiyini göstərən Git komandasını yaz.", hint: "status", answer: "git status" },
    summary: ["Kiçik, aydın commit mesajları yaz.", "Statik saytları GitHub Pages ilə pulsuz yayımla."]
  });

  add({
    id: 38, title: "Performans, SEO və Core Web Vitals", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Şəkillərdə lazy-loading və width/height ilə CLS-in qarşısını alacaqsan.", "Meta description və Lighthouse auditini başa düşəcəksən."],
    explanation: [
      "Sürətli sayt həm istifadəçini saxlayır, həm də Google sıralamasında irəli düşür. Ekranın aşağısındakı şəkillərə loading='lazy' ver, bütün şəkillərdə width/height göstər ki, səhifə yüklənəndə yerindən oynamasın (CLS)."
    ],
    analogy: { title: "Həyatdan bənzətmə: Boş yer tutmaq", body: "Şəkilə width/height vermək kinoteatrda yer saxlamaq kimidir — şəkil gec gəlsə də qonşu mətn yerindən oynamır." },
    glossary: [
      { term: "LCP", def: "Ən böyük görünən elementin yüklənmə vaxtı (hədəf < 2.5s)." },
      { term: "CLS", def: "Səhifə yüklənərkən elementlərin yerindən sürüşməsi (hədəf < 0.1)." }
    ],
    syntax: "<img src=\"foto.webp\" width=\"640\" height=\"360\" loading=\"lazy\" alt=\"Açıq izah\">",
    flags: [
      { flag: "loading='lazy'", desc: "Aşağıdakı şəkilləri yalnız scroll çatanda yükləyir.", example: "loading=\"lazy\"" },
      { flag: "defer", desc: "JS faylını HTML oxunuşunu bloklamadan yükləyir.", example: "<script src='app.js' defer></script>" },
      { flag: "meta description", desc: "Axtarış nəticəsində görünən qısa təsvir.", example: "<meta name='description' content='...'>" }
    ],
    examples: [
      { title: "1. Sürətli HTML head", code: "<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<meta name=\"description\" content=\"Azərbaycan dilində veb dərsləri\">\n<script src=\"js/app.js\" defer></script>", note: "defer HTML renderini gözlətmir." }
    ],
    mistakes: [
      { problem: "Hero (ilk ekran) şəklinə loading='lazy' vermək", solution: "Yalnız ekranın aşağısındakı şəkillər lazy olmalıdır." }
    ],
    task: { title: "Tapşırıq: Bloklamayan script", prompt: "app.js faylını HTML-i bloklamadan yükləyən atributu yaz.", hint: "defer", answer: "<script src=\"app.js\" defer></script>" },
    summary: ["width/height + lazy-load + defer = sürətli sayt.", "DevTools Lighthouse ilə ölç."]
  });
})();
