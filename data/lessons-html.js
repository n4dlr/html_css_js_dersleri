/* HTML Bölmələri — Dərs 1–6 */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.WebGuide.sections.push(
  { id: "html-core", title: "HTML Əsasları", order: 1, tag: "HTML", description: "Sənəd strukturu, mətn, siyahılar, linklər, şəkillər və semantik teqlər." },
  { id: "html-forms", title: "HTML Formalar və Media", order: 2, tag: "HTML", description: "Formalar, input növləri, cədvəllər, audio, video və SVG." }
);

(function () {
  var L = window.WebGuide.lessons;
  function add(id, sectionId, sectionTitle, title, time, diff, goals, explain, analogy, syntax, flags, ex, mistakes, task, summary) {
    L.push({ id: id, sectionId: sectionId, sectionTitle: sectionTitle, track: "HTML", title: title, readTime: time, difficulty: diff, goals: goals, explanation: explain, analogy: analogy, syntax: syntax, flags: flags, examples: ex, mistakes: mistakes, task: task, summary: summary });
  }

  add(1, "html-core", "HTML Əsasları", "HTML nədir və sənəd strukturu", "6 dəq", "Başlanğıc",
    ["HTML-in veb səhifənin skeleti olduğunu izah edə biləcəksən.", "<!DOCTYPE html>, html, head və body teqlərini düzgün quracaqsan.", "lang=\"az\" və UTF-8 charset əhəmiyyətini biləcəksən."],
    ["HTML (HyperText Markup Language) proqramlaşdırma dili deyil, işarələmə dilidir. O, brauzerə səhifədə hansı elementin başlıq, hansının paraqraf, hansının şəkil olduğunu bildirir.", "Hər müasir HTML5 səhifəsi <!DOCTYPE html> ilə başlayır. <head> görünməyən texniki məlumatları (title, charset, CSS), <body> isə istifadəçinin gördüyü məzmunu saxlayır."],
    { title: "Həyatdan bənzətmə: Binanın karkası", body: "HTML binanın daşıyıcı divarlarıdır, CSS boya və mebeldir, JavaScript isə lift və işıq açarlarıdır." },
    "<!DOCTYPE html>\n<html lang=\"az\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>İlk səhifəm</title>\n</head>\n<body>\n  <h1>Salam!</h1>\n</body>\n</html>",
    [{ flag: "<!DOCTYPE html>", desc: "Brauzerə HTML5 standartını bildirir.", example: "<!DOCTYPE html>" }, { flag: "lang=\"az\"", desc: "Ekran oxuyucular və axtarış üçün dil təyini.", example: "<html lang=\"az\">" }, { flag: "charset", desc: "Ə, ğ, ı, ö, ü, ş, ç hərflərinin düzgün görünməsi.", example: "<meta charset=\"UTF-8\">" }],
    [{ title: "Minimal tam HTML5 səhifə", code: "<!DOCTYPE html>\n<html lang=\"az\">\n<head><meta charset=\"UTF-8\"><title>Demo</title></head>\n<body><p>Salam dünya</p></body>\n</html>", note: "Bu faylı index.html kimi saxlayıb brauzerdə aç." }],
    [{ problem: "UTF-8 yazmadıqda Azərbaycan hərflərinin pozulması", solution: "<head> daxilinə mütləq <meta charset=\"UTF-8\"> əlavə et." }],
    { title: "Praktik tapşırıq", prompt: "lang=\"az\", UTF-8 və <h1>Salam, HTML!</h1> olan tam sənəd qur.", hint: "<!DOCTYPE html> ilə başla.", answer: "<!DOCTYPE html>\n<html lang=\"az\">\n<head><meta charset=\"UTF-8\"><title>Test</title></head>\n<body><h1>Salam, HTML!</h1></body>\n</html>" },
    ["HTML səhifənin strukturunu qurur.", "<head> metadata, <body> görünən məzmun üçündür.", "Həmişə UTF-8 və lang=\"az\" yaz."]
  );

  add(2, "html-core", "HTML Əsasları", "Mətn, başlıq və siyahı teqləri", "6 dəq", "Başlanğıc",
    ["h1–h6 başlıq iyerarxiyasını düzgün quracaqsan.", "p, strong, em, br və hr teqlərini işlədəcəksən.", "ul (sırasız) və ol (sıralı) siyahılar yaradacaqsan."],
    ["Başlıqlar ölçü üçün yox, məna iyerarxiyası üçün seçilir: səhifədə adətən bir <h1>, onun altında <h2>, daha sonra <h3> olur.", "<strong> vacibliyi, <em> vurğunu göstərir. Siyahılar üçün <ul> (nöqtəli) və <ol> (nömrəli), daxilində isə <li> istifadə olunur."],
    { title: "Həyatdan bənzətmə: Kitabın fəsilləri", body: "h1 kitabın adı, h2 fəsil, h3 alt bölmə, p isə adi mətn abzaslarıdır." },
    "<h1>Kitab</h1>\n<h2>Fəsil 1</h2>\n<p><strong>Vacib</strong> qeyd və <em>vurğu</em>.</p>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>",
    [{ flag: "<h1>…<h6>", desc: "Başlıq səviyyələri (1 ən böyük).", example: "<h1>Əsas başlıq</h1>" }, { flag: "<ul> / <ol>", desc: "Sırasız və sıralı siyahılar.", example: "<ul><li>Bənd</li></ul>" }, { flag: "<strong> / <em>", desc: "Semantik vaciblik və vurğu.", example: "<strong>Diqqət</strong>" }],
    [{ title: "Addım-addım siyahı", code: "<ol>\n  <li>Fayl yarat</li>\n  <li>Kod yaz</li>\n  <li>Brauzerdə aç</li>\n</ol>", note: "Nömrələməni brauzer özü edir." }],
    [{ problem: "Yalnız böyük şrift üçün h1-i 10 dəfə işlətmək", solution: "Başlıq ölçüsünü CSS font-size ilə dəyiş, HTML-də düzgün ardıcıllıq saxla." }],
    { title: "Praktik tapşırıq", prompt: "Bir <h2>, bir abzas və 3 bəndlik nömrəli siyahı yaz.", hint: "<ol> və 3 ədəd <li> istifadə et.", answer: "<h2>Plan</h2>\n<p>Bu gün öyrənirəm:</p>\n<ol><li>HTML</li><li>CSS</li><li>JS</li></ol>" },
    ["h1–h6 iyerarxiyanı qurur.", "ul nöqtəli, ol nömrəli siyahıdır."]
  );

  add(3, "html-core", "HTML Əsasları", "Linklər və şəkillər", "6 dəq", "Başlanğıc",
    ["<a> teqi ilə daxili, xarici və səhifədaxili link yaradacaqsan.", "<img> teqində alt atributunun niyə vacib olduğunu biləcəksən.", "target=\"_blank\" ilə rel=\"noopener noreferrer\" təhlükəsizlik qaydasını tətbiq edəcəksən."],
    ["<a> (anchor) istifadəçini başqa səhifəyə və ya eyni səhifədəki #id bölməsinə aparır.", "<img> özü-özünü bağlayan teqdir. src şəklin yolunu, alt isə şəkil yüklənməyəndə və ekran oxuyucular üçün mətn izahını verir."],
    { title: "Həyatdan bənzətmə: Qapı və foto çərçivə", body: "<a> otaqdan-otağa keçid qapısıdır, <img> isə divardakı şəkildir (alt — şəklin altındakı kiçik yazı)." },
    "<a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN</a>\n<img src=\"foto.jpg\" alt=\"Bakı bulvarının görüntüsü\" width=\"400\" loading=\"lazy\">",
    [{ flag: "href", desc: "Linkin hədəf ünvanı.", example: "<a href=\"#haqqimizda\">Keç</a>" }, { flag: "alt", desc: "Şəkil üçün əlçatan mətn təsviri.", example: "alt=\"Loqo\"" }, { flag: "loading=\"lazy\"", desc: "Ekran kənarındakı şəkilləri gec yükləyir.", example: "loading=\"lazy\"" }],
    [{ title: "Təhlükəsiz xarici link", code: "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Sayt</a>", note: "Yeni tabda açılır." }],
    [{ problem: "alt atributunu boş/səhv unutmaq", solution: "Məna daşıyan hər şəklə aydın alt mətni yaz; dekorativ şəkillərdə alt=\"\" qoy." }],
    { title: "Praktik tapşırıq", prompt: "Təhlükəsiz yeni tab linki və alt mətnli lazy şəkil yaz.", hint: "rel=\"noopener noreferrer\" və loading=\"lazy\".", answer: "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Bax</a>\n<img src=\"pic.jpg\" alt=\"Nümunə şəkil\" loading=\"lazy\">" },
    ["Xarici _blank linklərə rel=\"noopener noreferrer\" əlavə et.", "Hər <img>-də alt atributu olsun."]
  );

  add(4, "html-core", "HTML Əsasları", "Semantik HTML", "6 dəq", "Başlanğıc",
    ["header, nav, main, section, article, aside və footer teqlərini düzgün seçəcəksən.", "Hər şeyi <div> ilə yazmağın zərərini anlayacaqsan."],
    ["Semantik teqlər məzmunun rolunu həm brauzerə, həm axtarış sistemlərinə (SEO), həm də ekran oxuyuculara açıq bildirir. Kodun oxunaqlılığı da xeyli artır."],
    { title: "Həyatdan bənzətmə: Etiketli qutular", body: "10 dənə adsız <div> qutusu yerinə üstündə <header>, <nav>, <main>, <footer> yazılan qutuları dərhal tapırsan." },
    "<header><h1>Bloq</h1></header>\n<nav><a href=\"#\">Ana</a></nav>\n<main>\n  <article><h2>Məqalə</h2><p>Mətn</p></article>\n</main>\n<footer>© 2026</footer>",
    [{ flag: "<header>", desc: "Səhifə və ya bölmə başlığı.", example: "<header>...</header>" }, { flag: "<main>", desc: "Səhifənin tək əsas məzmunu.", example: "<main>...</main>" }, { flag: "<article>", desc: "Müstəqil məqalə və ya kart.", example: "<article>...</article>" }],
    [{ title: "Əlçatan düymə vs div", code: "<button type=\"button\">Göndər</button>", note: "div yerinə button klaviatura və Enter/Space dəstəyini hazır verir." }],
    [{ problem: "Kliklənən elementi <div onclick=...> kimi yazmaq", solution: "Həmişə <button> (əməliyyat) və ya <a href> (naviqasiya) istifadə et." }],
    { title: "Praktik tapşırıq", prompt: "header, nav, main və footer ilə mini səhifə skeleti yaz.", hint: "Hər bölmə öz semantik teqində olsun.", answer: "<header><h1>Sayt</h1></header>\n<nav><a href=\"#\">Ana</a></nav>\n<main><section><h2>Haqqımızda</h2></section></main>\n<footer>Əlaqə</footer>" },
    ["Semantik teqlər SEO və əlçatanlığı gücləndirir.", "Əməliyyat üçün <button>, keçid üçün <a> seç."]
  );

  add(5, "html-forms", "HTML Formalar və Media", "Formalar və input növləri", "7 dəq", "Orta",
    ["<form>, <label> və <input> bağlantısını quracaqsan.", "email, password, number, checkbox, radio və select növlərini seçəcəksən.", "required, minlength və placeholder kimi HTML5 yoxlamalarını işlədəcəksən."],
    ["Formalar istifadəçidən məlumat almaq üçündür. Hər input mütləq <label for=\"id\"> ilə əlaqələndirilməlidir — bu həm əlçatanlıq, həm də mobil toxunma rahatlığı verir."],
    { title: "Həyatdan bənzətmə: Bank anketi", body: "Hər xananın üstündə adı (<label>), içində nümunəsi (placeholder) və \"boş saxlama\" qeydi (required) olur." },
    "<form>\n  <label for=\"em\">E-poçt</label>\n  <input id=\"em\" type=\"email\" required placeholder=\"ad@misal.az\">\n  <button type=\"submit\">Göndər</button>\n</form>",
    [{ flag: "for / id", desc: "label-ı konkret input-a bağlayır.", example: "<label for=\"u\">Ad</label><input id=\"u\">" }, { flag: "required", desc: "Boş göndərməni bloklayır.", example: "required" }, { flag: "type=\"email\"", desc: "E-poçt formatını yoxlayır, mobildə @ klaviaturası açır.", example: "type=\"email\"" }],
    [{ title: "Seçim siyahısı (select)", code: "<label for=\"city\">Şəhər</label>\n<select id=\"city\">\n  <option value=\"baku\">Bakı</option>\n  <option value=\"ganja\">Gəncə</option>\n</select>", note: "name atributu backend/FormData üçün vacibdir." }],
    [{ problem: "label yazmadan yalnız placeholder-ə güvənmək", solution: "Yazmağa başlayanda placeholder itir; mütləq <label> əlavə et." }],
    { title: "Praktik tapşırıq", prompt: "E-poçt, şifrə (min 8 simvol) və Göndər düyməli forma yaz.", hint: "type=\"password\" minlength=\"8\" required.", answer: "<form>\n  <label for=\"e\">E-poçt</label><input id=\"e\" type=\"email\" required>\n  <label for=\"p\">Şifrə</label><input id=\"p\" type=\"password\" minlength=\"8\" required>\n  <button type=\"submit\">Daxil ol</button>\n</form>" },
    ["Hər input-un öz <label>-ı olmalıdır.", "HTML5 required/minlength/email ilkin yoxlamanı hazır verir."]
  );

  add(6, "html-forms", "HTML Formalar və Media", "Cədvəllər, Audio, Video və SVG", "6 dəq", "Orta",
    ["Semantik <table> (thead, tbody, th, td) quracaqsan.", "<video controls> və <audio controls> əlavə edəcəksən.", "Kiçik ikonlar üçün inline <svg> üstünlüyünü biləcəksən."],
    ["Cədvəllər yalnız tablo datası üçündür (sayt layout-u üçün CSS Grid/Flex istifadə olunur). SVG isə vektor qrafikadır — istənilən ölçüdə kəskin qalır."],
    { title: "Həyatdan bənzətmə: Vektor vs foto", body: "PNG şəkli 10x böyüdəndə piksellənir; SVG isə riyazi düstur olduğu üçün həmişə jilet kimi kəskindir." },
    "<table>\n  <thead><tr><th>Ad</th><th>Bal</th></tr></thead>\n  <tbody><tr><td>Əli</td><td>95</td></tr></tbody>\n</table>",
    [{ flag: "<thead>/<tbody>", desc: "Cədvəl başlığını və əsas hissəsini ayırır.", example: "<thead>...</thead>" }, { flag: "controls", desc: "Audio/video pleyer düymələrini göstərir.", example: "<video controls src=\"v.mp4\"></video>" }, { flag: "viewBox", desc: "SVG koordinat sahəsini təyin edir.", example: "<svg viewBox=\"0 0 24 24\">" }],
    [{ title: "Minimal SVG dairə", code: "<svg width=\"48\" height=\"48\" viewBox=\"0 0 48 48\" role=\"img\" aria-label=\"Yaşıl dairə\">\n  <circle cx=\"24\" cy=\"24\" r=\"20\" fill=\"#34D399\"/>\n</svg>", note: "Məna daşıyan SVG-yə aria-label ver." }],
    [{ problem: "Səhifə düzülüşü üçün <table> işlətmək", solution: "Layout üçün CSS Flexbox və Grid istifadə et." }],
    { title: "Praktik tapşırıq", prompt: "2 sütunlu (Dil, Tip) 2 sətirli semantik cədvəl yaz.", hint: "thead, tbody, th, td.", answer: "<table>\n  <thead><tr><th>Dil</th><th>Tip</th></tr></thead>\n  <tbody>\n    <tr><td>HTML</td><td>İşarələmə</td></tr>\n    <tr><td>CSS</td><td>Stil</td></tr>\n  </tbody>\n</table>" },
    ["Cədvəl yalnız məlumat üçündür.", "SVG hər ölçüdə kəskin qalan vektor qrafikadır."]
  );
})();
