/* ZERO TO HERO — CSS (Dərs 9–18) */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.WebGuide.sections.push(
  { id: "css-core", title: "3. CSS Əsasları", order: 4, tag: "CSS", description: "CSS qoşulması, selektorlar, rənglər, tipoqrafiya, Box Model, Display və Position." },
  { id: "css-layout", title: "4. CSS Layout & Responsive", order: 5, tag: "CSS", description: "Flexbox, CSS Grid, Media Queries və mobil-öncəlikli dizayn." },
  { id: "css-fx", title: "5. CSS İnteraktivlik", order: 6, tag: "CSS", description: "Dəyişənlər (tema), pseudo-siniflər, transition və keyframe animasiyaları." }
);

(function () {
  var L = window.WebGuide.lessons;
  function add(o) { o.track = "CSS"; L.push(o); }

  add({
    id: 9, sectionId: "css-core", sectionTitle: "3. CSS Əsasları", title: "CSS nədir və necə qoşulur?", readTime: "6 dəq", difficulty: "0-dan",
    goals: ["HTML-ə CSS qoşmağın 3 yolunu (inline, internal, external) biləcəksən.", "Niyə external style.css faylının ən düzgün yol olduğunu anlayacaqsan.", "CSS qaydasının (selektor { xüsusiyyət: dəyər; }) quruluşunu oxuyacaqsan."],
    explanation: [
      "HTML səhifənin skeletini qurduqdan sonra onu gözəlləşdirmək üçün CSS (Cascading Style Sheets) istifadə olunur. Hər CSS qaydası üç hissədən ibarətdir: nəyi dəyişirik (selektor), hansı xüsusiyyəti (property) və nəyə (value).",
      "Ən təmiz üsul bütün CSS-i ayrı style.css faylında yazıb HTML-in <head> hissəsində <link rel=\"stylesheet\" href=\"style.css\"> ilə qoşmaqdır. Beləcə bir faylı dəyişməklə bütün səhifələri yeniləyirsən."
    ],
    analogy: { title: "Həyatdan bənzətmə: Geyim və makiyaj", body: "HTML insanın özüdür; CSS isə geyim, rəng seçimi və üslubdur." },
    glossary: [{ term: "Selektor", def: "Hansı HTML elementinin stilini dəyişdiyimizi göstərən ünvan." }, { term: "Xüsusiyyət (Property)", def: "Dəyişdirilən stil parametri (məs. color, font-size, padding)." }],
    syntax: "/* HTML <head> daxilində */\n<link rel=\"stylesheet\" href=\"style.css\">\n\n/* style.css */\nh1 {\n  color: #22D3C5;\n  font-size: 2rem;\n}",
    flags: [
      { flag: "<link>", desc: "Xarici CSS faylını HTML-ə qoşur.", example: "<link rel=\"stylesheet\" href=\"style.css\">" },
      { flag: "<style>", desc: "HTML daxilində daxili CSS bloku.", example: "<style>p { color: red; }</style>" },
      { flag: "/* ... */", desc: "CSS şərhi (brauzer oxumur).", example: "/* Başlıq rəngi */" }
    ],
    examples: [{ title: "1. İlk CSS qaydası", code: "body { background: #07111F; color: #E8F1FB; }\nh1 { color: #38BDF8; }", note: "Hər qaydanın sonunda nöqtəli vergül (;) qoy." }],
    mistakes: [{ problem: "Nöqtəli vergülü (;) unutmaq", solution: "Hər xüsusiyyət sətrini ; ilə bitir ki, sonrakı sətir pozulmasın." }],
    task: { title: "Tapşırıq: Rəng ver", prompt: "h1 başlığını #22D3C5 rənginə və 2.2rem ölçüsünə gətirən CSS qaydası yaz.", hint: "h1 { color: ...; font-size: ...; }", answer: "h1 { color: #22D3C5; font-size: 2.2rem; }" },
    summary: ["CSS qaydası: selektor { xüsusiyyət: dəyər; }", "Real layihədə external style.css faylı işlət."]
  });

  add({
    id: 10, sectionId: "css-core", sectionTitle: "3. CSS Əsasları", title: "Selektorlar və kaskad", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["Element, .class, #id və A > B selektorlarını ayırd edəcəksən.", "Specificity (üstünlük) sırasını biləcəksən."],
    explanation: ["İki CSS qaydası eyni elementə fərqli rəng verəndə daha güclü (spesifik) olan qalib gəlir: inline > #id > .class > element. Gündəlik kod yazanda .class işlətmək ən təmiz və idarə olunan üsuldur."],
    analogy: { title: "Həyatdan bənzətmə: Qaydalar sırası", body: "Ümumi qayda (hamı) < Sinif qaydası (.qrup) < Şəxsi qayda (#ad)." },
    glossary: [{ term: "Specificity", def: "İki CSS qaydası toqquşanda hansının qalib gələcəyini təyin edən güc balı." }],
    syntax: "p { color: #E8F1FB; }\n.card { padding: 16px; }\n#hero { margin-top: 24px; }\n.card > p { line-height: 1.7; }",
    flags: [
      { flag: ".class", desc: "Təkrar istifadə olunan sinif selektoru.", example: ".btn { ... }" },
      { flag: "#id", desc: "Unikal element (yüksək spesifiklik).", example: "#main { ... }" },
      { flag: "A > B", desc: "Yalnız birbaşa övlad elementi seçir.", example: "ul > li { ... }" }
    ],
    examples: [{ title: "1. İki sinfin birləşməsi", code: ".btn.btn--primary { background: #2496ED; }", note: "Eyni elementdə həm .btn, həm .btn--primary olmalıdır." }],
    mistakes: [{ problem: "Hər problemə !important yazmaq", solution: "Konflikti !important ilə yox, düzgün .class strukturu ilə həll et." }],
    task: { title: "Tapşırıq: Birbaşa övlad", prompt: ".box içindəki yalnız birbaşa h2 elementini seç.", hint: ".box > h2.", answer: ".box > h2 { color: #38BDF8; }" },
    summary: ["Gündəlik CSS-də .class selektorlarına üstünlük ver.", "!important son çarədir."]
  });

  add({
    id: 11, sectionId: "css-core", sectionTitle: "3. CSS Əsasları", title: "Rənglər, tipoqrafiya və vahidlər", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["px, rem, em, % və clamp() fərqini izah edəcəksən.", "WCAG 4.5:1 kontrast və 72ch oxu enini tətbiq edəcəksən."],
    explanation: ["Şrift ölçüləri üçün px yerinə rem işlətmək əlçatanlığı qoruyur. clamp(min, ideal, max) ilə başlıqlar telefon və böyük monitorda özü axıcı böyüyür. Uzun abzasları 72ch enində saxlamaq gözün yorulmasının qarşısını alır."],
    analogy: { title: "Həyatdan bənzətmə: Sabit xətkeş vs elastik lent", body: "px sabit taxta xətkeşdir; rem və clamp() isə ekran ölçüsünə uyğunlaşan elastik lentdir." },
    glossary: [{ term: "Kontrast", def: "Mətn ilə fon arasındakı işıq fərqi (normal mətn üçün min 4.5:1)." }, { term: "rem", def: "Kök html şrift ölçüsünə (adətən 16px) nisbətən ölçü." }],
    syntax: "h1 { font-size: clamp(1.75rem, 1.3rem + 2vw, 2.75rem); }\nbody { font-size: 1rem; line-height: 1.7; }\np { max-width: 72ch; }",
    flags: [
      { flag: "rem", desc: "Kök şriftə nisbətən ölçü.", example: "1.25rem" },
      { flag: "clamp()", desc: "Axıcı min–ideal–max aralığı.", example: "clamp(1rem, 2vw, 1.5rem)" },
      { flag: "ch", desc: "0 simvolunun eni (oxu sütunu üçün).", example: "max-width: 72ch;" }
    ],
    examples: [{ title: "1. Təmiz oxu sütunu", code: "article p { max-width: 72ch; line-height: 1.7; font-size: 1rem; }", note: "Mobildə də, desktopda da rahat oxunur." }],
    mistakes: [{ problem: "Açıq fonda açıq boz mətn yazmaq", solution: "Mətn kontrastını ən azı 4.5:1 saxla." }],
    task: { title: "Tapşırıq: Axıcı başlıq", prompt: "1.2rem–2.2rem arası axıcı h2 yaz.", hint: "clamp(1.2rem, 1rem + 1.2vw, 2.2rem).", answer: "h2 { font-size: clamp(1.2rem, 1rem + 1.2vw, 2.2rem); }" },
    summary: ["Şrift üçün rem, başlıq üçün clamp(), oxu üçün 72ch."]
  });

  add({
    id: 12, sectionId: "css-core", sectionTitle: "3. CSS Əsasları", title: "Box Model (Qutu modeli)", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["content, padding, border və margin qatlarını ayırd edəcəksən.", "box-sizing: border-box qaydasını niyə hər layihədə yazmalı olduğunu biləcəksən."],
    explanation: ["Brauzerdə hər element dördbucaqlı qutudur. Defolt content-box rejimində padding və border elementin enini gözlənilmədən böyüdür. border-box isə width dəyərini sabit saxlayır."],
    analogy: { title: "Həyatdan bənzətmə: Hədiyyə qutusu", body: "Content hədiyyədir, padding içindəki köpük, border qutunun divarı, margin isə qonşu qutu ilə məsafədir." },
    glossary: [{ term: "Padding", def: "Sərhəd ilə məzmun arasındakı daxili boşluq." }, { term: "Margin", def: "Elementin kənarındakı xarici boşluq." }],
    syntax: "*, *::before, *::after { box-sizing: border-box; }\n.box { width: 300px; padding: 16px; border: 2px solid #2496ED; margin: 12px auto; }",
    flags: [
      { flag: "box-sizing", desc: "border-box en hesabını sabitləşdirir.", example: "box-sizing: border-box;" },
      { flag: "padding", desc: "Daxili boşluq.", example: "padding: 16px;" },
      { flag: "margin", desc: "Xarici boşluq (0 auto mərkəzləşdirir).", example: "margin: 0 auto;" }
    ],
    examples: [{ title: "1. Kart qutusu", code: ".card { padding: 20px; border: 1px solid #24405F; border-radius: 12px; }", note: "border-box sayəsində daşmır." }],
    mistakes: [{ problem: "width: 100% + padding verib üfüqi scroll almaq", solution: "Qlobal box-sizing: border-box yaz." }],
    task: { title: "Tapşırıq: Mərkəzi konteyner", prompt: "max-width: 960px və margin: 0 auto olan konteyner yaz.", hint: ".container { ... }", answer: ".container { max-width: 960px; margin: 0 auto; padding: 0 16px; }" },
    summary: ["Həmişə *, *::before, *::after { box-sizing: border-box; } ilə başla."],
    sandbox: { html: "<div class=\"box\">Box Model qutusu<br><small>padding: 24px, border: 4px, margin: 20px</small></div>", css: "body { background: #07111f; color: #e8f1fb; font-family: system-ui, sans-serif; padding: 16px; }\n.box { box-sizing: border-box; max-width: 320px; margin: 20px auto; padding: 24px; border: 4px solid #22d3c5; border-radius: 12px; background: #162a45; text-align: center; }", js: "console.log('border-box aktivdir!');" }
  });

  add({
    id: 13, sectionId: "css-core", sectionTitle: "3. CSS Əsasları", title: "Display və Position", readTime: "6 dəq", difficulty: "Orta",
    goals: ["block, inline, inline-block və none fərqini biləcəksən.", "relative, absolute, fixed və sticky mövqelərini seçəcəksən."],
    explanation: ["block element yeni sətirdən başlayır (div, p, h1); inline isə sətrin içində axır (span, a, strong). sticky element scroll zamanı yuxarıya yapışır; fixed isə ekrana sabit bağlanır."],
    analogy: { title: "Həyatdan bənzətmə: Əlfəcin və stiker", body: "sticky vərəqə yapışan əlfəcindir; fixed isə monitorun şüşəsinə yapışan stikerdir." },
    glossary: [{ term: "z-index", def: "Üst-üstə düşən elementlərdə hansının üstə çıxacağını təyin edən rəqəm." }],
    syntax: "header { position: sticky; top: 0; z-index: 100; }\n.parent { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; }",
    flags: [
      { flag: "relative", desc: "absolute övladlar üçün istinad nöqtəsi.", example: "position: relative;" },
      { flag: "absolute", desc: "Ən yaxın positioned valideynə görə yerləşir.", example: "top: 8px; right: 8px;" },
      { flag: "sticky", desc: "Scroll çatanda yapışıb qalır.", example: "position: sticky; top: 0;" }
    ],
    examples: [{ title: "1. Kart küncündə nişan", code: ".card { position: relative; }\n.badge { position: absolute; top: 10px; right: 10px; }", note: "Valideyndə relative mütləqdir." }],
    mistakes: [{ problem: "sticky-nin valideynində overflow: hidden olması", solution: "sticky işləmirsə valideyndəki overflow: hidden-i yoxla." }],
    task: { title: "Tapşırıq: Sabit alt naviqasiya", prompt: "Ekranın aşağısına yapışan fixed naviqasiya yaz.", hint: "position: fixed; bottom: 0; left: 0; right: 0;", answer: ".bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; z-index: 110; }" },
    summary: ["absolute valideynində relative tələb edir.", "z-index yalnız positioned elementdə işləyir."]
  });

  add({
    id: 14, sectionId: "css-layout", sectionTitle: "4. CSS Layout & Responsive", title: "Flexbox — rahat düzülüş", readTime: "7 dəq", difficulty: "Orta",
    goals: ["Menyu, düymə sırası və mərkəzləşdirməni Flexbox ilə quracaqsan.", "flex-wrap: wrap, gap və min-width: 0 qaydasını tətbiq edəcəksən."],
    explanation: ["Flexbox bir ölçülü (ya sətir, ya sütun) düzülüşlər üçün möhtəşəm vasitədir. Sadəcə valideynə display: flex yazırsan, övladlar dərhal yan-yana düzülür. justify-content üfüqi, align-items isə şaquli hizalanmanı idarə edir."],
    analogy: { title: "Həyatdan bənzətmə: Rəfdə kitab düzmək", body: "Kitabları bir sıraya qoyub aralığına bərabər məsafə (gap) vermək Flexbox-dur." },
    glossary: [{ term: "gap", def: "Elementlər arasında kənarlara dəymədən verilən təmiz boşluq." }],
    syntax: ".bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }\n.bar > * { min-width: 0; }",
    flags: [
      { flag: "justify-content", desc: "Əsas ox üzrə düzülüş.", example: "space-between / center" },
      { flag: "align-items", desc: "Çarpaz ox üzrə düzülüş.", example: "center / stretch" },
      { flag: "flex-wrap", desc: "Sığmayanda alt sətrə keçir.", example: "flex-wrap: wrap;" }
    ],
    examples: [{ title: "1. Mükəmməl mərkəz", code: ".center { display: flex; align-items: center; justify-content: center; min-height: 200px; }", note: "3 sətirdə həm üfüqi, həm şaquli mərkəz." }],
    mistakes: [{ problem: "320px-də flex övladının ekranı daşdırması", solution: "Flex uşaqlarına min-width: 0; və valideynə flex-wrap: wrap; ver." }],
    task: { title: "Tapşırıq: Responsive header", prompt: "Loqo solda, 3 link sağda, 12px boşluqlu flex header yaz.", hint: "justify-content: space-between.", answer: "header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }" },
    summary: ["Flexbox 1D düzülüş üçündür.", "Mobildə wrap və min-width: 0 unutma."],
    sandbox: { html: "<nav class=\"bar\">\n  <strong>Brend</strong>\n  <div class=\"links\"><a href=\"#\">Ana</a><a href=\"#\">Dərslər</a><a href=\"#\">Əlaqə</a></div>\n</nav>", css: "body { margin: 0; font-family: system-ui, sans-serif; background: #0f1e33; }\n.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 20px; background: #07111f; color: #e8f1fb; border-bottom: 1px solid #24405f; }\n.links { display: flex; gap: 14px; }\na { color: #7dd3fc; text-decoration: none; font-weight: 600; }", js: "console.log('Flexbox menyu işləyir!');" }
  });

  add({
    id: 15, sectionId: "css-layout", sectionTitle: "4. CSS Layout & Responsive", title: "CSS Grid — kart şəbəkələri", readTime: "7 dəq", difficulty: "Orta",
    goals: ["İki ölçülü (sətir + sütun) kart şəbəkələri quracaqsan.", "minmax(0, 1fr) və auto-fit istifadə edəcəksən."],
    explanation: ["Flexbox bir sıra üçündür, CSS Grid isə bütöv cədvəlvari layout üçündür. repeat(auto-fit, minmax(min(220px, 100%), 1fr)) ilə kartlar media query olmadan özü 1, 2, 3, 4 sütuna bölünür."],
    analogy: { title: "Həyatdan bənzətmə: Şahmat taxtası", body: "Sətirləri və sütunları eyni anda idarə edən dəqiq tor." },
    glossary: [{ term: "fr", def: "Grid-də sərbəst boş sahənin pay vahidi." }],
    syntax: ".grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); }",
    flags: [
      { flag: "minmax(0, 1fr)", desc: "Daşmanın qarşısını alan sütun.", example: "repeat(2, minmax(0, 1fr))" },
      { flag: "auto-fit", desc: "Sütun sayını avtomatik tənzimləyir.", example: "auto-fit" }
    ],
    examples: [{ title: "1. 3 sütunlu desktop səhifə", code: ".shell { display: grid; grid-template-columns: 260px minmax(0, 1fr) 220px; gap: 24px; }", note: "Orta sütun daşmadan elastik qalır." }],
    mistakes: [{ problem: "repeat(3, 1fr) ilə mobildə overflow", solution: "1fr əvəzinə minmax(0, 1fr) yaz." }],
    task: { title: "Tapşırıq: 2 sütunlu grid", prompt: "2 bərabər, 16px boşluqlu və daşmayan grid yaz.", hint: "repeat(2, minmax(0, 1fr)).", answer: ".g2 { display: grid; gap: 16px; grid-template-columns: repeat(2, minmax(0, 1fr)); }" },
    summary: ["Grid 2D layout üçündür.", "Həmişə minmax(0, 1fr) istifadə et."],
    sandbox: { html: "<div class=\"grid\">\n  <div class=\"card\">Kart 1</div><div class=\"card\">Kart 2</div>\n  <div class=\"card\">Kart 3</div><div class=\"card\">Kart 4</div>\n</div>", css: "body { font-family: system-ui, sans-serif; padding: 16px; background: #07111f; color: #e8f1fb; }\n.grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr)); }\n.card { background: #162a45; border: 1px solid #304a69; border-radius: 10px; padding: 20px; text-align: center; font-weight: 700; }", js: "console.log('Responsive grid hazırdır!');" }
  });

  add({
    id: 16, sectionId: "css-layout", sectionTitle: "4. CSS Layout & Responsive", title: "Media Queries və Mobile-First", readTime: "6 dəq", difficulty: "Orta",
    goals: ["min-width ilə mobile-first dizayn yazacaqsan.", "320px → 1366px arası sıfır overflow əldə edəcəksən."],
    explanation: ["Əvvəl telefon (1 sütun) stilini yaz, sonra @media (min-width: 768px) və 1200px ilə planşet və desktop üçün genişləndir. Bu daha az, daha sürətli və bugsız CSS deməkdir."],
    analogy: { title: "Həyatdan bənzətmə: Açılan masa", body: "Kiçik masa hazır gəlir; qonaq çoxalanda (min-width) yanlarını açıb böyüdürsən." },
    glossary: [{ term: "Breakpoint", def: "Düzülüşün dəyişdiyi ekran eni (məs. 600px, 900px, 1200px)." }],
    syntax: ".grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }\n@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }",
    flags: [
      { flag: "min-width", desc: "Böyük ekranlar üçün şərt.", example: "@media (min-width: 900px)" },
      { flag: "hover: hover", desc: "Hover-i yalnız siçanlı cihazlara verir.", example: "@media (hover: hover)" },
      { flag: "100dvh", desc: "Mobil dinamik viewport hündürlüyü.", example: "min-height: 100dvh;" }
    ],
    examples: [{ title: "1. Təhlükəsiz hover", code: "@media (hover: hover) { .card:hover { transform: translateY(-3px); } }", note: "Mobil toxunuşda ilişmir." }],
    mistakes: [{ problem: "100vh işlədib mobildə kəsilmə almaq", solution: "100dvh işlət." }],
    task: { title: "Tapşırıq: Breakpoint", prompt: "Mobil 1 sütun, 1024px+ 3 sütun Grid yaz.", hint: "@media (min-width: 1024px).", answer: ".g { display: grid; grid-template-columns: minmax(0,1fr); }\n@media (min-width: 1024px) { .g { grid-template-columns: repeat(3, minmax(0,1fr)); } }" },
    summary: ["Mobile-first: əsas mobil, min-width ilə desktop."]
  });

  add({
    id: 17, sectionId: "css-fx", sectionTitle: "5. CSS İnteraktivlik", title: "CSS dəyişənləri və Dark/Light tema", readTime: "6 dəq", difficulty: "Orta",
    goals: [":root tokenləri ilə bütün sayt rənglərini idarə edəcəksən.", "data-theme=\"light\" və :focus-visible yazacaqsan."],
    explanation: ["CSS dəyişənləri (--bg, --text, --primary) saytın palitrasını tək yerdə saxlayır. Tema dəyişəndə yalnız kök atribut (data-theme) yenilənir və bütün kartlar, düymələr anında rəngini dəyişir."],
    analogy: { title: "Həyatdan bənzətmə: Əsas elektrik şiti", body: "Tək açarla bütün evin işıq rəngini dəyişmək kimidir." },
    glossary: [{ term: "Design Token", def: "Təkrar istifadə olunan rəng, boşluq, radius dəyişəni." }],
    syntax: ":root { --bg: #07111F; --text: #E8F1FB; }\n[data-theme=\"light\"] { --bg: #F5F9FD; --text: #0D1B2A; }\nbody { background: var(--bg); color: var(--text); }",
    flags: [
      { flag: ":root", desc: "Sənədin kök elementində token elanı.", example: "--primary: #2496ED;" },
      { flag: "var()", desc: "Dəyişəni oxuyur.", example: "color: var(--text);" },
      { flag: ":focus-visible", desc: "Klaviatura fokus çərçivəsi.", example: "outline: 3px solid var(--accent);" }
    ],
    examples: [{ title: "1. Fokus çərçivəsi", code: ":focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }", note: "Klaviatura istifadəçiləri üçün həyatidir." }],
    mistakes: [{ problem: "outline: none yazıb fokus çərçivəsini silmək", solution: "Həmişə aydın :focus-visible saxla." }],
    task: { title: "Tapşırıq: Token yarat", prompt: ":root altında --accent: #22D3C5 elan edib .btn-ə border kimi tətbiq et.", hint: "var(--accent).", answer: ":root { --accent: #22D3C5; }\n.btn { border: 2px solid var(--accent); }" },
    summary: ["Tokenlər Dark/Light temanı asanlaşdırır."]
  });

  add({
    id: 18, sectionId: "css-fx", sectionTitle: "5. CSS İnteraktivlik", title: "Transition və Animasiyalar", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Yalnız transform və opacity animasiya etməyi biləcəksən.", "@keyframes və prefers-reduced-motion dəstəyi yazacaqsan."],
    explanation: ["width/height/top animasiyası brauzeri yorur. transform və opacity isə GPU üzərində 60fps axıcı işləyir. Həssas istifadəçilər üçün @media (prefers-reduced-motion: reduce) yazmaq mütləqdir."],
    analogy: { title: "Həyatdan bənzətmə: Şəkli sürüşdürmək", body: "Rəsmi sürüşdürmək (transform) asandır; divarı yenidən tikmək (width) yavaşdır." },
    glossary: [{ term: "GPU Acceleration", def: "Animasiyanın qrafik kartda axıcı icra olunması." }],
    syntax: ".card { transition: transform 200ms cubic-bezier(.2,.8,.2,1); }\n@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }\n@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }",
    flags: [
      { flag: "transition", desc: "Yumşaq vəziyyət keçidi.", example: "transition: transform 200ms ease;" },
      { flag: "@keyframes", desc: "Çoxaddımlı animasiya.", example: "@keyframes pulse { ... }" },
      { flag: "reduced-motion", desc: "Animasiyanı dayandırır.", example: "@media (prefers-reduced-motion: reduce)" }
    ],
    examples: [{ title: "1. Yumşaq düymə effekti", code: ".btn:active { transform: scale(0.97); }", note: "Klik hissini gücləndirir." }],
    mistakes: [{ problem: "prefers-reduced-motion unutmaq", solution: "Hər davamlı animasiyanı reduced-motion-da söndür." }],
    task: { title: "Tapşırıq: Fade animasiyası", prompt: "opacity 0 → 1 fadeIn @keyframes yaz.", hint: "from { opacity: 0; } to { opacity: 1; }", answer: "@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }" },
    summary: ["Axıcı animasiya = transform + opacity.", "prefers-reduced-motion həmişə olmalıdır."]
  });
})();
