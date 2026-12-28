/* CSS Bölmələri — Dərs 7–15 */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.WebGuide.sections.push(
  { id: "css-core", title: "CSS Əsasları", order: 3, tag: "CSS", description: "Selektorlar, kaskad, rənglər, tipoqrafiya, Box Model, Display və Position." },
  { id: "css-layout", title: "CSS Layout və Responsive", order: 4, tag: "CSS", description: "Flexbox, CSS Grid, Media Queries və mobil-öncəlikli dizayn." },
  { id: "css-fx", title: "CSS İnteraktivlik", order: 5, tag: "CSS", description: "CSS dəyişənləri, pseudo-siniflər, transition və keyframe animasiyaları." }
);

(function () {
  var L = window.WebGuide.lessons;
  function add(id, sectionId, sectionTitle, title, time, diff, goals, explain, analogy, syntax, flags, ex, mistakes, task, summary) {
    L.push({ id: id, sectionId: sectionId, sectionTitle: sectionTitle, track: "CSS", title: title, readTime: time, difficulty: diff, goals: goals, explanation: explain, analogy: analogy, syntax: syntax, flags: flags, examples: ex, mistakes: mistakes, task: task, summary: summary });
  }

  add(7, "css-core", "CSS Əsasları", "Selektorlar və kaskad", "6 dəq", "Başlanğıc",
    ["Element, .class, #id və atribut selektorlarını ayırd edəcəksən.", "Specificity (üstünlük) qaydasını anlayacaqsan."],
    ["CSS qaydaları üst-üstə düşəndə daha spesifik (güclü) selektor qalib gəlir: inline > #id > .class > element. Kod yazarkən əsasən .class işlətmək ən təmiz üsuldur."],
    { title: "Həyatdan bənzətmə: Qaydalar iyerarxiyası", body: "Ümumi qayda (element) \"hamı forma geyinsin\" deyir; sinif qaydası (.vip) daha güclüdür; konkret şəxs (#eli) ən güclüdür." },
    "p { color: #E8F1FB; }\n.card { padding: 16px; }\n#hero { margin-top: 24px; }\n.card > h2 { font-size: 1.4rem; }",
    [{ flag: ".class", desc: "Təkrar istifadə olunan stil sinfi.", example: ".btn { ... }" }, { flag: "#id", desc: "Unikal element (spesifikliyi çox yüksəkdir).", example: "#header { ... }" }, { flag: "A > B", desc: "Yalnız birbaşa övlad elementi seçir.", example: "ul > li { ... }" }],
    [{ title: "Çoxlu sinif birləşdirmə", code: ".btn.btn--primary { background: #2496ED; }", note: "Arasında boşluq yoxdursa eyni elementdə hər iki sinfi axtarır." }],
    [{ problem: "Hər konfliktə !important yazmaq", solution: "!important saxlamağı çətinləşdirir; düzgün sinif strukturu və aşağı spesifiklik seç." }],
    { title: "Praktik tapşırıq", prompt: ".card içindəki birbaşa p teqlərini seçən qayda yaz.", hint: ".card > p.", answer: ".card > p { line-height: 1.6; }" },
    ["Gündəlik işdə .class selektorlarına üstünlük ver.", "!important son çarədir."]
  );

  add(8, "css-core", "CSS Əsasları", "Rənglər, tipoqrafiya və vahidlər", "6 dəq", "Başlanğıc",
    ["px, rem, em, % və clamp() fərqini izah edəcəksən.", "Kontrast (WCAG 4.5:1) və line-height oxunaqlılığını qoruyacaqsan."],
    ["Şrift ölçüləri üçün rem işlətmək brauzer zoom/əlçatanlıq ayarlarına hörmət edir. clamp(min, ideal, max) ilə media query yazmadan axıcı başlıqlar qurmaq olur."],
    { title: "Həyatdan bənzətmə: Rezin ölçü lenti", body: "px sabit taxta xətkeşdir; rem və clamp() isə ekran ölçüsünə görə uyğunlaşan elastik lentdir." },
    "h1 { font-size: clamp(1.75rem, 1.3rem + 2vw, 2.75rem); }\nbody { font-size: 1rem; line-height: 1.7; max-width: 72ch; }",
    [{ flag: "rem", desc: "Kök (html) şrift ölçüsünə nisbətən ölçü.", example: "1.5rem" }, { flag: "clamp()", desc: "Minimum, ideal və maksimum aralığı.", example: "clamp(1rem, 2vw, 1.5rem)" }, { flag: "ch", desc: "0 simvolunun eni (oxu sütunu üçün ideal).", example: "max-width: 72ch;" }],
    [{ title: "Təmiz oxu bloku", code: "article p {\n  max-width: 72ch;\n  line-height: 1.7;\n}", note: "Göz yorulmadan oxunur." }],
    [{ problem: "Açıq fonda açıq boz mətn yazmaq", solution: "Əsas mətn üçün ən azı 4.5:1 kontrast nisbətini qoru." }],
    { title: "Praktik tapşırıq", prompt: "1.2rem–2rem arası axıcı h2 və 1.65 sətir hündürlüyü yaz.", hint: "clamp(1.2rem, 1rem + 1vw, 2rem).", answer: "h2 { font-size: clamp(1.2rem, 1rem + 1vw, 2rem); line-height: 1.65; }" },
    ["Şrift üçün rem, başlıqlar üçün clamp(), oxu eni üçün 72ch ideal seçimdir."]
  );

  add(9, "css-core", "CSS Əsasları", "Box Model", "6 dəq", "Başlanğıc",
    ["content, padding, border və margin qatlarını fərqləndirəcəksən.", "box-sizing: border-box qaydasının niyə vacib olduğunu biləcəksən."],
    ["Hər HTML elementi dördbucaqlı qutudur. Defolt content-box rejimində padding və border elementin ümumi enini artırır; border-box isə width dəyərini dəyişməz saxlayır."],
    { title: "Həyatdan bənzətmə: Hədiyyə qutusu", body: "Content hədiyyədir, padding içindəki köpükdür, border qutunun divarıdır, margin isə qonşu qutu ilə məsafədir." },
    "*, *::before, *::after { box-sizing: border-box; }\n.box { width: 300px; padding: 16px; border: 2px solid #2496ED; margin: 12px; }",
    [{ flag: "padding", desc: "Daxili boşluq (sərhəd ilə məzmun arası).", example: "padding: 16px;" }, { flag: "margin", desc: "Xarici boşluq (digər elementlərlə məsafə).", example: "margin: 0 auto;" }, { flag: "border-box", desc: "padding və border-i width içinə daxil edir.", example: "box-sizing: border-box;" }],
    [{ title: "Bloku mərkəzləşdirmək", code: ".container { max-width: 1100px; margin: 0 auto; }", note: "Soldan və sağdan bərabər boşluq verir." }],
    [{ problem: "box-sizing: border-box yazmadan width: 100% + padding verib üfüqi scroll almaq", solution: "CSS-in əvvəlində qlobal *, *::before, *::after { box-sizing: border-box; } yaz." }],
    { title: "Praktik tapşırıq", prompt: "20px daxili boşluqlu, 1px sərhədli və border-box kart sinfi yaz.", hint: "box-sizing: border-box; padding: 20px; border: 1px solid ...;", answer: ".card { box-sizing: border-box; padding: 20px; border: 1px solid #24405F; border-radius: 12px; }" },
    ["border-box hesablamanı proqnozlaşdırılan edir.", "padding daxili, margin xarici boşluqdur."]
  );

  add(10, "css-core", "CSS Əsasları", "Display və Position", "6 dəq", "Orta",
    ["block, inline, inline-block və none fərqini izah edəcəksən.", "static, relative, absolute, fixed və sticky mövqelərini seçəcəksən."],
    ["sticky element scroll zamanı müəyyən nöqtəyə çatanda ekranda qalır (header üçün ideal). absolute isə ən yaxın positioned (relative) valideynə görə yerləşir."],
    { title: "Həyatdan bənzətmə: Qeyd kağızı", body: "sticky kitab vərəqinə yapışan əlfəcindir, fixed isə monitorun şüşəsinə yapışan sabit etiketdir." },
    ".header { position: sticky; top: 0; z-index: 100; }\n.parent { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; }",
    [{ flag: "relative", desc: "Övlad absolute elementlər üçün istinad nöqtəsi olur.", example: "position: relative;" }, { flag: "fixed", desc: "Viewport-a (ekrana) sabit bağlanır.", example: "position: fixed; bottom: 0;" }, { flag: "sticky", desc: "Scroll zamanı top dəyərinə çatanda yapışır.", example: "position: sticky; top: 0;" }],
    [{ title: "Mütləq mövqeli nişan", code: ".card { position: relative; }\n.card .tag { position: absolute; top: 12px; right: 12px; }", note: "Valideyndə relative olmasa nişan bütün səhifəyə görə qaçar." }],
    [{ problem: "sticky işləməyəndə valideynin overflow: hidden olduğunu unutmaq", solution: "sticky-nin valideynlərində overflow: hidden yerinə overflow: visible saxla." }],
    { title: "Praktik tapşırıq", prompt: "Yuxarıya yapışan header və z-index: 100 yaz.", hint: "position: sticky; top: 0; z-index: 100;", answer: "header { position: sticky; top: 0; z-index: 100; }" },
    ["absolute valideynində relative tələb edir.", "z-index yalnız positioned elementlərdə işləyir."]
  );

  add(11, "css-layout", "CSS Layout və Responsive", "Flexbox", "7 dəq", "Orta",
    ["Bir ölçülü (sətir və ya sütun) düzülüşləri Flexbox ilə quracaqsan.", "justify-content, align-items, gap və flex-wrap istifadə edəcəksən.", "Flex uşaqlarında min-width: 0 qaydasını biləcəksən."],
    ["Flexbox naviqasiya çubuğu, düymə sırası və mərkəzləşdirmə üçün ən güclü vasitədir. flex-wrap: wrap kiçik ekranlarda daşmanın qarşısını alır."],
    { title: "Həyatdan bənzətmə: Rəfdə kitab düzmək", body: "Kitabları bir sıraya qoyub aralığına bərabər məsafə (gap) vermək və ya rəfin ortasına yığmaq (justify-content: center) Flexbox-dur." },
    ".row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }\n.row > * { min-width: 0; }",
    [{ flag: "justify-content", desc: "Əsas ox üzrə düzülüş.", example: "justify-content: space-between;" }, { flag: "align-items", desc: "Çarpaz ox üzrə düzülüş.", example: "align-items: center;" }, { flag: "gap", desc: "Elementlər arası boşluq.", example: "gap: 12px;" }],
    [{ title: "Mükəmməl mərkəzləşdirmə", code: ".center { display: flex; align-items: center; justify-content: center; min-height: 200px; }", note: "Həm üfüqi, həm şaquli mərkəz." }],
    [{ problem: "Uzun söz flex item-i 320px ekrandan daşdırır", solution: "Flex övladına min-width: 0; və flex-wrap: wrap; ver." }],
    { title: "Praktik tapşırıq", prompt: "Sol və sağ tərəfə yayılmış, 12px gap-li header flex qaydası yaz.", hint: "justify-content: space-between; align-items: center;", answer: ".bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }" },
    ["Flexbox 1D düzülüş üçündür.", "Mobildə flex-wrap: wrap və min-width: 0 unutma."]
  );

  add(12, "css-layout", "CSS Layout və Responsive", "CSS Grid", "7 dəq", "Orta",
    ["İki ölçülü (sətir + sütun) kart şəbəkələri quracaqsan.", "repeat(), auto-fit və minmax(0, 1fr) birləşməsini yazacaqsan."],
    ["CSS Grid bütöv səhifə layout-u və kart şəbəkələri üçün idealdır. minmax(0, 1fr) sütunun içindəki uzun kod/mətnin səhifəni daşdırmasının qarşısını alır."],
    { title: "Həyatdan bənzətmə: Şahmat taxtası", body: "Flexbox bir sıraya düzür; Grid isə həm sətirləri, həm sütunları eyni anda idarə edir." },
    ".cards {\n  display: grid;\n  gap: 16px;\n  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));\n}",
    [{ flag: "fr", desc: "Qalan boş sahənin pay vahidi.", example: "1fr 2fr" }, { flag: "minmax(0, 1fr)", desc: "Grid daşmasını önləyən təhlükəsiz sütun.", example: "repeat(3, minmax(0, 1fr))" }, { flag: "auto-fit", desc: "Ekran eninə görə sütun sayını avtomatik tənzimləyir.", example: "auto-fit" }],
    [{ title: "3 sütunlu desktop səhifə", code: ".shell { display: grid; grid-template-columns: 280px minmax(0, 1fr) 240px; gap: 24px; }", note: "Orta sütun daşmadan elastik qalır." }],
    [{ problem: "grid-template-columns: repeat(3, 1fr) ilə 320px-də overflow", solution: "1fr əvəzinə minmax(0, 1fr) yaz." }],
    { title: "Praktik tapşırıq", prompt: "2 bərabər, daşmayan sütunlu Grid sinfi yaz.", hint: "repeat(2, minmax(0, 1fr)).", answer: ".grid-2 { display: grid; gap: 16px; grid-template-columns: repeat(2, minmax(0, 1fr)); }" },
    ["Grid 2D layout üçündür.", "Həmişə minmax(0, 1fr) istifadə et."]
  );

  add(13, "css-layout", "CSS Layout və Responsive", "Media Queries və Mobile-First", "6 dəq", "Orta",
    ["min-width ilə mobile-first media query yazacaqsan.", "320px → 1366px arası daşmasız dizayn quracaqsan."],
    ["Mobile-first yanaşmada əsas CSS kiçik ekran (1 sütun) üçün yazılır, böyük ekranlarda @media (min-width: ...) ilə sütunlar artırılır."],
    { title: "Həyatdan bənzətmə: Modul masa", body: "Kiçik stol hazır gəlir; qonaq gələndə (min-width) əlavə hissələr qoşub böyüdürsən." },
    ".grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }\n@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }",
    [{ flag: "min-width", desc: "Müəyyən en və ondan böyük ekranlar.", example: "@media (min-width: 768px)" }, { flag: "hover: hover", desc: "Hover effektini yalnız siçanlı cihazlara verir.", example: "@media (hover: hover)" }],
    [{ title: "Təhlükəsiz hover effekti", code: "@media (hover: hover) {\n  .card:hover { transform: translateY(-3px); }\n}", note: "Telefonlarda ilişmiş hover yaratmır." }],
    [{ problem: "Həddindən artıq max-width yazıb əsas stili desktop-a bağlamaq", solution: "Əsas stili mobilə yaz, yuxarıya doğru min-width ilə genişləndir." }],
    { title: "Praktik tapşırıq", prompt: "Mobil 1 sütun, 900px+ 3 sütun Grid yaz.", hint: "@media (min-width: 900px).", answer: ".g { display: grid; grid-template-columns: minmax(0,1fr); }\n@media (min-width: 900px) { .g { grid-template-columns: repeat(3, minmax(0,1fr)); } }" },
    ["Mobile-first daha az və təmiz CSS deməkdir.", "hover effektlərini @media (hover: hover) içinə al."]
  );

  add(14, "css-fx", "CSS İnteraktivlik", "CSS dəyişənləri və pseudo-siniflər", "6 dəq", "Orta",
    [":root altında rəng tokenləri yaradacaqsan.", "data-theme=\"light\" ilə Dark/Light tema dəyişəcəksən.", ":hover, :focus-visible və :active vəziyyətlərini stil verəcəksən."],
    ["CSS Custom Properties (--primary, --bg) tək yerdə rəngi dəyişməklə bütün saytı yeniləməyə imkan verir. Dark/Light tema buna əsaslanır."],
    { title: "Həyatdan bənzətmə: İşıq tənzimləyicisi", body: "Hər lampanı ayrı dəyişmək yerinə əsas şitdən (--bg, --text) bütün evin işığını dəyişirsən." },
    ":root { --bg: #07111F; --text: #E8F1FB; }\n[data-theme=\"light\"] { --bg: #F5F9FD; --text: #0D1B2A; }\nbody { background: var(--bg); color: var(--text); }",
    [{ flag: "--ad", desc: "CSS dəyişən elan etmə.", example: "--primary: #2496ED;" }, { flag: "var(--ad)", desc: "Dəyişəni oxumaq.", example: "color: var(--primary);" }, { flag: ":focus-visible", desc: "Klaviatura fokus çərçivəsi.", example: ":focus-visible { outline: 3px solid var(--accent); }" }],
    [{ title: "Əlçatan fokus halqası", code: ":focus-visible { outline: 3px solid #22D3C5; outline-offset: 2px; }", note: "Klaviatura istifadəçiləri üçün vacibdir." }],
    [{ problem: "outline: none yazıb əvəzinə heç bir fokus göstərməmək", solution: "Həmişə aydın :focus-visible çərçivəsi saxla." }],
    { title: "Praktik tapşırıq", prompt: ":root üçün --accent dəyişəni və .btn üçün :focus-visible yaz.", hint: "var(--accent).", answer: ":root { --accent: #22D3C5; }\n.btn:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }" },
    ["CSS dəyişənləri tema dəyişimini sadələşdirir.", "Klaviatura üçün :focus-visible vacibdir."]
  );

  add(15, "css-fx", "CSS İnteraktivlik", "Transition və Animation", "6 dəq", "Orta",
    ["Yalnız transform və opacity animasiya etməyin performans faydasını biləcəksən.", "@keyframes və prefers-reduced-motion dəstəyini yazacaqsan."],
    ["width/height/top animasiyası brauzeri yenidən layout hesablamağa məcbur edir. transform və opacity isə GPU üzərində axıcı (60fps) işləyir."],
    { title: "Həyatdan bənzətmə: Qapı və divar", body: "Rəsmi sürüşdürmək (transform) asandır; bütün divarı yenidən tikmək (width/height) yavaşdır." },
    ".card { transition: transform 200ms cubic-bezier(.2,.8,.2,1); }\n@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }\n@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }",
    [{ flag: "transition", desc: "İki vəziyyət arası yumşaq keçid.", example: "transition: transform 200ms ease;" }, { flag: "@keyframes", desc: "Çoxaddımlı animasiya ssenarisi.", example: "@keyframes fadeIn { ... }" }, { flag: "reduced-motion", desc: "Həssas istifadəçilər üçün animasiyanı dayandırır.", example: "@media (prefers-reduced-motion: reduce)" }],
    [{ title: "Yüngül fırlanma spinneri", code: "@keyframes spin { to { transform: rotate(360deg); } }", note: "Yalnız transform işlədir." }],
    [{ problem: "prefers-reduced-motion qaydasını unutmaq", solution: "Bütün davamlı animasiyaları reduced-motion altında dayandır." }],
    { title: "Praktik tapşırıq", prompt: "0→1 opacity fadeIn keyframe və reduced-motion qaydası yaz.", hint: "@keyframes fadeIn.", answer: "@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }\n@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }" },
    ["GPU üçün transform və opacity seç.", "Həmişə prefers-reduced-motion dəstəklə."]
  );
})();
