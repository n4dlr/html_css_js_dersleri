/* ZERO TO HERO Mini Testlər — Dərs 1–32 (hər dərsdə 5 sual = 160 sual, qarışdırılır) */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };
(function () {
  var Q = window.WebGuide.quizzes;
  function q(text, opts, ans, exp) { return { q: text, options: opts, answer: ans, explanation: exp }; }

  Q[1] = [
    q("Veb səhifənin skeletini və məzmununu hansı dil qurur?", ["HTML", "CSS", "JavaScript", "SQL"], 0, "HTML başlıq, abzas, şəkil və düymələri yerləşdirir."),
    q("Səhifəyə rəng, şrift və düzülüş verən dil hansıdır?", ["CSS", "HTML", "JSON", "Bash"], 0, "CSS görünüş və responsive layout üçündür."),
    q("Səhifəni canlı (klik, forma, yaddaş) edən dil hansıdır?", ["JavaScript", "HTML", "SVG", "UTF-8"], 0, "JavaScript hadisələri və məntiqi idarə edir."),
    q("Veb səhifəni oxuyub ekranda çəkən proqram nə adlanır?", ["Brauzer", "Router", "Printer", "Arxiv"], 0, "Chrome, Firefox və Safari brauzerdir."),
    q("Saytın əsas giriş HTML faylı adətən necə adlanır?", ["index.html", "start.css", "main.png", "home.txt"], 0, "index.html standart başlanğıc faylıdır.")
  ];
  Q[2] = [
    q("Açılış teqi + məzmun + bağlanış teqi birlikdə nə adlanır?", ["Element", "Atribut", "Şərh", "Brauzer"], 0, "Məsələn: <p>Salam</p> bir elementdir."),
    q("Açılış teqinə yazılan əlavə məlumat (məs. href=\"...\") nədir?", ["Atribut", "Element", "Başlıq", "Siyahı"], 0, "Atributlar ad=\"dəyər\" formasında olur."),
    q("Aşağıdakılardan hansı bağlanış teqi olmayan void elementdir?", ["<img>", "<p>", "<h1>", "<div>"], 0, "<img>, <br>, <input> tək yazılır."),
    q("HTML-də şərh (ekranda görünməyən qeyd) necə yazılır?", ["<!-- qeyd -->", "// qeyd", "/* qeyd */", "# qeyd"], 0, "HTML şərhləri <!-- ... --> ilə əhatə olunur."),
    q("Düzgün iç-içə bağlama nümunəsi hansıdır?", ["<p><strong>a</strong></p>", "<p><strong>a</p></strong>", "<strong><p>a</strong></p>", "<p><strong>a</p>"], 0, "Ən son açılan teq ilk bağlanmalıdır.")
  ];
  Q[3] = [
    q("HTML5 sənədi hansı sətrlə başlamalıdır?", ["<!DOCTYPE html>", "<html5 start>", "<doctype css>", "<meta html5>"], 0, "<!DOCTYPE html> müasir HTML5 standartını bildirir."),
    q("Azərbaycan hərflərinin düzgün görünməsi üçün hansı meta lazımdır?", ["charset=\"UTF-8\"", "lang=\"en-US\"", "type=\"ascii\"", "font=\"arial\""], 0, "UTF-8 bütün ə, ğ, ı, ö, ü, ş, ç simvollarını dəstəkləyir."),
    q("Görünən bütün məzmun hansı teqin içində yazılır?", ["<body>", "<head>", "<meta>", "<title>"], 0, "<body> istifadəçinin gördüyü hissədir."),
    q("Telefonlarda səhifənin düzgün miqyasda açılmasını nə təmin edir?", ["viewport meta", "title teqi", "br teqi", "alt atributu"], 0, "width=device-width, initial-scale=1.0."),
    q("lang=\"az\" atributu hansı teqə yazılır?", ["<html>", "<body>", "<head>", "<meta>"], 0, "<html lang=\"az\"> ekran oxuyucular və SEO üçündür.")
  ];
  Q[4] = [
    q("Səhifədəki ən vacib əsas başlıq teqi hansıdır?", ["<h1>", "<h6>", "<p>", "<span>"], 0, "<h1> səhifənin əsas başlığıdır."),
    q("Nömrəli (sıralı) siyahı hansı teqlə yaradılır?", ["<ol>", "<ul>", "<li>", "<dl>"], 0, "<ol> avtomatik nömrələyir."),
    q("Siyahının hər bir bəndi hansı teqlə yazılır?", ["<li>", "<ul>", "<ol>", "<br>"], 0, "<li> list item deməkdir."),
    q("Mətnin semantik olaraq vacib olduğunu hansı teq bildirir?", ["<strong>", "<small>", "<span>", "<code>"], 0, "<strong> vaciblik verir."),
    q("Başlıq iyerarxiyasında düzgün ardıcıllıq hansıdır?", ["h1 → h2 → h3", "h1 → h4 → h2", "h6 → h1 → h3", "h3 → h1 → h2"], 0, "Səviyyələri atlamadan yazmaq əlçatanlığı qoruyur.")
  ];
  Q[5] = [
    q("Linkin hədəf ünvanını hansı atribut təyin edir?", ["href", "src", "alt", "rel"], 0, "<a> teqində ünvan href ilə yazılır."),
    q("Şəkil üçün əlçatan mətn təsvirini hansı atribut verir?", ["alt", "src", "href", "lang"], 0, "alt ekran oxuyucular və yüklənməyən şəkillər üçündür."),
    q("Yeni tabda açılan xarici linkə hansı rel əlavə edilməlidir?", ["noopener noreferrer", "preload style", "nofollow icon", "external safe"], 0, "Təhlükəsizlik risklərini önləyir."),
    q("Ekran kənarındakı şəkilləri gec yükləmək üçün nə yazılır?", ["loading=\"lazy\"", "defer=\"image\"", "async=\"photo\"", "delay=\"auto\""], 0, "Açılış sürətini artırır."),
    q("Səhifədəki id=\"contact\" bölməsinə link necə yazılır?", ["href=\"#contact\"", "href=\".contact\"", "href=\"/contact\"", "src=\"#contact\""], 0, "# işarəsi səhifədaxili id-yə keçid edir.")
  ];
  Q[6] = [
    q("Səhifənin tək əsas məzmununu hansı teq əhatə edir?", ["<main>", "<span>", "<footer>", "<aside>"], 0, "<main> əsas məzmunu bildirir."),
    q("Əsas naviqasiya linkləri hansı teqdə olmalıdır?", ["<nav>", "<div>", "<head>", "<form>"], 0, "<nav> menyu üçündür."),
    q("Kliklənəndə əməliyyat edən düymə üçün hansı teq düzgündür?", ["<button>", "<div>", "<span>", "<label>"], 0, "<button> klaviatura dəstəyini hazır verir."),
    q("Müstəqil məqalə və ya bloq yazısı üçün ən uyğun teq hansıdır?", ["<article>", "<aside>", "<small>", "<br>"], 0, "<article> müstəqil məzmun üçündür."),
    q("Yalnız ikon olan düyməyə əlçatanlıq üçün nə əlavə edilir?", ["aria-label", "placeholder", "src", "charset"], 0, "aria-label düymənin məqsədini oxuyucuya bildirir.")
  ];
  Q[7] = [
    q("<label> teqini input-a hansı atribut cütlüyü bağlayır?", ["for və id", "src və alt", "rel və href", "min və max"], 0, "for dəyəri input-un id-si ilə eyni olmalıdır."),
    q("Formanı boş göndərməyin qarşısını hansı atribut alır?", ["required", "readonly", "disabled", "autofocus"], 0, "required sahəni məcburi edir."),
    q("Mobildə @ klaviaturası açan input növü hansıdır?", ["type=\"email\"", "type=\"text\"", "type=\"hidden\"", "type=\"range\""], 0, "type=\"email\" formatı da yoxlayır."),
    q("Minimum 8 simvol tələbi hansı atributla yazılır?", ["minlength=\"8\"", "maxlength=\"8\"", "pattern=\"yes\"", "size=\"short\""], 0, "minlength minimum uzunluğu yoxlayır."),
    q("Formanı göndərən düymənin type dəyəri nədir?", ["type=\"submit\"", "type=\"reset\"", "type=\"button\"", "type=\"hidden\""], 0, "submit formanın göndərilməsini başladır.")
  ];
  Q[8] = [
    q("Cədvəlin başlıq sətirlərini hansı teq qruplaşdırır?", ["<thead>", "<tbody>", "<tfoot>", "<caption>"], 0, "<thead> başlıq sətrini saxlayır."),
    q("Audio və video pleyer düymələrini hansı atribut göstərir?", ["controls", "autoplay", "muted", "poster"], 0, "controls olmadan idarəetmə görünmür."),
    q("SVG-nin koordinat sahəsini hansı atribut təyin edir?", ["viewBox", "srcset", "charset", "tabindex"], 0, "viewBox proporsional ölçülənmə verir."),
    q("Cədvəl (table) nə üçün istifadə edilməlidir?", ["Yalnız tablo datası", "Səhifə layout-u", "Düymə düzəltmək", "Şəkil yükləmək"], 0, "Layout üçün Flexbox/Grid işlədilir."),
    q("SVG şəkillərin PNG-dən əsas üstünlüyü nədir?", ["Hər ölçüdə kəskindir", "Yalnız rəngsizdir", "Alt tələb etmir", "Daha tez bulanır"], 0, "SVG vektor düsturudur.")
  ];
  Q[9] = [
    q("Xarici CSS faylını HTML-ə hansı teq qoşur?", ["<link>", "<style>", "<script>", "<meta>"], 0, "<link rel=\"stylesheet\" href=\"style.css\">."),
    q("CSS şərhi necə yazılır?", ["/* şərh */", "<!-- şərh -->", "// şərh", "# şərh"], 0, "CSS /* ... */ şərh formatından istifadə edir."),
    q("Hər CSS xüsusiyyət sətrinin sonunda nə qoyulur?", ["; (nöqtəli vergül)", ". (nöqtə)", ", (vergül)", ": (iki nöqtə)"], 0, "; qaydanı düzgün bitirir."),
    q("Real layihədə CSS qoşmağın ən təmiz yolu hansıdır?", ["External style.css", "Inline style atributu", "Hər teqə ayrı font", "JS eval ilə stil"], 0, "Ayrı CSS faylı təkrar istifadə və təmiz kod verir."),
    q("h1 { color: red; } qaydasında h1 nədir?", ["Selektor", "Atribut", "Dəyər", "Şərh"], 0, "Selektor hansı elementə stil veriləcəyini bildirir.")
  ];
  Q[10] = [
    q("Təkrar istifadə olunan sinfi hansı selektor seçir?", [".card", "#card", "*card", "@card"], 0, "Nöqtə (.) class selektorudur."),
    q("A > B selektoru nəyi seçir?", ["Birbaşa övlad B-ni", "Bütün A teqlərini", "Yalnız sonuncu B-ni", "Qonşu elementi"], 0, "> birbaşa övlad deməkdir."),
    q("Hansının spesifikliyi daha yüksəkdir?", ["#header", ".header", "header", "body p"], 0, "#id selektoru .class və elementdən güclüdür."),
    q("Gündəlik təmiz CSS-də hansı selektor tövsiyə olunur?", [".class", "#id", "!important", "*"], 0, ".class saxlamağa və təkrar istifadəyə uyğundur."),
    q("Eyni elementdə həm .btn, həm .active necə seçilir?", [".btn.active", ".btn .active", ".btn > .active", ".btn + .active"], 0, "Boşluqsuz yazılır.")
  ];
  Q[11] = [
    q("Kök (html) şriftinə nisbətən ölçü vahidi hansıdır?", ["rem", "px", "vw", "deg"], 0, "rem zoom ayarlarına hörmət edir."),
    q("Media query-siz axıcı şrift verən funksiya hansıdır?", ["clamp()", "round()", "parse()", "scale()"], 0, "clamp(min, ideal, max)."),
    q("Oxu sütunu üçün ideal en vahidi hansıdır?", ["72ch", "72px", "72vh", "72em"], 0, "ch simvol eninə əsaslanır."),
    q("Normal mətn üçün WCAG AA minimum kontrast neçədir?", ["4.5:1", "1.5:1", "2.0:1", "3.0:1"], 0, "4.5:1 əsas standartdır."),
    q("Rahat oxunuş üçün line-height tövsiyəsi nədir?", ["1.6 – 1.7", "0.8 – 1.0", "3.0 – 3.5", "0.5 – 0.7"], 0, "Göz yorulmadan oxunur.")
  ];
  Q[12] = [
    q("padding/border-i width içinə daxil edən qayda hansıdır?", ["box-sizing: border-box", "display: inline-block", "position: relative", "margin: auto"], 0, "Ölçü hesabını sabitləşdirir."),
    q("Məzmun ilə sərhəd arasındakı daxili boşluq nədir?", ["padding", "margin", "outline", "gap"], 0, "padding daxili, margin xarici boşluqdur."),
    q("Blok elementi üfüqi mərkəzləşdirən qayda hansıdır?", ["margin: 0 auto", "padding: 0 auto", "float: center", "align: middle"], 0, "width/max-width olduqda mərkəzləşdirir."),
    q("Qonşu qutu ilə xarici məsafə hansıdır?", ["margin", "padding", "border", "content"], 0, "margin kənar məsafədir."),
    q("Box Model daxildən xaricə hansı sıradadır?", ["content, padding, border, margin", "margin, border, padding, content", "border, content, margin, padding", "padding, content, margin, border"], 0, "Standart Box Model sırası.")
  ];
  Q[13] = [
    q("Scroll zamanı yuxarıya yapışan header üçün hansı position seçilir?", ["sticky", "static", "absolute", "inline"], 0, "position: sticky; top: 0;"),
    q("position: absolute nəyə görə yerləşir?", ["Ən yaxın positioned valideynə", "Yalnız ekran ortasına", "Əvvəlki abzasa", "Yalnız body sonuna"], 0, "Valideyndə relative verilir."),
    q("z-index nəyi idarə edir?", ["Üst-üstə yığılma sırasını", "Şrift qalınlığını", "Sütun sayını", "Rəng şəffaflığını"], 0, "Böyük z-index üstə çıxır."),
    q("Ekrana sabit bağlanan alt naviqasiya hansı position işlədir?", ["fixed", "static", "relative", "table"], 0, "fixed scroll-dan asılı deyil."),
    q("sticky işləmirsə valideyndə adətən nə olur?", ["overflow: hidden", "font-size: 16px", "color: white", "display: block"], 0, "overflow: hidden sticky-ni bloklayır.")
  ];
  Q[14] = [
    q("Flexbox hansı tip düzülüş üçündür?", ["Bir ölçülü (sətir/sütun)", "Yalnız cədvəl datası", "3D qrafika", "Yalnız şrift"], 0, "Flexbox 1D, Grid 2D layout üçündür."),
    q("Kiçik ekranda alt sətrə düşməni nə təmin edir?", ["flex-wrap: wrap", "flex-grow: 0", "align-self: end", "overflow: scroll"], 0, "wrap daşmanın qarşısını alır."),
    q("Flex övladının daşmaması üçün nə yazılır?", ["min-width: 0", "max-height: 0", "z-index: -1", "margin: 0"], 0, "min-width: 0 uzun mətni qutuya sığışdırır."),
    q("Elementləri kənarlara yayan qayda hansıdır?", ["justify-content: space-between", "align-items: baseline", "flex-direction: column", "order: 1"], 0, "Birinci və son elementi kənarlara qoyur."),
    q("Flex elementləri arası boşluğu nə verir?", ["gap", "br", "tab", "nbsp"], 0, "gap təmiz məsafə yaradır.")
  ];
  Q[15] = [
    q("CSS Grid hansı tip düzülüş üçündür?", ["İki ölçülü (sətir+sütun)", "Yalnız bir düymə", "Yalnız rəng", "Yalnız link"], 0, "Grid həm sətir, həm sütun qurur."),
    q("Grid sütununun daşmaması üçün nə yazılır?", ["minmax(0, 1fr)", "repeat(3, auto)", "width: 100vw", "overflow: clip"], 0, "minmax(0, 1fr) təhlükəsizdir."),
    q("Sütun sayını avtomatik tənzimləyən açar söz hansıdır?", ["auto-fit", "auto-end", "wrap-all", "flex-fit"], 0, "Responsive şəbəkə yaradır."),
    q("fr vahidi Grid-də nədir?", ["Sərbəst sahənin payı", "Şrift ölçüsü", "Sürət", "Radius"], 0, "1fr boş yerin 1 payıdır."),
    q("2 bərabər daşmayan sütun hansıdır?", ["repeat(2, minmax(0, 1fr))", "repeat(2, 50vw)", "grid: 2px 2px", "columns: 2em"], 0, "gap ilə 100%-i aşmır.")
  ];
  Q[16] = [
    q("Mobile-first CSS-də hansı media query işlədilir?", ["@media (min-width: ...)", "@media (max-height: 0)", "@media (print-only)", "@media (zoom: 5)"], 0, "Əsas stil mobilə yazılır."),
    q("Hover-i yalnız siçanlı cihazlara verən qayda hansıdır?", ["@media (hover: hover)", "@media (touch: none)", "@media (click: true)", "@media (mouse: 1)"], 0, "Telefonda yapışan hover-in qarşısını alır."),
    q("100vh yerinə mobildə niyə 100dvh seçilir?", ["Dinamik paneli sayır", "Şrifti böyüdür", "Sürəti artırır", "Rəngi açır"], 0, "100dvh kəsilmə yaratmır."),
    q("Mobil 1 sütunlu stil harada yazılır?", ["Media query-dən kənarda", "Yalnız 1920px-də", "Yalnız print-də", "JS faylında"], 0, "Defolt stil kiçik ekran üçündür."),
    q("Kod və geniş cədvəl 320px-də harada sürüşməlidir?", ["Öz qutusunda", "Bütün səhifədə", "Gizlədilməlidir", "Silinməlidir"], 0, "Səhifədə üfüqi scroll olmamalıdır.")
  ];
  Q[17] = [
    q("Qlobal CSS dəyişənləri harada elan olunur?", [":root", ":hover", "::before", "body > *"], 0, ":root sənədin kök elementidir."),
    q("CSS dəyişənini oxuyan funksiya hansıdır?", ["var(--primary)", "get(--primary)", "read(--primary)", "css(--primary)"], 0, "var() dəyişəni tətbiq edir."),
    q("Klaviatura fokusunu hansı pseudo-sinif göstərir?", [":focus-visible", ":hover", ":visited", ":empty"], 0, "Siçan klikində yox, klaviaturada görünür."),
    q("Dark/Light tema keçidini necə işarələmək təmizdir?", ["data-theme=\"light\"", "style=\"all:reset\"", "class=\"no-css\"", "id=\"colors-2\""], 0, "Tokenləri tək atributla dəyişir."),
    q("outline: none yazmağın riski nədir?", ["Klaviatura fokusu itir", "Sayt açılmır", "Şəkil silinir", "Font dəyişir"], 0, "Həmişə aydın fokus çərçivəsi saxla.")
  ];
  Q[18] = [
    q("GPU-da axıcı animasiya üçün hansı iki xüsusiyyət seçilir?", ["transform və opacity", "width və margin-left", "top və border-width", "height və font-size"], 0, "Layout yenidən hesablatmır."),
    q("Animasiyaya həssas istifadəçilər üçün qayda hansıdır?", ["@media (prefers-reduced-motion: reduce)", "@media (prefers-dark-mode: true)", "@media (min-resolution: 2dppx)", "@media (orientation: landscape)"], 0, "Animasiyaları dayandırır."),
    q("Çoxaddımlı animasiya ssenarisi hansı qayda ilə yazılır?", ["@keyframes", "@import", "@charset", "@supports"], 0, "Başlanğıc və son vəziyyətləri təyin edir."),
    q("Yumşaq vəziyyət keçidi hansı xüsusiyyətlə edilir?", ["transition", "position", "display", "content"], 0, "transition: transform 200ms ease;"),
    q("Sağa 10px sürüşmənin GPU-dostu yolu hansıdır?", ["transform: translateX(10px)", "margin-left: 10px", "left: 10px", "padding-left: 10px"], 0, "Layout axınını pozmur.")
  ];
  Q[19] = [
    q("Yenidən təyin olunmayacaq dəyişən üçün defolt açar söz hansıdır?", ["const", "var", "let", "set"], 0, "const sabit bağlantı yaradır."),
    q("Dəyərin tipini yoxlayan operator hansıdır?", ["typeof", "instance", "kindof", "typeis"], 0, "typeof 'salam' === 'string'."),
    q("Template literal hansı dırnaqla yazılır?", ["`...` (backtick)", "'...' (tək dırnaq)", "\"...\" (cüt dırnaq)", "/.../ (slash)"], 0, "Daxilində ${...} işlənir."),
    q("Müasir JS-də var əvəzinə nə işlədilir?", ["const və let", "def və val", "int və str", "dim və pub"], 0, "Block scope təhlükəsizliyi verir."),
    q("Qiyməti dəyişəcək sayğac üçün hansı seçilir?", ["let", "const", "fixed", "static"], 0, "let yeni dəyər almağa imkan verir.")
  ];
  Q[20] = [
    q("Dəyər və tipi birlikdə yoxlayan operator hansıdır?", ["===", "==", "=", "=>"], 0, "=== tipi gizlicə çevirmir."),
    q("5 === \"5\" ifadəsinin nəticəsi nədir?", ["false", "true", "null", "5"], 0, "Number və string fərqlidir."),
    q("Ternary operator hansı simvollarla yazılır?", ["? :", "&& ||", "=> {}", ":: ;;"], 0, "şərt ? doğru : yanlış."),
    q("Hər iki şərtin doğru olmasını nə yoxlayır?", ["&&", "||", "!", "??"], 0, "&& məntiqi VƏ operatorudur."),
    q("Müqayisədə tək = yazmaq nə edir?", ["Mənimsətmə edir", "Tipi yoxlayır", "Sətri silir", "Döngü qurur"], 0, "= dəyər verməkdir.")
  ];
  Q[21] = [
    q("Massiv üzərində gəzmək üçün ən sadə döngü hansıdır?", ["for...of", "switch", "try...catch", "if...else"], 0, "for (const x of arr)."),
    q("Döngüdən dərhal çıxmaq üçün nə yazılır?", ["break", "stop", "exit", "skip"], 0, "break döngünü dayandırır."),
    q("Cari addımı ötürən açar söz hansıdır?", ["continue", "return", "break", "throw"], 0, "Növbəti iterasiyaya keçir."),
    q("while şərti həmişə true qalarsa nə olur?", ["Sonsuz döngü", "Avtomatik bitir", "Array yaranır", "Səhv düzəlir"], 0, "Sayğacı yeniləmək lazımdır."),
    q("1+2+3+4+5 cəmi neçədir?", ["15", "10", "12", "20"], 0, "Beş ədədin cəmi 15-dir.")
  ];
  Q[22] = [
    q("Arrow function hansı simvolla yazılır?", ["=>", "->", "::", "=="], 0, "const add = (a, b) => a + b;"),
    q("Nəticəni qaytaran açar söz hansıdır?", ["return", "output", "send", "give"], 0, "return dəyəri geri verir."),
    q("Defolt parametr necə yazılır?", ["(ad = \"Qonaq\")", "(ad := \"Qonaq\")", "(ad ? \"Qonaq\")", "(ad == \"Qonaq\")"], 0, "Arqument olmayanda işlənir."),
    q("{ } blokunda return yazmasaq nə qayıdır?", ["undefined", "null", "0", "false"], 0, "Açıq return yazılmalıdır."),
    q("Yaxşı funksiya necə olmalıdır?", ["Kiçik və aydın", "500 sətirlik", "Tək hərfli ad", "Return-suz"], 0, "Tək məsuliyyətli funksiya rahatdır.")
  ];
  Q[23] = [
    q("Şərtə uyan elementləri ayıran metod hansıdır?", [".filter()", ".map()", ".push()", ".join()"], 0, "Yeni süzülmüş massiv qaytarır."),
    q("Hər elementi çevirən metod hansıdır?", [".map()", ".filter()", ".pop()", ".shift()"], 0, "Eyni uzunluqlu yeni massiv verir."),
    q("Obyekt destructuring necə yazılır?", ["const { ad } = user", "const [ad] = user", "const <ad> = user", "const (ad) = user"], 0, "Fiqurlu mötərizə { } işlədilir."),
    q("Massivi tək dəyərə yığan metod hansıdır?", [".reduce()", ".slice()", ".sort()", ".find()"], 0, "Cəm kimi nəticələr üçün idealdır."),
    q(".map() orijinal massivi dəyişirmi?", ["Xeyr, yeni massiv verir", "Bəli, həmişə silir", "Yalnız boş olanda", "Bəli, sıralayır"], 0, "Orijinal massiv qorunur.")
  ];
  Q[24] = [
    q("XSS riski olmadan DOM-a mətn yazmaq üçün nə işlədilir?", ["textContent", "innerHTML", "eval", "document.write"], 0, "Mətni HTML kimi icra etmir."),
    q("CSS selektoru ilə ilk uyğun elementi nə tapır?", ["querySelector", "getElementAll", "findCss", "selectFirst"], 0, "document.querySelector('#id')."),
    q("Sinifi açıb-bağlayan metod hansıdır?", ["classList.toggle()", "style.switch()", "attr.change()", "node.flip()"], 0, "Varsa silir, yoxdursa əlavə edir."),
    q("Yeni HTML elementi yaradan metod hansıdır?", ["createElement()", "makeHtml()", "newTag()", "addNode()"], 0, "document.createElement('li')."),
    q("İstifadəçi mətnini innerHTML-ə yazmağın təhlükəsi nədir?", ["XSS hücumu", "Yavaş şrift", "Rəng itməsi", "Port bağlanması"], 0, "Zərərli skript yeridilə bilər.")
  ];
  Q[25] = [
    q("Klik hadisəsini bağlamağın müasir yolu hansıdır?", ["addEventListener()", "onclick=\"...\"", "listenClick()", "onEvent()"], 0, "HTML və JS-i təmiz ayırır."),
    q("Forma reload-unu nə dayandırır?", ["e.preventDefault()", "e.stopTimer()", "return false all", "window.lock()"], 0, "Defolt göndərməni saxlayır."),
    q("Escape düyməsini hansı hadisə tutur?", ["keydown", "scroll", "resize", "submit"], 0, "e.key === 'Escape'."),
    q("Canlı axtarış üçün hansı hadisə idealdır?", ["input", "load", "unload", "dblclick"], 0, "Hər hərf yazılanda işləyir."),
    q("Modalı bağlayan standart düymə hansıdır?", ["Escape", "CapsLock", "Shift", "Alt"], 0, "Əlçatanlıq standartıdır.")
  ];
  Q[26] = [
    q("localStorage məlumatı hansı formada saxlayır?", ["Yalnız mətn (string)", "Obyekt/funksiya", "Binar şəkil", "SQL cədvəli"], 0, "JSON.stringify/parse lazımdır."),
    q("Obyekti JSON mətninə çevirən metod hansıdır?", ["JSON.stringify()", "JSON.parse()", "Object.text()", "String.json()"], 0, "setItem-dən əvvəl işlənir."),
    q("Pozulmuş JSON-dan necə qorunuruq?", ["try / catch", "if / else", "for...of", "switch"], 0, "Saytın çökməsini önləyir."),
    q("localStorage-də parol saxlamaq düzgündürmü?", ["Xeyr, XSS-ə açıqdır", "Bəli, şifrələnir", "Yalnız Chrome-da", "Bəli, qısa olsa"], 0, "Yalnız qeyri-həssas ayar saxla."),
    q("Açar oxuyan metod hansıdır?", ["getItem()", "readKey()", "fetchItem()", "pullData()"], 0, "localStorage.getItem('theme').")
  ];
  Q[27] = [
    q("await hansı tip funksiyada işlədilir?", ["async function", "for loop", "switch block", "constructor"], 0, "Yalnız async funksiya içində."),
    q("async funksiya həmişə nə qaytarır?", ["Promise", "String", "Array", "Boolean"], 0, "Avtomatik Promise-ə sarılır."),
    q("Asinxron xətanı nə tutur?", ["try / catch", "goto / end", "break / next", "else / only"], 0, "Rədd edilmiş Promise-ləri tutur."),
    q("Gözləmə helper-i nəyin üzərində qurulur?", ["new Promise + setTimeout", "while (true)", "alert()", "console.log()"], 0, "Səhifəni dondurmur."),
    q("async/await-in əsas üstünlüyü nədir?", ["Oxunaqlı ardıcıl kod", "Sıfır RAM", "CSS-i əvəz edir", "HTML silir"], 0, ".then() zəncirini sadələşdirir.")
  ];
  Q[28] = [
    q("Aydın xəta qaldıran açar söz hansıdır?", ["throw", "drop", "fail", "warn"], 0, "throw new Error('Mesaj')."),
    q("Boş catch bloku niyə pis vərdişdir?", ["Problemi gizlədir", "Sürəti artırır", "Kodu qoruyur", "CSS-i pozur"], 0, "Debug-u çətinləşdirir."),
    q("Hər halda sonda işləyən blok hansıdır?", ["finally", "always", "after", "last"], 0, "try/catch/finally."),
    q("Yaxşı xəta mesajı nə deməlidir?", ["Nə oldu və nə etməli", "Yalnız 'Error 500'", "Stack trace kodu", "Heç bir şey"], 0, "Həll yönümlü UX."),
    q("Xətanı addım-addım tapıb düzəltmək nə adlanır?", ["Debug", "Deploy", "Hover", "Cache"], 0, "Proqramlaşdırmanın ayrılmaz hissəsidir.")
  ];
  Q[29] = [
    q("Sayğacın cari rəqəmini harada saxlamaq düzgündür?", ["JS dəyişənində (state)", "Yalnız CSS class-da", "alt atributunda", "title teqində"], 0, "let count = 0;."),
    q("'0' mətni + 1 ifadəsi JS-də nə verir?", ["'01'", "1", "0", "Error"], 0, "String toplama baş verir."),
    q("Rəqəmi ekranda təhlükəsiz yeniləyən xüsusiyyət hansıdır?", ["textContent", "innerHTML", "eval", "src"], 0, "out.textContent = count;"),
    q("Müsbət sayğac rəngini dəyişmək nəyi artırır?", ["Vizual əks-əlaqəni", "Fayl ölçüsünü", "Server yükünü", "XSS riskini"], 0, "İstifadəçi vəziyyəti dərhal görür."),
    q("State → render() döngüsü nə edir?", ["Datanı UI-a çevirir", "CSS faylını silir", "Tabı bağlayır", "Fontu kiçildir"], 0, "Bütün müasir frontend-in əsasıdır.")
  ];
  Q[30] = [
    q("Yeni render-dən əvvəl köhnə düymələri necə təmizləyirik?", ["container.textContent = ''", "window.close()", "eval('')", "alert()"], 0, "Təkrarlanan elementlərin qarşısını alır."),
    q("Obyekt massivindən dinamik düymə yaratmağın adı nədir?", ["Render", "Reset", "Build", "Hover"], 0, "Data-driven UI."),
    q("Variantları dövr edib düymə yaradan metod hansıdır?", [".forEach()", ".trim()", ".split()", ".pop()"], 0, "opts.forEach((txt, i) => ...)."),
    q("Doğru cavab seçildikdə dərhal nə göstərilməlidir?", ["İzah və bal", "Boş ekran", "Reload", "Xəta 404"], 0, "Öyrənməni möhkəmləndirir."),
    q("Sualları niyə massivdə saxlayırıq?", ["Asan genişlənir", "CSS tələb etmir", "İnternet yeyir", "HTML-i pozur"], 0, "Yeni sual = 1 yeni obyekt.")
  ];
  Q[31] = [
    q("Baş və sondakı boşluqları silən metod hansıdır?", [".trim()", ".split()", ".slice()", ".pop()"], 0, "Boş tapşırığın qarşısını alır."),
    q("Təhlükəsiz element yaratma cütlüyü hansıdır?", ["createElement + textContent", "innerHTML + eval", "document.write + var", "alert + prompt"], 0, "XSS riskini sıfırlayır."),
    q("Massivdən 1 elementi silən metod hansıdır?", [".splice(i, 1)", ".trim()", ".join()", ".map()"], 0, "items.splice(i, 1)."),
    q("Tamamlandı vəziyyətini tərsinə çevirən yazı hansıdır?", ["item.done = !item.done", "item.done = null", "item.done = 0", "item.done = ''"], 0, "Boolean toggle."),
    q("CRUD açılışı nədir?", ["Create Read Update Delete", "Code Run Undo Debug", "Copy Reset Use Drop", "CSS Render UI DOM"], 0, "Hər tətbiqin 4 əsas əməliyyatı.")
  ];
  Q[32] = [
    q("Layihələrini saxlayıb paylaşmaq üçün hansı alət standartdır?", ["Git / GitHub", "Paint", "Notepad", "WinRAR"], 0, "Portfolio üçün əsas platformadır."),
    q("Brauzerdə Console və Elements panelini hansı düymə açır?", ["F12 (DevTools)", "CapsLock", "PrintScreen", "NumLock"], 0, "Debug üçün əvəzolunmazdır."),
    q("Ən etibarlı rəsmi HTML/CSS/JS sənədləri haradadır?", ["MDN Web Docs", "Təsadüfi forum", "Köhnə PDF", "Yalnız sosial media"], 0, "developer.mozilla.org."),
    q("Yeni bacarığı möhkəmləndirməyin ən güclü yolu hansıdır?", ["Öz layihəni yazmaq", "Yalnız video izləmək", "Kodu əzbərləmək", "Heç test verməmək"], 0, "Praktika əsasdır."),
    q("Gündəlik öyrənmədə hansı yanaşma daha effektivdir?", ["Hər gün 30 dəqiqə", "Ayda 1 dəfə 8 saat", "Yalnız oxumaq", "Heç təkrar etməmək"], 0, "Davamlılıq qalib gəlir.")
  ];
  Q[33] = [
    q("fetch() 404 və ya 500 cavabında özü xəta atırmı?", ["Xeyr, response.ok yoxlanmalıdır", "Bəli, həmişə catch-ə düşür", "Yalnız POST sorğusunda", "Yalnız Chrome-da"], 0, "response.ok 200–299 aralığında true olur."),
    q("JS obyektini JSON mətninə çevirən metod?", ["JSON.stringify()", "JSON.decode()", "Object.toText()", "String.json()"], 0, "POST body göndərərkən işlədilir."),
    q("HTTP cavabını JS obyektinə çevirən Promise metodu?", ["res.json()", "res.object()", "res.parse()", "res.data()"], 0, "await res.json() kimi istifadə olunur."),
    q("Serverdən gələn mətni DOM-a təhlükəsiz yazmaq üçün?", ["element.textContent", "element.innerHTML", "document.write()", "eval()"], 0, "XSS hücumunun qarşısını alır."),
    q("API sorğusunda yaxşı UX neçə əsas vəziyyəti göstərir?", ["3 (loading, success, error)", "Yalnız success", "Heç biri", "Yalnız console.log"], 0, "İstifadəçi nə baş verdiyini görməlidir.")
  ];
  Q[34] = [
    q("0 dəyəri olduqda 'count ?? 10' nə qaytarır?", ["0", "10", "null", "undefined"], 0, "?? yalnız null və undefined zamanı sağ tərəfi seçir."),
    q("user?.address?.city ifadəsi address yoxdursa nə edir?", ["undefined qaytarır", "Səhifəni çökdürür", "0 qaytarır", "false qaytarır"], 0, "Optional chaining TypeError-un qarşısını alır."),
    q("Massivi dəyişmədən yeni elementlə kopyalayan sintaksis?", ["[...arr, item]", "arr.delete(item)", "arr = item", "copy(arr)"], 0, "Spread operatoru immutability qoruyur."),
    q("const { name } = user; nə adlanır?", ["Destructuring", "Hoisting", "Recursion", "Cloning"], 0, "Obyektdən birbaşa dəyişən çıxarır."),
    q("count || 10 ifadəsi count = 0 olduqda nə qaytarır?", ["10 (falsy saydığı üçün)", "0", "null", "NaN"], 0, "Ona görə rəqəmlərdə ?? daha təhlükəsizdir.")
  ];
  Q[35] = [
    q("Regex-də rəqəmi (0–9) bildirən simvol?", ["\\d", "\\s", "\\w", "^"], 0, "/^\\d{4}$/ tam 4 rəqəmi yoxlayır."),
    q("pattern.test(str) hansı tip nəticə qaytarır?", ["boolean (true/false)", "array", "number", "object"], 0, "Şablona uyğunluğu yoxlayır."),
    q("Regex-də sətrin sonunu bildirən işarə?", ["$", "^", "*", "?"], 0, "^ başlanğıcı, $ sonu göstərir."),
    q("Yalnız brauzer (JS) yoxlaması təhlükəsizlik üçün kifayətdirmi?", ["Xeyr, server də yoxlamalıdır", "Bəli, tam kifayətdir", "Yalnız Chrome-da bəli", "Yalnız HTTPS ilə"], 0, "Client-side validation rahatlıq üçündür."),
    q("Parol yoxlamasında ən oxunaqlı yanaşma?", ["Ayrı kiçik şərtlər yazmaq", "300 simvollu tək Regex", "Yalnız uzunluğu yoxlamaq", "Heç yoxlamamaq"], 0, "Debug etmək və istifadəçiyə dəqiq ipucu vermək asandır.")
  ];
  Q[36] = [
    q("Yalnız ikonu olan düymədə ekran oxuyucu adı nə ilə verilir?", ["aria-label", "font-size", "z-index", "margin"], 0, "Məsələn, aria-label='Bağla'."),
    q("İstifadəçinin animasiyanı azaltma seçimini hansı media query tutur?", ["prefers-reduced-motion", "prefers-fast-cpu", "prefers-scroll", "no-animation"], 0, "Həssas istifadəçilər üçün vacibdir."),
    q("Dinamik toast və ya test nəticəsini elan edən atribut?", ["aria-live='polite'", "role='img'", "hidden", "tabindex='99'"], 0, "Screen reader mətni oxuyur."),
    q("outline: none yazıb fokus stili verməmək niyə pisdir?", ["Klaviatura istifadəçisi itir", "Şəkli silir", "Saytı bağlayır", "Fontu kiçildir"], 0, "Həmişə :focus-visible çərçivəsi saxla."),
    q("Mətn kontrastı üçün WCAG AA minimum nisbəti?", ["4.5:1", "1.5:1", "2:1", "10:1"], 0, "Oxunaqlılıq üçün əsas standartdır.")
  ];
  Q[37] = [
    q("Dəyişmiş və izlənməyən faylları göstərən komanda?", ["git status", "git clean", "git drop", "git view"], 0, "Commit-dən əvvəl yoxlamaq üçün idealdır."),
    q("Statik HTML/CSS/JS saytını GitHub-da pulsuz yayımlayan xidmət?", ["GitHub Pages", "GitHub Email", "GitHub SQL", "GitHub Drive"], 0, "Avtomatik HTTPS link verir."),
    q("Hansı fayl .env və node_modules kimi qovluqları gizlədir?", [".gitignore", "README.md", "index.html", "style.css"], 0, "Sirlərin GitHub-a sızmasını bloklayır."),
    q("Layihənin tarixçəyə yazılmış versiyası nə adlanır?", ["Commit", "Branch", "Port", "Tag"], 0, "Aydın mesajlarla commit etmək yaxşı vərdişdir."),
    q("Local commit-ləri GitHub-a göndərən komanda?", ["git push", "git pull", "git clone", "git init"], 0, "git push origin main.")
  ];
  Q[38] = [
    q("Şəkillərdə width/height vermək nəyin qarşısını alır?", ["CLS (sürüşmə)", "404 xətası", "XSS", "CORS"], 0, "Yüklənən zaman mətn yerindən oynamır."),
    q("loading='lazy' hansı şəkillərə verilməlidir?", ["Ekranın aşağısındakılara", "İlk ekran hero şəklinə", "Logo ikonuna", "Heç birinə"], 0, "Hero şəkli dərhal yüklənməlidir."),
    q("JS faylını HTML oxunuşunu bloklamadan yükləyən atribut?", ["defer", "blocking", "sync", "hide"], 0, "<script src='app.js' defer></script>."),
    q("Brauzerdə performans və SEO ölçən daxili alət?", ["Lighthouse (DevTools)", "Paint", "Calculator", "Notepad"], 0, "F12 → Lighthouse bölməsindədir."),
    q("LCP nəyi ölçür?", ["Ən böyük görünən elementin yüklənməsi", "Parol uzunluğunu", "CSS rəng sayını", "Disk ölçüsünü"], 0, "Hədəf 2.5 saniyədən azdır.")
  ];
})();
