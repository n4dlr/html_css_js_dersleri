/* ZERO TO HERO — HTML & Başlanğıc (Dərs 1–8) */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.WebGuide.sections.push(
  { id: "start", title: "0. Sıfırdan Başlanğıc", order: 1, tag: "HTML", description: "Heç təcrübəsi olmayanlar üçün: veb necə işləyir, kod yazmaq nədir və ilk fayl." },
  { id: "html-core", title: "1. HTML Əsasları", order: 2, tag: "HTML", description: "Sənəd strukturu, mətn, siyahılar, linklər, şəkillər və semantik teqlər." },
  { id: "html-forms", title: "2. HTML Formalar və Media", order: 3, tag: "HTML", description: "Formalar, input növləri, cədvəllər, audio, video və SVG qrafika." }
);

(function () {
  var L = window.WebGuide.lessons;
  function add(o) { o.track = o.track || "HTML"; L.push(o); }

  add({
    id: 1, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "Veb sayt necə işləyir?", readTime: "6 dəq", difficulty: "0-dan",
    goals: ["Brauzer, server və fayl arasındakı əlaqəni sadə dildə başa düşəcəksən.", "HTML, CSS və JavaScript-in ayrı-ayrı rolunu qarışdırmayacaqsan.", "Kod yazmağın əslində sadə mətn faylı yaratmaq olduğunu görəcəksən."],
    explanation: [
      "Telefon və ya kompüterdə bir sayta girəndə əslində sehr baş vermir. Brauzerin (Chrome, Firefox, Safari) uzaqdakı bir kompüterdən (server) adi mətn faylları istəyir və həmin faylları ekranda gözəl səhifə kimi çəkir.",
      "Bu mətn faylları üç əsas dildən ibarətdir: HTML səhifənin skeletini və məzmununu qurur (başlıq, mətn, şəkil, düymə). CSS ona rəng, şrift və düzülüş verir. JavaScript isə səhifəni canlı və ağıllı edir (klik, forma, animasiya, yaddaş).",
      "Ən gözəl xəbər: başlamaq üçün heç bir bahalı proqram və ya server lazım deyil! Öz kompüterində bir index.html faylı yaradıb iki dəfə klikləsən, dərhal ilk veb səhifəni görmüş olacaqsan."
    ],
    analogy: { title: "Həyatdan bənzətmə: Ev tikintisi", body: "HTML evin divarları, qapısı və otaqlarıdır. CSS divar boyası, pərdə və mebeldir. JavaScript isə işıq açarları, domofon və liftdir — yəni hərəkət və reaksiya." },
    glossary: [
      { term: "Brauzer", def: "Veb səhifələri oxuyub ekranda göstərən proqram (Chrome, Firefox, Safari)." },
      { term: "Server", def: "Sayt fayllarını saxlayıb istəyənlərə göndərən daim açıq kompüter." },
      { term: "Kod", def: "Kompüterin başa düşdüyü aydın, yazılı təlimatlar." }
    ],
    syntax: "<!-- HTML: Məzmun -->\n<h1>Salam, Dünya!</h1>\n\n/* CSS: Görünüş */\nh1 { color: #22d3c5; }\n\n// JS: Davranış\nconsole.log('Səhifə açıldı!');",
    flags: [
      { flag: "HTML", desc: "Struktur və məzmun dili (başlıq, mətn, şəkil, link).", example: "<h1>Başlıq</h1>" },
      { flag: "CSS", desc: "Rəng, şrift, boşluq və responsive düzülüş dili.", example: "h1 { color: blue; }" },
      { flag: "JavaScript", desc: "İnteraktivlik, məntiq və hadisələr (klik, forma).", example: "btn.onclick = ..." },
      { flag: "index.html", desc: "Saytın əsas (giriş) faylının standart adı.", example: "index.html" }
    ],
    examples: [
      { title: "1. Sənin ilk canlı veb kartın", code: "<div class=\"card\">\n  <h1>Salam!</h1>\n  <p>Bu mənim ilk veb səhifəmdir.</p>\n  <button id=\"b\">Mənə bas</button>\n</div>", note: "Aşağıdakı 'Sandbox-da sına' düyməsi ilə dərhal yoxla!" },
      { title: "2. CSS və JS qoşulduqda nə dəyişir?", code: "/* CSS */ .card { padding: 20px; border-radius: 12px; background: #162a45; color: #fff; }\n// JS\ndocument.getElementById('b').onclick = () => alert('Təbriklər! İlk JS kodun işlədi!');", note: "HTML məzmunu, CSS görünüşü, JS reaksiyanı verir." }
    ],
    mistakes: [
      { problem: "HTML-i proqramlaşdırma dili kimi çətin təsəvvür etmək", solution: "HTML sadəcə etiketləmədir — Word-də başlıq və abzas seçmək kimidir." },
      { problem: "Üç dili eyni gündə əzbərləməyə çalışmaq", solution: "Addım-addım get: əvvəl HTML struktur, sonra CSS görünüş, sonra JS məntiq." }
    ],
    task: { title: "İlk addım: Sandbox-da salamlaşma", prompt: "Canlı Sandbox-ı açıb 'Salam!' sözünü öz adınla dəyiş və 'İşə sal' düyməsinə bas.", hint: "<h1>...</h1> arasındakı mətni dəyiş.", answer: "<h1>Salam, Nadir!</h1>" },
    summary: ["Veb sayt brauzerin oxuduğu adi mətn fayllarından ibarətdir.", "HTML = struktur, CSS = görünüş, JS = davranış.", "Başlamaq üçün tək bir index.html faylı kifayətdir."],
    sandbox: { html: "<div class=\"card\">\n  <h1>Salam!</h1>\n  <p>Bu mənim ilk veb səhifəmdir.</p>\n  <button id=\"b\">Mənə bas</button>\n</div>", css: "body { font-family: system-ui, sans-serif; padding: 24px; background: #0f1e33; color: #e8f1fb; }\n.card { background: #162a45; border: 1px solid #24405f; border-radius: 14px; padding: 20px; max-width: 320px; }\nbutton { background: #22d3c5; color: #07111f; border: 0; padding: 10px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }", js: "const b = document.getElementById('b');\nb.addEventListener('click', () => {\n  console.log('Düyməyə basıldı!');\n  b.textContent = 'Uğurlu! ✓';\n});" }
  });

  add({
    id: 2, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "Teq, element və atribut nədir?", readTime: "6 dəq", difficulty: "0-dan",
    goals: ["Açılış və bağlanış teqlərini (<p>...</p>) tanıyacaqsan.", "Teq, element və atribut arasındakı fərqi dəqiq biləcəksən.", "Özü-özünü bağlayan (void) teqləri (<img>, <br>) ayırd edəcəksən."],
    explanation: [
      "HTML-in hər parçası 'teq' adlanır və bucaq mötərizə (< >) içində yazılır. Əksər teqlərin açılışı (<p>) və bağlanışı (</p>) olur. İkisinin və içindəki məzmunun cəmi 'element' adlanır.",
      "Atribut isə açılış teqinin içinə yazılan əlavə məlumatdır (məsələn, linkin ünvanı href=\"...\" və ya elementin adı id=\"hero\"). Atributlar adətən ad=\"dəyər\" formatında olur.",
      "Bəzi teqlərin içində mətn olmadığı üçün bağlanış teqi olmur: <img> (şəkil), <input> (yazı qutusu), <br> (yeni sətir), <hr> (ayırıcı xətt)."
    ],
    analogy: { title: "Həyatdan bənzətmə: Qida etiketi", body: "<qutu> elementin özüdür, rəng=\"qırmızı\" isə qutunun üstündəki xüsusiyyət etiketidir (atribut)." },
    glossary: [
      { term: "Teq (Tag)", def: "<p> və ya </p> kimi bucaq mötərizəli işarə." },
      { term: "Element", def: "Açılış teqi + məzmun + bağlanış teqinin hamısı birlikdə." },
      { term: "Atribut", def: "Elementə verilən əlavə ayar (məs. href, src, class, id)." }
    ],
    syntax: "<teq atribut=\"dəyər\">Məzmun</teq>\n\n<!-- Nümunə -->\n<a href=\"https://example.com\" title=\"Bax\">Sayta keç</a>\n<img src=\"logo.png\" alt=\"Loqo\">",
    flags: [
      { flag: "<p>…</p>", desc: "Adi qoşa (açılıb-bağlanan) element.", example: "<p>Salam</p>" },
      { flag: "<img>", desc: "Tək (void) element — bağlanış teqi yoxdur.", example: "<img src=\"a.jpg\" alt=\"A\">" },
      { flag: "<!-- ... -->", desc: "HTML şərhi — ekranda görünmür, qeyd üçündür.", example: "<!-- Başlıq bölməsi -->" },
      { flag: "id / class", desc: "Elementə unikal ad və ya qrup sinfi vermək.", example: "<p class=\"lead\">...</p>" }
    ],
    examples: [
      { title: "1. Düzgün iç-içə yerləşdirmə (nesting)", code: "<p>Bu <strong>vacib</strong> sözdür.</p>", note: "Ən son açılan teq (<strong>) ilk bağlanmalıdır (</strong>)." },
      { title: "2. Atributlu elementlər", code: "<button type=\"button\" id=\"ok-btn\" disabled>Gözləyin</button>", note: "disabled kimi boolean atributlara dəyər yazmaq şərt deyil." }
    ],
    mistakes: [
      { problem: "Teqi bağlamağı unutmaq (məs. <p>salam)", solution: "Hər açılan qoşa teqin sonuna </teq> yaz." },
      { problem: "Səhv sırayla bağlamaq (<p><strong>salam</p></strong>)", solution: "Düzgünü: <p><strong>salam</strong></p>." }
    ],
    task: { title: "Tapşırıq: Element qur", prompt: "class=\"note\" atributlu <p> elementi və içində <em>vurğulu</em> söz yaz.", hint: "<p class=\"note\">...<em>...</em>...</p>", answer: "<p class=\"note\">Bu <em>vacib</em> qeyddir.</p>" },
    summary: ["Açılış + məzmun + bağlanış = HTML element.", "Atribut açılış teqinə əlavə məlumat verir.", "Teqləri düzgün iç-içə bağla."]
  });

  add({
    id: 3, sectionId: "html-core", sectionTitle: "1. HTML Əsasları", title: "HTML5 sənəd strukturu", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["<!DOCTYPE html>, html, head və body hissələrinin vəzifəsini biləcəksən.", "lang=\"az\" və UTF-8 charset ilə Azərbaycan hərflərini qoruyacaqsan.", "Mobil uyğunluq üçün viewport meta teqini əlavə edəcəksən."],
    explanation: [
      "Hər real veb səhifə eyni təməl skeletlə başlayır. <!DOCTYPE html> brauzerə \"bu köhnə yox, müasir HTML5 sənədidir\" deyir.",
      "<head> hissəsi brauzer və axtarış sistemləri üçündür: burada səhifənin dili/kodlaşdırması (UTF-8), mobil ekran ayarı (viewport), tab adı (<title>) və CSS faylı qoşulur.",
      "<body> hissəsində isə istifadəçinin ekranda gördüyü hər şey (başlıqlar, mətn, şəkillər, düymələr) yerləşir."
    ],
    analogy: { title: "Həyatdan bənzətmə: Pasport və insan", body: "<head> sənədin texniki məlumatları olan pasport kimidir; <body> isə insanın özüdür." },
    glossary: [
      { term: "UTF-8", def: "Ə, ğ, ı, ö, ü, ş, ç və emoji daxil bütün simvolları dəstəkləyən kodlaşdırma." },
      { term: "Viewport", def: "Telefon və kompüter ekranının görünən eni/hündürlüyü ayarı." }
    ],
    syntax: "<!DOCTYPE html>\n<html lang=\"az\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Mənim saytım</title>\n</head>\n<body>\n  <h1>Salam!</h1>\n</body>\n</html>",
    flags: [
      { flag: "<!DOCTYPE html>", desc: "HTML5 standartını aktivləşdirir.", example: "<!DOCTYPE html>" },
      { flag: "charset=\"UTF-8\"", desc: "Azərbaycan hərflərini düzgün göstərir.", example: "<meta charset=\"UTF-8\">" },
      { flag: "viewport", desc: "Telefonlarda səhifənin kiçilmədən düzgün açılmasını təmin edir.", example: "width=device-width, initial-scale=1.0" },
      { flag: "<title>", desc: "Brauzer tabında görünən başlıq.", example: "<title>Ana səhifə</title>" }
    ],
    examples: [
      { title: "1. Tam başlanğıc şablonu", code: "<!DOCTYPE html>\n<html lang=\"az\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Portfolio</title>\n</head>\n<body>\n  <h1>Xoş gəlmisiniz!</h1>\n  <p>Ə, ğ, ı, ö, ü, ş, ç hərfləri təmiz görünür.</p>\n</body>\n</html>", note: "Bütün real layihələr bu şablondan başlayır." }
    ],
    mistakes: [
      { problem: "viewport meta teqini unutmaq", solution: "Mobildə mətn qarışqa boyda görünməsin deyə <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> yaz." },
      { problem: "UTF-8 yazmamaq", solution: "Azərbaycan hərfləri '' kimi görünməsin deyə charset=\"UTF-8\" əlavə et." }
    ],
    task: { title: "Tapşırıq: Tam skelet yaz", prompt: "UTF-8, viewport, lang=\"az\" və <h1>Mənim İlk Saytım</h1> olan tam HTML5 sənədini yaz.", hint: "<!DOCTYPE html> → html → head → body.", answer: "<!DOCTYPE html>\n<html lang=\"az\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>İlk</title>\n</head>\n<body><h1>Mənim İlk Saytım</h1></body>\n</html>" },
    summary: ["head = texniki ayarlar, body = görünən məzmun.", "UTF-8 və viewport hər səhifədə olmalıdır."]
  });

  add({
    id: 4, sectionId: "html-core", sectionTitle: "1. HTML Əsasları", title: "Mətn, başlıq və siyahılar", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["h1–h6 iyerarxiyasını düzgün quracaqsan.", "p, strong, em, code və blockquote istifadə edəcəksən.", "ul, ol və iç-içə siyahılar yaradacaqsan."],
    explanation: [
      "HTML-də başlıqlar h1 (ən vacib) ilə başlayıb h6-ya qədər gedir. Səhifədə adətən bir ədəd <h1> olur; bölmələr <h2>, alt bölmələr <h3> ilə yazılır.",
      "Abzas üçün <p>, vacib söz üçün <strong>, vurğu üçün <em>, qısa kod üçün <code> işlədilir. Siyahılar iki cürdür: <ul> (sırasız, nöqtəli) və <ol> (sıralı, 1-2-3)."
    ],
    analogy: { title: "Həyatdan bənzətmə: Kitabın mündəricatı", body: "h1 kitabın adı, h2 fəsil, h3 paraqraf başlığı, ul/ol isə bəndli siyahılardır." },
    glossary: [{ term: "İyerarxiya", def: "Əsasdan kiçiyə düzgün ardıcıllıq (h1 → h2 → h3)." }],
    syntax: "<h1>Kitab</h1>\n<h2>Fəsil 1</h2>\n<p><strong>Vacib</strong> və <em>incə</em> mətn.</p>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>",
    flags: [
      { flag: "<h1>…<h6>", desc: "Başlıq səviyyələri.", example: "<h2>Bölmə</h2>" },
      { flag: "<ul> / <ol>", desc: "Nöqtəli və nömrəli siyahı.", example: "<ol><li>İlk</li></ol>" },
      { flag: "<strong>", desc: "Semantik vaciblik (qalın).", example: "<strong>Diqqət</strong>" },
      { flag: "<code>", desc: "Sətirdaxili kod parçası.", example: "<code>let x = 1</code>" }
    ],
    examples: [
      { title: "1. İç-içə siyahı", code: "<ul>\n  <li>Frontend\n    <ol><li>HTML</li><li>CSS</li><li>JS</li></ol>\n  </li>\n</ul>", note: "İç-içə siyahı həmişə <li> daxilinə yazılır." }
    ],
    mistakes: [
      { problem: "Başlıq səviyyəsini atlamaq (h1 → h4)", solution: "Ardıcıllığı qoru: h1 → h2 → h3." },
      { problem: "Böyük şrift üçün h1-dən çox istifadə etmək", solution: "Ölçünü CSS font-size ilə dəyiş." }
    ],
    task: { title: "Tapşırıq: Öyrənmə siyahısı", prompt: "Bir <h1>, bir <strong> sözlü abzas və 3 bəndlik <ol> siyahı yaz.", hint: "<ol><li>...</li></ol>", answer: "<h1>Plan</h1>\n<p><strong>Hər gün</strong> məşq:</p>\n<ol><li>HTML</li><li>CSS</li><li>JS</li></ol>" },
    summary: ["h1–h6 iyerarxiya üçündür, ölçü üçün yox.", "ul nöqtəli, ol nömrəli siyahıdır."],
    sandbox: { html: "<h1>Mənim Planım</h1>\n<p><strong>Hər gün</strong> 30 dəqiqə praktik edəcəyəm:</p>\n<ol>\n  <li>HTML ilə struktur qur</li>\n  <li>CSS ilə bəzə</li>\n  <li>JavaScript ilə canlı et</li>\n</ol>", css: "body { font-family: system-ui, sans-serif; padding: 20px; background: #0f1e33; color: #e8f1fb; line-height: 1.7; }\nh1 { color: #fb923c; }\nstrong { color: #22d3c5; }", js: "console.log('Siyahı hazırdır!');" }
  });

  add({
    id: 5, sectionId: "html-core", sectionTitle: "1. HTML Əsasları", title: "Linklər və şəkillər", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["Daxili, xarici və səhifədaxili linklər yaradacaqsan.", "<img> teqində alt və loading=\"lazy\" düzgün yazacaqsan."],
    explanation: ["Linklər interneti bir-birinə bağlayan körpüdür. <a href=\"...\"> daxilindəki mətnə klikləyəndə istifadəçi yeni ünvana gedir.", "Şəkil əlavə etmək üçün <img> işlədilir. src şəklin yolunu, alt isə şəkil yüklənmədikdə və görmə məhdudiyyətli istifadəçilər üçün izahı verir."],
    analogy: { title: "Həyatdan bənzətmə: Qapı və foto", body: "<a> otaqlararası qapıdır, <img> divardakı şəkildir, alt isə şəklin altındakı qısa izahdır." },
    glossary: [{ term: "Nisbi yol", def: "Cari fayla görə yol: images/logo.png." }, { term: "Mütləq yol", def: "Tam veb ünvan: https://example.com/logo.png." }],
    syntax: "<a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN</a>\n<img src=\"foto.jpg\" alt=\"Bakı bulvarı\" loading=\"lazy\">",
    flags: [
      { flag: "href", desc: "Linkin getdiyi ünvan.", example: "href=\"#elaqe\"" },
      { flag: "target=\"_blank\"", desc: "Linki yeni tabda açır.", example: "target=\"_blank\"" },
      { flag: "rel", desc: "Xarici _blank link təhlükəsizliyi.", example: "rel=\"noopener noreferrer\"" },
      { flag: "alt", desc: "Şəkil üçün məcburi mətn təsviri.", example: "alt=\"Təlim sxemi\"" }
    ],
    examples: [{ title: "1. Səhifədaxili keçid", code: "<a href=\"#son\">Aşağıya keç</a>\n...\n<h2 id=\"son\">Əlaqə bölməsi</h2>", note: "# işarəsi eyni səhifədəki id-yə aparır." }],
    mistakes: [{ problem: "alt atributunu yazmamaq", solution: "Hər mənalı şəklə qısa və aydın alt yaz." }],
    task: { title: "Tapşırıq: Təhlükəsiz link", prompt: "Yeni tabda açılan təhlükəsiz xarici link və alt-lı <img> yaz.", hint: "rel=\"noopener noreferrer\".", answer: "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Bax</a>\n<img src=\"a.png\" alt=\"Nümunə\">" },
    summary: ["Xarici _blank linkə rel=\"noopener noreferrer\" əlavə et.", "Hər <img> teqində alt olsun."]
  });

  add({
    id: 6, sectionId: "html-core", sectionTitle: "1. HTML Əsasları", title: "Semantik HTML və əlçatanlıq", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["header, nav, main, section, article, aside, footer teqlərini seçəcəksən.", "Div-lə düymə düzəltməməyin səbəbini anlayacaqsan."],
    explanation: ["Semantik HTML o deməkdir ki, hər elementə öz adına uyğun teq seçirsən. Naviqasiya üçün <nav>, əsas məzmun üçün <main>, kliklənən əməliyyat üçün <button>. Bu həm SEO, həm klaviatura, həm də ekran oxuyucular üçün həyatidir."],
    analogy: { title: "Həyatdan bənzətmə: Etiketli qutular", body: "Üstü boş 10 qutu (<div>) əvəzinə 'Mətbəx', 'Kitab', 'Alət' yazılmış qutuları dərhal tapırsan." },
    glossary: [{ term: "SEO", def: "Axtarış sistemlərinin saytını düzgün oxuması." }, { term: "A11y (Əlçatanlıq)", def: "Saytın hamı (o cümlədən klaviatura/ekran oxuyucu) üçün rahat olması." }],
    syntax: "<header><h1>Sayt</h1></header>\n<nav><a href=\"#\">Ana</a></nav>\n<main><article><h2>Yazı</h2></article></main>\n<footer>© 2026</footer>",
    flags: [
      { flag: "<main>", desc: "Səhifənin tək əsas məzmunu.", example: "<main>...</main>" },
      { flag: "<nav>", desc: "Menyu/keçidlər qrupu.", example: "<nav>...</nav>" },
      { flag: "<article>", desc: "Müstəqil kart və ya məqalə.", example: "<article>...</article>" },
      { flag: "<button>", desc: "Əlçatan kliklənən düymə.", example: "<button type=\"button\">Aç</button>" }
    ],
    examples: [{ title: "1. Düzgün düymə", code: "<button type=\"button\" aria-label=\"Menyunu aç\">☰</button>", note: "Yalnız ikon olan düyməyə aria-label ver." }],
    mistakes: [{ problem: "<div onclick=...> yazıb klaviatura dəstəyini itirmək", solution: "Həmişə <button> (əməliyyat) və ya <a> (link) işlət." }],
    task: { title: "Tapşırıq: Semantik skelet", prompt: "header, nav, main, article və footer ilə mini bloq skeleti yaz.", hint: "Hər bölmə öz teqində olsun.", answer: "<header><h1>Bloq</h1></header><nav><a href=\"#\">Ana</a></nav><main><article><h2>İlk yazı</h2></article></main><footer>Əlaqə</footer>" },
    summary: ["Semantik teqlər SEO və əlçatanlıq qazandırır.", "Əməliyyat = <button>, keçid = <a>."]
  });

  add({
    id: 7, sectionId: "html-forms", sectionTitle: "2. HTML Formalar və Media", title: "Formalar və input növləri", readTime: "7 dəq", difficulty: "Orta",
    goals: ["label + input əlaqəsini quracaqsan.", "email, password, number, checkbox, radio və select işlədəcəksən.", "required və minlength kimi hazır HTML5 yoxlamalarını tətbiq edəcəksən."],
    explanation: ["Sayta daxil olmaq, mesaj göndərmək və axtarış etmək üçün formalar işlədilir. Hər input-un mütləq <label for=\"id\"> etiketi olmalıdır ki, üzərinə klikləyəndə input fokuslansın və ekran oxuyucu oxuya bilsin."],
    analogy: { title: "Həyatdan bənzətmə: Anket blankı", body: "Hər xananın adı (<label>), köməkçi nümunəsi (placeholder) və \"boş saxlama\" ulduzu (required) var." },
    glossary: [{ term: "Validation", def: "Formanın boş və ya səhv formatda göndərilməsinin qarşısını almaq." }],
    syntax: "<form>\n  <label for=\"em\">E-poçt</label>\n  <input id=\"em\" type=\"email\" required placeholder=\"ad@misal.az\">\n  <button type=\"submit\">Göndər</button>\n</form>",
    flags: [
      { flag: "for / id", desc: "Etiketi input-a bağlayır.", example: "<label for=\"a\">Ad</label><input id=\"a\">" },
      { flag: "type=\"email\"", desc: "E-poçt formatını yoxlayır.", example: "type=\"email\"" },
      { flag: "required", desc: "Boş göndərməni dayandırır.", example: "required" },
      { flag: "minlength", desc: "Minimum simvol həddi.", example: "minlength=\"8\"" }
    ],
    examples: [{ title: "1. Qeydiyyat forması", code: "<form>\n  <label for=\"ad\">Adınız</label>\n  <input id=\"ad\" type=\"text\" required>\n  <label for=\"pw\">Şifrə</label>\n  <input id=\"pw\" type=\"password\" minlength=\"6\" required>\n  <button type=\"submit\">Qeydiyyat</button>\n</form>", note: "Brauzer boş göndərməyə icazə verməyəcək." }],
    mistakes: [{ problem: "label yazmadan yalnız placeholder işlətmək", solution: "Yazmağa başlayanda placeholder itir; mütləq <label> qoy." }],
    task: { title: "Tapşırıq: Əlaqə forması", prompt: "Ad, e-poçt və mesaj (<textarea>) olan forma yaz.", hint: "label, input, textarea, button.", answer: "<form><label for=\"n\">Ad</label><input id=\"n\" required><label for=\"e\">E-poçt</label><input id=\"e\" type=\"email\" required><label for=\"m\">Mesaj</label><textarea id=\"m\"></textarea><button type=\"submit\">Göndər</button></form>" },
    summary: ["Hər input-un <label>-ı olmalıdır.", "HTML5 required/email/minlength hazır yoxlama verir."],
    sandbox: { html: "<form id=\"f\" class=\"card\">\n  <h2>Əlaqə</h2>\n  <label for=\"n\">Adınız</label>\n  <input id=\"n\" required placeholder=\"Məs: Əli\">\n  <label for=\"e\">E-poçt</label>\n  <input id=\"e\" type=\"email\" required placeholder=\"ad@misal.az\">\n  <button type=\"submit\">Göndər</button>\n  <p id=\"msg\"></p>\n</form>", css: "body { font-family: system-ui, sans-serif; padding: 20px; background: #0f1e33; color: #e8f1fb; }\n.card { display: grid; gap: 8px; max-width: 300px; background: #162a45; padding: 20px; border-radius: 12px; }\ninput { padding: 10px; border-radius: 8px; border: 1px solid #355478; background: #07111f; color: #fff; font-size: 16px; }\nbutton { margin-top: 6px; padding: 10px; border: 0; border-radius: 8px; background: #22d3c5; color: #07111f; font-weight: 700; cursor: pointer; }", js: "document.getElementById('f').addEventListener('submit', e => {\n  e.preventDefault();\n  const ad = document.getElementById('n').value.trim();\n  document.getElementById('msg').textContent = 'Təşəkkürlər, ' + ad + '! Form qəbul edildi.';\n  console.log('Göndərildi:', ad);\n});" }
  });

  add({
    id: 8, sectionId: "html-forms", sectionTitle: "2. HTML Formalar və Media", title: "Cədvəl, Audio, Video və SVG", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Semantik <table> quracaqsan.", "<video controls> və <audio controls> əlavə edəcəksən.", "SVG vektor qrafikasını tanıyacaqsan."],
    explanation: ["Cədvəllər yalnız tablo datası (qiymət cədvəli, dərs cədvəli) üçündür. SVG isə riyazi vektor qrafikadır — telefonda da, 4K monitorda da kəskin qalır."],
    analogy: { title: "Həyatdan bənzətmə: Excel və loqo", body: "<table> Excel cədvəli kimidir; <svg> isə nə qədər böyütsən də bulandırmayan rəsm düsturudur." },
    glossary: [{ term: "SVG", def: "Scalable Vector Graphics — ölçülənən vektor formatı." }],
    syntax: "<table>\n  <thead><tr><th>Ad</th><th>Bal</th></tr></thead>\n  <tbody><tr><td>Aysel</td><td>98</td></tr></tbody>\n</table>",
    flags: [
      { flag: "<thead>/<tbody>", desc: "Başlıq və əsas sətirləri ayırır.", example: "<thead>...</thead>" },
      { flag: "controls", desc: "Media pleyer düymələrini göstərir.", example: "<video controls src=\"v.mp4\"></video>" },
      { flag: "viewBox", desc: "SVG koordinat sistemini qurur.", example: "viewBox=\"0 0 48 48\"" }
    ],
    examples: [{ title: "1. Kəskin SVG ikon", code: "<svg width=\"48\" height=\"48\" viewBox=\"0 0 48 48\" role=\"img\" aria-label=\"Yaşıl dairə\">\n  <circle cx=\"24\" cy=\"24\" r=\"20\" fill=\"#34D399\"/>\n</svg>", note: "Məna daşıyan SVG-yə aria-label əlavə et." }],
    mistakes: [{ problem: "Səhifə layout-u üçün <table> işlətmək", solution: "Layout üçün həmişə CSS Flexbox və Grid seç." }],
    task: { title: "Tapşırıq: Qiymət cədvəli", prompt: "2 sütunlu (Fənn, Qiymət) və 2 sətirli semantik cədvəl yaz.", hint: "thead, tbody, th, td.", answer: "<table><thead><tr><th>Fənn</th><th>Qiymət</th></tr></thead><tbody><tr><td>HTML</td><td>100</td></tr><tr><td>CSS</td><td>95</td></tr></tbody></table>" },
    summary: ["Cədvəl yalnız məlumat üçündür.", "SVG hər ölçüdə kəskin qalır."]
  });
})();
