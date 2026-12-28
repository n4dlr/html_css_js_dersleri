/* Mini testlər — Dərs 1–26 (hər dərsdə 5 sual, bərabər uzunluqlu variantlar, izah ilə) */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };
(function () {
  var Q = window.WebGuide.quizzes;
  function q(text, opts, ans, exp) { return { q: text, options: opts, answer: ans, explanation: exp }; }

  Q[1] = [
    q("HTML5 sənədi hansı sətrlə başlamalıdır?", ["<!DOCTYPE html>", "<html5 start>", "<doctype css>", "<meta html5>"], 0, "<!DOCTYPE html> brauzerə müasir HTML5 standartını bildirir."),
    q("Azərbaycan hərflərinin düzgün görünməsi üçün hansı meta lazımdır?", ["charset=\"UTF-8\"", "lang=\"en-US\"", "type=\"ascii\"", "font=\"arial\""], 0, "UTF-8 bütün ə, ğ, ı, ö, ü, ş, ç simvollarını dəstəkləyir."),
    q("Görünən bütün səhifə məzmunu hansı teqin içində yazılır?", ["<body>", "<head>", "<meta>", "<title>"], 0, "<body> istifadəçinin gördüyü məzmunu saxlayır."),
    q("Brauzer tabında görünən səhifə adını hansı teq təyin edir?", ["<title>", "<name>", "<head>", "<caption>"], 0, "<title> teqi <head> daxilində yerləşir."),
    q("lang=\"az\" atributu hansı teqə yazılır?", ["<html>", "<body>", "<head>", "<meta>"], 0, "<html lang=\"az\"> ekran oxuyucular və axtarış üçün dili təyin edir.")
  ];
  Q[2] = [
    q("Səhifədəki ən vacib əsas başlıq teqi hansıdır?", ["<h1>", "<h6>", "<p>", "<big>"], 0, "<h1> səhifənin əsas başlığıdır."),
    q("Nömrəli (sıralı) siyahı hansı teqlə yaradılır?", ["<ol>", "<ul>", "<li>", "<dl>"], 0, "<ol> ordered list deməkdir və avtomatik nömrələyir."),
    q("Siyahının hər bir bəndi hansı teqlə yazılır?", ["<li>", "<ul>", "<ol>", "<br>"], 0, "<li> list item deməkdir."),
    q("Mətnin semantik olaraq vacib olduğunu hansı teq bildirir?", ["<strong>", "<small>", "<span>", "<code>"], 0, "<strong> həm qalın, həm də semantik vaciblik verir."),
    q("Mətn abzası (paraqraf) hansı teqlə yazılır?", ["<p>", "<h3", "<hr>", "<div>"], 0, "<p> paragraph teqidir.")
  ];
  Q[3] = [
    q("Linkin hədəf ünvanını hansı atribut təyin edir?", ["href", "src", "alt", "rel"], 0, "<a> teqində ünvan href ilə yazılır."),
    q("Şəkil yüklənməyəndə görünən və əlçatanlıq verən atribut hansıdır?", ["alt", "src", "href", "lang"], 0, "alt atributu şəklin mətn təsvirini verir."),
    q("Yeni tabda açılan xarici linkə hansı rel əlavə edilməlidir?", ["noopener noreferrer", "preload style", "nofollow icon", "external safe"], 0, "Bu atribut təhlükəsizlik risklərini aradan qaldırır."),
    q("Ekran kənarındakı şəkilləri gec yükləmək üçün nə yazılır?", ["loading=\"lazy\"", "defer=\"image\"", "async=\"photo\"", "delay=\"auto\""], 0, "loading=\"lazy\" səhifə açılışını sürətləndirir."),
    q("Səhifədəki id=\"contact\" bölməsinə link necə yazılır?", ["href=\"#contact\"", "href=\".contact\"", "href=\"/contact\"", "src=\"#contact\""], 0, "# işarəsi səhifədaxili id-yə keçid edir.")
  ];
  Q[4] = [
    q("Səhifənin tək əsas məzmununu hansı semantik teq əhatə edir?", ["<main>", "<span>", "<footer>", "<aside>"], 0, "<main> əsas məzmunu ekran oxuyucular üçün işarələyir."),
    q("Əsas naviqasiya linkləri hansı teqin içində olmalıdır?", ["<nav>", "<div >", "<head>", "<form>"], 0, "<nav> menyu və naviqasiya linkləri üçündür."),
    q("Kliklənəndə əməliyyat icra edən düymə üçün hansı teq düzgündür?", ["<button>", "<div >", "<span>", "<label>"], 0, "<button> klaviatura və Enter/Space dəstəyini hazır verir."),
    q("Müstəqil bloq yazısı və ya xəbər kartı üçün ən uyğun teq hansıdır?", ["<article>", "<aside>", "<small>", "<br>"], 0, "<article> özü-özünə tam məna daşıyan məzmun üçündür."),
    q("Səhifənin alt hissəsi (müəllif hüququ, əlaqə) hansı teqdə olur?", ["<footer>", "<header>", "<nav>", "<main>"], 0, "<footer> alt məlumatları saxlayır.")
  ];
  Q[5] = [
    q("<label> teqini konkret input-a hansı atribut cütlüyü bağlayır?", ["for və id", "src və alt", "rel və href", "min və max"], 0, "label-ın for dəyəri input-un id dəyərinə bərabər olmalıdır."),
    q("Formanı boş göndərməyin qarşısını hansı HTML5 atributu alır?", ["required", "readonly", "disabled", "autofocus"], 0, "required sahəni məcburi edir."),
    q("Mobildə @ klaviaturası açan və format yoxlayan input növü hansıdır?", ["type=\"email\"", "type=\"text\"", "type=\"hidden\"", "type=\"range\""], 0, "type=\"email\" daxili format yoxlaması verir."),
    q("Şifrə üçün minimum 8 simvol tələbi hansı atributla yazılır?", ["minlength=\"8\"", "maxlength=\"8\"", "pattern=\"yes\"", "size=\"short\""], 0, "minlength minimum simvol sayını yoxlayır."),
    q("Formanı təsdiqləyib göndərən düymənin type dəyəri nədir?", ["type=\"submit\"", "type=\"reset\"", "type=\"button\"", "type=\"hidden\""], 0, "submit düyməsi formanın submit hadisəsini işə salır.")
  ];
  Q[6] = [
    q("Cədvəlin başlıq sətirlərini hansı teq qruplaşdırır?", ["<thead>", "<tbody>", "<tfoot>", "<caption>"], 0, "<thead> başlıq sətrini, <tbody> datanı saxlayır."),
    q("Audio və video pleyer düymələrini hansı atribut göstərir?", ["controls", "autoplay", "muted", "poster"], 0, "controls olmadan pleyer düymələri görünmür."),
    q("SVG-nin koordinat sahəsini hansı atribut təyin edir?", ["viewBox", "srcset", "charset", "tabindex"], 0, "viewBox SVG-nin proporsional böyüyüb-kiçilməsini idarə edir."),
    q("Cədvəl (table) nə üçün istifadə edilməlidir?", ["Yalnız cədvəl datası", "Səhifə layout-u üçün", "Düymə düzəltmək üçün", "Şəkil yükləmək üçün"], 0, "Layout üçün CSS Grid və Flexbox işlədilir."),
    q("Məna daşıyan SVG-yə əlçatanlıq üçün nə əlavə edilir?", ["aria-label", "placeholder", "required", "download"], 0, "aria-label ekran oxuyuculara SVG-nin mənasını bildirir.")
  ];
  Q[7] = [
    q("Hansı CSS selektoru təkrar istifadə olunan sinfi seçir?", [".card", "#card", "*card", "@card"], 0, "Nöqtə (.) class selektorudur."),
    q("A > B selektoru nəyi seçir?", ["Birbaşa övlad B-ni", "Bütün A teqlərini", "Yalnız sonuncu B-ni", "Qonşu elementi"], 0, "> işarəsi yalnız birbaşa övlad elementi seçir."),
    q("Aşağıdakılardan hansının spesifikliyi daha yüksəkdir?", ["#header", ".header", "header", "body p"], 0, "#id selektoru .class və elementdən güclüdür."),
    q("Gündəlik təmiz CSS yazarkən hansı selektor tövsiyə olunur?", [".class", "#id", "!important", "*"], 0, ".class təkrar istifadəyə və saxlamağa uyğundur."),
    q("Eyni elementdə həm .btn, həm .active olanı necə seçirik?", [".btn.active", ".btn .active", ".btn > .active", ".btn + .active"], 0, "Boşluqsuz yazıldıqda eyni elementdə iki sinfi axtarır.")
  ];
  Q[8] = [
    q("Kök (html) şrift ölçüsünə nisbətən ölçü vahidi hansıdır?", ["rem", "px", "vw", "deg"], 0, "rem brauzer zoom və əlçatanlıq ayarlarına hörmət edir."),
    q("Media query yazmadan axıcı şrift ölçüsü verən funksiya hansıdır?", ["clamp()", "round()", "parse()", "scale()"], 0, "clamp(min, ideal, max) ekran eninə görə uyğunlaşır."),
    q("Oxu sütunu üçün ideal en vahidi hansıdır?", ["72ch", "72px", "72vh", "72em"], 0, "ch simvol eninə əsaslanır və rahat oxunuş verir."),
    q("Əsas mətn üçün WCAG AA minimum kontrast nisbəti neçədir?", ["4.5:1", "1.5:1", "2.0:1", "3.0:1"], 0, "4.5:1 normal mətn üçün minimum standartdır."),
    q("Rahat abzas oxunuşu üçün tövsiyə olunan line-height nədir?", ["1.6 – 1.7", "0.8 – 1.0", "3.0 – 3.5", "0.5 – 0.7"], 0, "1.6–1.7 sətirlər arası ideal məsafə yaradır.")
  ];
  Q[9] = [
    q("padding və border-i width dəyərinin içinə daxil edən qayda hansıdır?", ["box-sizing: border-box", "display: inline-block", "position: relative", "margin: auto"], 0, "border-box ölçü hesablamasını proqnozlaşdırılan edir."),
    q("Məzmun ilə sərhəd (border) arasındakı daxili boşluq nədir?", ["padding", "margin", "outline", "gap"], 0, "padding daxili, margin isə xarici boşluqdur."),
    q("Blok elementi üfüqi olaraq mərkəzləşdirən yazı hansıdır?", ["margin: 0 auto", "padding: 0 auto", "float: center", "align: middle"], 0, "Məlum width/max-width olduqda margin: 0 auto mərkəzləşdirir."),
    q("İki qonşu qutu arasındakı xarici boşluq hansıdır?", ["margin", "padding", "border", "content"], 0, "margin qutunun kənarındakı məsafədir."),
    q("Box Model-in 4 qatı daxildən xaricə hansı sıradadır?", ["content, padding, border, margin", "margin, border, padding, content", "border, content, margin, padding", "padding, content, margin, border"], 0, "Bu standart CSS Box Model sırasıdır.")
  ];
  Q[10] = [
    q("Scroll zamanı yuxarıda yapışıb qalan header üçün ən uyğun position hansıdır?", ["sticky", "static", "absolute", "inline"], 0, "sticky top: 0 ilə çatdıqda ekranda yapışır."),
    q("position: absolute olan element nəyə görə yerləşir?", ["Ən yaxın positioned valideynə", "Yalnız ekranın ortasına", "Əvvəlki abzasın sonuna", "Yalnız body sonuna"], 0, "Valideyndə relative verilməsi standart praktikadır."),
    q("z-index xüsusiyyəti nəyi idarə edir?", ["Üst-üstə yığılma sırasını", "Şrift qalınlığını", "Sütun sayını", "Rəng şəffaflığını"], 0, "Positioned elementlərdə böyük z-index üstə çıxır."),
    q("Viewport-a (ekrana) sabit bağlanan alt naviqasiya hansı position işlədir?", ["fixed", "static", "relative", "table"], 0, "fixed scroll-dan asılı olmayaraq ekranda qalır."),
    q("sticky işləmirsə adətən valideyndə hansı problem olur?", ["overflow: hidden", "font-size: 16px", "color: white", "display: block"], 0, "overflow: hidden valideyndə sticky-ni bloklayır.")
  ];
  Q[11] = [
    q("Flexbox əsasən hansı tip düzülüşlər üçündür?", ["Bir ölçülü (sətir/sütun)", "Yalnız cədvəl datası", "3D oyun qrafikası", "Yalnız mətn şrifti"], 0, "Flexbox 1D, Grid isə 2D layout üçündür."),
    q("Kiçik ekranda flex elementlərinin alt sətrə düşməsini nə təmin edir?", ["flex-wrap: wrap", "flex-grow: 0", "align-self: end", "overflow: scroll"], 0, "wrap olmadan elementlər bir sıraya sıxışır."),
    q("Flex övladının içindəki uzun mətn daşmasın deyə nə yazılır?", ["min-width: 0", "max-height: 0", "z-index: -1", "margin: 0"], 0, "Defolt min-width: auto daşma yarada bilər."),
    q("Əsas ox üzrə elementlər arasına bərabər boşluq verən qayda hansıdır?", ["justify-content: space-between", "align-items: baseline", "flex-direction: column", "order: 1"], 0, "space-between birinci və sonuncu elementi kənarlara yayır."),
    q("Flex elementləri arasındakı məsafəni ən təmiz nə verir?", ["gap", "br", "tab", "nbsp"], 0, "gap margin qarışıqlığı olmadan bərabər boşluq verir.")
  ];
  Q[12] = [
    q("CSS Grid əsasən hansı tip düzülüş üçündür?", ["İki ölçülü (sətir+sütun)", "Yalnız bir düymə içi", "Yalnız şrift rəngi", "Yalnız link xətti"], 0, "Grid həm sətirləri, həm sütunları eyni anda qurur."),
    q("Grid sütununun uzun mətnlə daşmaması üçün nə yazılır?", ["minmax(0, 1fr)", "repeat(3, auto)", "width: 100vw", "overflow: clip"], 0, "minmax(0, 1fr) təhlükəsiz elastik sütun yaradır."),
    q("Ekran eninə görə sütun sayını avtomatik tənzimləyən açar söz hansıdır?", ["auto-fit", "auto-end", "wrap-all", "flex-fit"], 0, "repeat(auto-fit, minmax(...)) responsive kart şəbəkəsi yaradır."),
    q("fr vahidi CSS Grid-də nəyi bildirir?", ["Boş sahənin payını", "Şriftin ölçüsünü", "Animasiya müddətini", "Sərhəd qalınlığını"], 0, "1fr mövcud sərbəst enin 1 payını alır."),
    q("2 bərabər və təhlükəsiz sütun hansıdır?", ["repeat(2, minmax(0, 1fr))", "repeat(2, 50vw)", "grid: 2px 2px", "columns: 2em"], 0, "gap ilə birlikdə 100%-i aşmır.")
  ];
  Q[13] = [
    q("Mobile-first CSS yanaşmasında hansı media query işlədilir?", ["@media (min-width: ...)", "@media (max-height: 0)", "@media (print-only)", "@media (zoom: 5)"], 0, "Əsas stil mobilə yazılır, min-width ilə böyüdülür."),
    q("Hover effektini yalnız siçanlı cihazlara məhdudlaşdıran qayda hansıdır?", ["@media (hover: hover)", "@media (touch: none)", "@media (click: true)", "@media (mouse: 1)"], 0, "Telefonlarda yapışan hover effektinin qarşısını alır."),
    q("Mobil ekranlarda 1 sütunlu layout harada yazılır?", ["Media query-dən kənarda", "Yalnız @media (1920px)", "Yalnız @media print", "JavaScript faylında"], 0, "Defolt (kənar) stil kiçik ekran üçündür."),
    q("100vh əvəzinə mobil brauzerdə niyə 100dvh daha yaxşıdır?", ["Dinamik ünvan sətrini sayır", "Şrifti böyüdür", "Şəbəkəni sürətləndirir", "Rəngləri parlaq edir"], 0, "100dvh mobil brauzerin açılıb-bağlanan panelinə uyğunlaşır."),
    q("Kod və geniş cədvəl 320px-də harada sürüşməlidir?", ["Öz qutusunda (overflow-x: auto)", "Bütün səhifədə", "Gizlədilməlidir", "Silinməlidir"], 0, "Səhifədə üfüqi scroll olmamalıdır.")
  ];
  Q[14] = [
    q("Qlobal CSS dəyişənləri adətən hansı selektor altında elan olunur?", [":root", ":hover", "::before", "body > *"], 0, ":root sənədin kök elementidir."),
    q("CSS dəyişəninin dəyərini oxumaq üçün hansı funksiya işlədilir?", ["var(--primary)", "get(--primary)", "read(--primary)", "css(--primary)"], 0, "var() dəyişəni tətbiq edir."),
    q("Klaviatura ilə Tab basanda fokus çərçivəsini hansı pseudo-sinif göstərir?", [":focus-visible", ":hover", ":visited", ":empty"], 0, ":focus-visible siçan klikində yox, klaviaturada görünür."),
    q("Dark/Light tema keçidini HTML-də necə işarələmək təmizdir?", ["data-theme=\"light\"", "style=\"all:reset\"", "class=\"no-css\"", "id=\"colors-2\""], 0, "data-theme atributu ilə CSS tokenləri dəyişir."),
    q("outline: none yazmağın əsas riski nədir?", ["Klaviatura fokusu itir", "Sayt açılmır", "Şəkillər silinir", "Font dəyişir"], 0, "Əlçatanlıq üçün aydın fokus çərçivəsi mütləqdir.")
  ];
  Q[15] = [
    q("GPU-da 60fps axıcı animasiya üçün hansı iki xüsusiyyət seçilməlidir?", ["transform və opacity", "width və margin-left", "top və border-width", "height və font-size"], 0, "transform və opacity layout yenidən hesablatmır."),
    q("Animasiyaya həssas istifadəçilər üçün hansı media query yazılır?", ["@media (prefers-reduced-motion: reduce)", "@media (prefers-dark-mode: true)", "@media (min-resolution: 2dppx)", "@media (orientation: landscape)"], 0, "reduced-motion rejimində animasiyalar dayandırılır."),
    q("Çoxaddımlı CSS animasiya ssenarisi hansı qayda ilə yazılır?", ["@keyframes", "@import", "@charset", "@supports"], 0, "@keyframes başlanğıc, orta və son vəziyyətləri təyin edir."),
    q("İki vəziyyət arasında yumşaq keçid hansı xüsusiyyətlə edilir?", ["transition", "position", "display", "content"], 0, "Məsələn: transition: transform 200ms ease."),
    q("Elementi sağa 10px sürüşdürmək üçün GPU-dostu qayda hansıdır?", ["transform: translateX(10px)", "margin-left: 10px", "left: 10px", "padding-left: 10px"], 0, "translateX layout axınını pozmur.")
  ];
  Q[16] = [
    q("Yenidən təyin olunmayacaq dəyişən üçün defolt açar söz hansıdır?", ["const", "var", "let", "set"], 0, "const sabit bağlantı yaradır."),
    q("Dəyərin tipini yoxlayan operator hansıdır?", ["typeof", "instance", "kindof", "typeis"], 0, "Məsələn: typeof 'salam' === 'string'."),
    q("Template literal (dəyişən yerləşdirmək) hansı dırnaqla yazılır?", ["`...` (backtick)", "'...' (tək dırnaq)", "\"...\" (cüt dırnaq)", "/.../ (slash)"], 0, "Backtick daxilində ${dəyişən} yazılır."),
    q("Müasir JS-də köhnə var əvəzinə nə işlədilir?", ["const və let", "def və val", "int və str", "dim və pub"], 0, "const/let block scope təhlükəsizliyi verir."),
    q("Qiyməti sonradan artacaq sayğac üçün hansı açar söz seçilir?", ["let", "const", "fixed", "static"], 0, "let dəyişənə yeni dəyər mənimsətməyə imkan verir.")
  ];
  Q[17] = [
    q("Həm dəyəri, həm tipi yoxlayan müqayisə operatoru hansıdır?", ["===", "==", "=", "=>"], 0, "=== tipi gizlicə çevirmir."),
    q("5 === \"5\" ifadəsinin nəticəsi nədir?", ["false", "true", "null", "5"], 0, "Biri number, digəri string olduğu üçün false-dur."),
    q("Qısa birsətirli şərt (ternary) hansı simvollarla yazılır?", ["? :", "&& ||", "=> {}", ":: ;;"], 0, "şərt ? doğru : yanlış."),
    q("Hər iki şərtin doğru olmasını yoxlayan operator hansıdır?", ["&&", "||", "!", "??"], 0, "&& məntiqi VƏ operatorudur."),
    q("Müqayisədə səhvən tək = yazmaq nəyə səbəb olur?", ["Mənimsətmə edir", "Tipi yoxlayır", "Sətri silir", "Döngü qurur"], 0, "= bərabərlik yox, dəyər verməkdir.")
  ];
  Q[18] = [
    q("Massivin hər elementi üzərində sadə gəzmək üçün ən təmiz döngü hansıdır?", ["for...of", "switch", "try...catch", "if...else"], 0, "for (const x of arr) çox oxunaqlıdır."),
    q("Döngünü vaxtından əvvəl dayandırıb çıxmaq üçün nə yazılır?", ["break", "stop", "exit", "skip"], 0, "break döngüdən dərhal çıxır."),
    q("Cari addımı ötürüb növbətiyə keçmək üçün hansı açar söz var?", ["continue", "return", "break", "throw"], 0, "continue yalnız həmin iterasiyanı keçir."),
    q("while döngüsündə şərt heç vaxt false olmazsa nə baş verir?", ["Sonsuz döngü", "Avtomatik bitir", "Array yaranır", "Səhv düzəlir"], 0, "Sayğacı/şərti döngü daxilində yeniləmək lazımdır."),
    q("1-dən 5-ə qədər i++ ilə işləyən döngüdə cəm neçə olur?", ["15", "10", "12", "20"], 0, "1+2+3+4+5 = 15.")
  ];
  Q[19] = [
    q("Arrow function hansı simvolla yazılır?", ["=>", "->", "::", "=="], 0, "const add = (a, b) => a + b;"),
    q("Funksiyadan nəticəni geri qaytarmaq üçün hansı açar söz işlədilir?", ["return", "output", "send", "give"], 0, "return dəyəri qaytarır və funksiyanı bitirir."),
    q("Parametr verilmədikdə işlənəcək dəyər necə yazılır?", ["(ad = \"Qonaq\")", "(ad := \"Qonaq\")", "(ad ? \"Qonaq\")", "(ad == \"Qonaq\")"], 0, "Defolt parametr ES6 standartıdır."),
    q("Böyük { } bloklu arrow funksiyada return yazmasaq nə qayıdır?", ["undefined", "null", "0", "false"], 0, "Açıq return yazılmadıqda undefined qayıdır."),
    q("Yaxşı funksiya necə olmalıdır?", ["Kiçik və tək iş görən", "500 sətirlik ümumi", "Adı tək hərfli", "Return-suz döngü"], 0, "Kiçik funksiyaları oxumaq və test etmək asandır.")
  ];
  Q[20] = [
    q("Massivdən yalnız şərtə uyan elementləri ayıran metod hansıdır?", [".filter()", ".map()", ".push()", ".join()"], 0, ".filter() yeni süzülmüş massiv qaytarır."),
    q("Hər elementi dəyişdirib eyni uzunluqlu yeni massiv verən metod hansıdır?", [".map()", ".filter()", ".pop()", ".shift()"], 0, "Məsələn: [1,2].map(x => x * 2) → [2,4]."),
    q("Obyektdən ad sahəsini destructuring ilə necə çıxarırıq?", ["const { ad } = user", "const [ad] = user", "const <ad> = user", "const (ad) = user"], 0, "Obyekt üçün fiqurlu mötərizə { } işlədilir."),
    q("Massivi tək dəyərə (məs. cəmə) yığan metod hansıdır?", [".reduce()", ".slice()", ".sort()", ".find()"], 0, "arr.reduce((sum, x) => sum + x, 0)."),
    q(".map() və .filter() orijinal massivi dəyişirmi?", ["Xeyr, yeni massiv verir", "Bəli, həmişə silir", "Yalnız boş olanda", "Bəli, sıralayır"], 0, "Onlar immutability prinsipinə uyğun işləyir.")
  ];
  Q[21] = [
    q("İstifadəçi mətnini XSS riski olmadan DOM-a yazmaq üçün nə işlədilir?", ["textContent", "innerHTML", "eval", "document.write"], 0, "textContent mətni HTML kimi icra etmir."),
    q("CSS selektoru ilə ilk uyğun elementi tapan metod hansıdır?", ["querySelector", "getElementAll", "findCss", "selectFirst"], 0, "document.querySelector('#title')."),
    q("Elementə CSS sinfini açıb-bağlayan metod hansıdır?", ["classList.toggle()", "style.switch()", "attr.change()", "node.flip()"], 0, "toggle() varsa silir, yoxdursa əlavə edir."),
    q("Yeni HTML elementi yaradan təhlükəsiz metod hansıdır?", ["createElement()", "makeHtml()", "newTag()", "addNode()"], 0, "document.createElement('li')."),
    q("İstifadəçi mətnini innerHTML-ə yazmağın əsas təhlükəsi nədir?", ["XSS hücumu", "Yavaş şrift", "Rəng itməsi", "Port bağlanması"], 0, "Zərərli <script> və ya event injeksiyası baş verə bilər.")
  ];
  Q[22] = [
    q("Düyməyə klik hadisəsi bağlamağın müasir yolu hansıdır?", ["addEventListener()", "onclick=\"...\"", "listenClick()", "onEvent()"], 0, "addEventListener HTML və JS-i təmiz ayırır."),
    q("Form submit olanda səhifənin yenilənməsini nə dayandırır?", ["e.preventDefault()", "e.stopTimer()", "return false all", "window.lock()"], 0, "Brauzerin defolt forma göndərməsini saxlayır."),
    q("Escape düyməsini hansı hadisə tutur?", ["keydown", "scroll", "resize", "submit"], 0, "e.key === 'Escape' ilə yoxlanılır."),
    q("Input-a hər hərf yazılanda işləyən hadisə hansıdır?", ["input", "load", "unload", "dblclick"], 0, "input hadisəsi canlı axtarış üçün idealdır."),
    q("Modalı bağlamaq üçün hansı klaviatura düyməsi standartdır?", ["Escape", "CapsLock", "Shift", "Alt"], 0, "Əlçatanlıq standartına görə Esc modalı bağlayır.")
  ];
  Q[23] = [
    q("localStorage məlumatı hansı formada saxlayır?", ["Yalnız mətn (string)", "Obyekt və funksiya", "Binar şəkil faylı", "SQL cədvəli"], 0, "Obyektlər üçün JSON.stringify/parse lazımdır."),
    q("JS obyektini JSON mətninə çevirən metod hansıdır?", ["JSON.stringify()", "JSON.parse()", "Object.text()", "String.json()"], 0, "setItem-dən əvvəl stringify edilir."),
    q("Pozulmuş JSON və ya məhdud brauzer yaddaşından necə qorunuruq?", ["try / catch", "if / else", "for...of", "switch"], 0, "try/catch saytın çökməsinin qarşısını alır."),
    q("localStorage-də parol saxlamaq düzgündürmü?", ["Xeyr, XSS-ə açıqdır", "Bəli, şifrələnir", "Yalnız Chrome-da", "Bəli, qısa olsa"], 0, "Yalnız tema/irəliləyiş kimi qeyri-həssas məlumat saxla."),
    q("localStorage-dən açar oxuyan metod hansıdır?", ["getItem()", "readKey()", "fetchItem()", "pullData()"], 0, "localStorage.getItem('theme').")
  ];
  Q[24] = [
    q("await açar sözü hansı tip funksiyanın içində işlədilir?", ["async function", "for loop", "switch block", "constructor"], 0, "await yalnız async funksiyada (və ya ES modulda) işləyir."),
    q("async funksiya həmişə nə qaytarır?", ["Promise", "String", "Array", "Boolean"], 0, "Nəticə avtomatik Promise-ə sarılır."),
    q("Asinxron xətanı async/await içində necə tuturuq?", ["try / catch", "goto / end", "break / next", "else / only"], 0, "try/catch rədd edilmiş Promise-ləri tutur."),
    q("Müəyyən ms gözləyən helper nəyin üzərində qurulur?", ["new Promise + setTimeout", "while (true)", "alert()", "console.log()"], 0, "Ana axını bloklamadan gözləyir."),
    q("async/await-in əsas üstünlüyü nədir?", ["Oxunaqlı ardıcıl kod", "Sıfır RAM istifadəsi", "CSS-i əvəz edir", "HTML silir"], 0, "Zəncirləmə .then() qarışıqlığını azaldır.")
  ];
  Q[25] = [
    q("Qəsdən aydın xəta siqnalı qaldıran açar söz hansıdır?", ["throw", "drop", "fail", "warn"], 0, "throw new Error('Mesaj')."),
    q("Boş catch bloku (heç nə etməmək) niyə pis vərdişdir?", ["Problemi gizlədir", "Sürəti artırır", "Kodu qoruyur", "CSS-i pozur"], 0, "Ən azı aydın xəta mesajı və ya fallback lazımdır."),
    q("Xətanın olub-olmamasından asılı olmayaraq işləyən blok hansıdır?", ["finally", "always", "after", "last"], 0, "try/catch/finally."),
    q("Yaxşı xəta mesajı istifadəçiyə nə deməlidir?", ["Nə oldu və nə etməli", "Yalnız 'Error 500'", "Stack trace kodu", "Heç bir şey"], 0, "Dostyana və həll yönümlü mesaj UX-i artırır."),
    q("Kodun saxlanmasını asanlaşdıran əsas qayda hansıdır?", ["Kiçik aydın funksiyalar", "Tək 500 sətirlik fayl", "Qısa adsız dəyişən", "Hamısını eval etmək"], 0, "Tək məsuliyyətli funksiyalar debug-u sürətləndirir.")
  ];
  Q[26] = [
    q("Input-un baş və sondakı boşluqlarını silən metod hansıdır?", [".trim()", ".split()", ".slice()", ".pop()"], 0, "Boş sətirlərin siyahıya düşməsini önləyir."),
    q("To-Do tətbiqində təhlükəsiz element yaratmaq üçün hansı cütlük seçilir?", ["createElement + textContent", "innerHTML + eval", "document.write + var", "alert + prompt"], 0, "XSS riskini tam aradan qaldırır."),
    q("Dövlət (state) dəyişəndən sonra UI-ı yeniləyən mərhələ nə adlanır?", ["render()", "reset()", "escape()", "format()"], 0, "State → localStorage → render() təmiz axındır."),
    q("To-Do siyahısında forma göndəriləndə səhifə niyə yenilənməməlidir?", ["e.preventDefault() ilə", "CSS display:none ilə", "meta charset ilə", "border-box ilə"], 0, "Reload zamanı JS state-i itər."),
    q("To-Do tapşırıqlarını səhifə bağlananda belə saxlamaq üçün nə işlədilir?", ["localStorage + JSON", "console.log()", "title teqi", "margin: auto"], 0, "JSON.stringify ilə saxlanıb JSON.parse ilə oxunur.")
  ];
})();
