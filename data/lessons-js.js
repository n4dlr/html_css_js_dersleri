/* JavaScript Bölmələri — Dərs 16–26 */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.WebGuide.sections.push(
  { id: "js-core", title: "JavaScript Əsasları", order: 6, tag: "JS", description: "Dəyişənlər, tiplər, şərtlər, döngülər və funksiyalar." },
  { id: "js-dom", title: "JS Data və DOM", order: 7, tag: "JS", description: "Massiv/obyekt metodları, DOM, Events, Formalar və localStorage." },
  { id: "js-modern", title: "Müasir JS və Layihə", order: 8, tag: "JS", description: "Async/Await, xəta idarəsi və interaktiv To-Do yekun layihəsi." }
);

(function () {
  var L = window.WebGuide.lessons;
  function add(id, sectionId, sectionTitle, title, time, diff, goals, explain, analogy, syntax, flags, ex, mistakes, task, summary) {
    L.push({ id: id, sectionId: sectionId, sectionTitle: sectionTitle, track: "JS", title: title, readTime: time, difficulty: diff, goals: goals, explanation: explain, analogy: analogy, syntax: syntax, flags: flags, examples: ex, mistakes: mistakes, task: task, summary: summary });
  }

  add(16, "js-core", "JavaScript Əsasları", "Dəyişənlər və tiplər", "6 dəq", "Başlanğıc",
    ["const, let və köhnə var fərqini biləcəksən.", "string, number, boolean, null, undefined tiplərini ayırd edəcəksən."],
    ["Defolt olaraq const seç (yenidən təyin olunmayacaq). Dəyəri dəyişəcəksə let yaz. Müasir JS-də var işlətməkdən qaç."],
    { title: "Həyatdan bənzətmə: Möhürlü və adi qutu", body: "const üzərinə başqa etiket yapışdırılmayan qutudur; let içini yeniləmək olan qutudur." },
    "const ad = \"Nadir\";\nlet bal = 10;\nbal += 5;\nconst aktiv = true;",
    [{ flag: "const", desc: "Yenidən təyin olunmayan dəyişən.", example: "const PI = 3.14;" }, { flag: "let", desc: "Blok daxilində dəyişə bilən dəyişən.", example: "let say = 0;" }, { flag: "typeof", desc: "Dəyərin tipini qaytarır.", example: "typeof ad // 'string'" }],
    [{ title: "Template literal", code: "const ad = \"Əli\";\nconsole.log(`Salam, ${ad}!`);", note: "Ters dırnaq `...` ilə dəyişəni rahat birləşdirirsən." }],
    [{ problem: "Hər yerdə var yazmaq", solution: "Block scope və təhlükəsizlik üçün const/let istifadə et." }],
    { title: "Praktik tapşırıq", prompt: "const ad və let yas yaradıb template literal ilə çap et.", hint: "`${ad} - ${yas}`.", answer: "const ad = \"Aysel\";\nlet yas = 22;\nconsole.log(`${ad} - ${yas}`);" },
    ["Defolt const, dəyişərsə let işlət."]
  );

  add(17, "js-core", "JavaScript Əsasları", "Operatorlar və şərtlər", "6 dəq", "Başlanğıc",
    ["=== ilə == fərqini izah edəcəksən.", "if / else if / else və ternary (? :) yazacaqsan."],
    ["=== həm dəyəri, həm tipi yoxlayır ('5' === 5 false-dur). == isə tipi gizlicə çevirdiyi üçün gözlənilməz bug yaradır."],
    { title: "Həyatdan bənzətmə: Svetofor", body: "Yaşıldırsa (if) keç, sarıdırsa (else if) hazırlaş, qırmızıdırsa (else) dayan." },
    "const bal = 75;\nconst netice = bal >= 50 ? \"Keçdi\" : \"Kəsildi\";",
    [{ flag: "===", desc: "Dəyər və tip üzrə sərt bərabərlik.", example: "5 === \"5\" // false" }, { flag: "&& / ||", desc: "Məntiqi VƏ / VƏ YA.", example: "a > 0 && b > 0" }, { flag: "? :", desc: "Qısa ternary şərti.", example: "ok ? 'Bəli' : 'Xeyr'" }],
    [{ title: "if / else nümunəsi", code: "if (score >= 90) console.log(\"A\");\nelse if (score >= 50) console.log(\"Keçdi\");\nelse console.log(\"Təkrar et\");", note: "İlk doğru şərt icra edilir." }],
    [{ problem: "Müqayisədə = (mənimsətmə) yazmaq", solution: "Yoxlama üçün həmişə === yaz." }],
    { title: "Praktik tapşırıq", prompt: "Ternary ilə ədədin cüt və ya tək olduğunu qaytar.", hint: "n % 2 === 0.", answer: "const tip = n % 2 === 0 ? \"Cüt\" : \"Tək\";" },
    ["Həmişə === və !== işlət."]
  );

  add(18, "js-core", "JavaScript Əsasları", "Döngülər", "5 dəq", "Başlanğıc",
    ["for, for...of və while döngülərini seçəcəksən.", "break və continue davranışını biləcəksən."],
    ["Massiv üzərində gəzmək üçün ən oxunaqlı yol for...of-dur. İndeks lazımdırsa klassik for işlədilir."],
    { title: "Həyatdan bənzətmə: Konveyer lent", body: "Hər element lentdən gəldikcə eyni əməliyyatı təkrar edir." },
    "const diller = [\"HTML\", \"CSS\", \"JS\"];\nfor (const dil of diller) {\n  console.log(dil);\n}",
    [{ flag: "for...of", desc: "Massiv elementləri üzrə sadə döngü.", example: "for (const x of arr)" }, { flag: "break", desc: "Döngüdən dərhal çıxır.", example: "if (x === 0) break;" }],
    [{ title: "1-dən 5-ə qədər cəm", code: "let cem = 0;\nfor (let i = 1; i <= 5; i++) cem += i;\nconsole.log(cem); // 15", note: "i hər addımda 1 artır." }],
    [{ problem: "while şərtini yeniləməyib sonsuz döngü yaratmaq", solution: "Sayğacı döngü içində mütləq yenilə." }],
    { title: "Praktik tapşırıq", prompt: "for...of ilə [2, 4, 6] ədədlərinin cəmini tap.", hint: "let sum = 0;", answer: "let sum = 0;\nfor (const n of [2, 4, 6]) sum += n;" },
    ["Massiv üçün for...of ən təmiz seçimdir."]
  );

  add(19, "js-core", "JavaScript Əsasları", "Funksiyalar", "6 dəq", "Başlanğıc",
    ["Adi function və arrow function (=>) yazacaqsan.", "Parametr, defolt dəyər və return məntiqini tətbiq edəcəksən."],
    ["Funksiya təkrarlanan kodu bir yerə yığıb adlandırır. return dəyəri geri qaytarır və funksiyanı bitirir."],
    { title: "Həyatdan bənzətmə: Şirəçəkən aparat", body: "Meyvə (parametr) atırsan, düyməyə basırsan, hazır şirə (return) alırsan." },
    "const topla = (a, b = 0) => a + b;\nconsole.log(topla(4, 6)); // 10",
    [{ flag: "=>", desc: "Qısa arrow function sintaksisi.", example: "const kv = x => x * x;" }, { flag: "return", desc: "Nəticəni çağırana qaytarır.", example: "return a + b;" }],
    [{ title: "Kiçik təmiz funksiya", code: "function salam(ad = \"Qonaq\") {\n  return `Salam, ${ad}!`;\n}", note: "Arqument verilməsə 'Qonaq' işlənir." }],
    [{ problem: "return yazmağı unudub undefined almaq", solution: "Böyük { } bloklu arrow funksiyada return açıq yazılmalıdır." }],
    { title: "Praktik tapşırıq", prompt: "Ədədin kvadratını qaytaran arrow funksiya yaz.", hint: "const kv = n => n * n;", answer: "const kv = n => n * n;" },
    ["Hər funksiya tək və aydın iş görməlidir."]
  );

  add(20, "js-dom", "JS Data və DOM", "Massivlər və obyektlər", "7 dəq", "Orta",
    ["map, filter və reduce metodlarını işlədəcəksən.", "Obyekt destructuring ilə sahələri rahat çıxaracaqsan."],
    ["Obyektlər key-value cütlükləri, massivlər isə sıralı siyahılardır. map yeni massiv yaradır, filter şərtə uyanları saxlayır."],
    { title: "Həyatdan bənzətmə: Süzgəc və etiketləyici", body: "filter yarımçıq məhsulları ayırır, map isə hər məhsulun üstünə qiymət yazır." },
    "const reqem = [1, 2, 3, 4];\nconst cut = reqem.filter(n => n % 2 === 0);\nconst ikiqat = cut.map(n => n * 2); // [4, 8]",
    [{ flag: ".map()", desc: "Hər elementi çevirib yeni massiv qaytarır.", example: "arr.map(x => x * 2)" }, { flag: ".filter()", desc: "Şərtə uyan elementləri süzür.", example: "arr.filter(x => x > 5)" }, { flag: "{ a, b }", desc: "Destructuring ilə sahə çıxarır.", example: "const { ad } = user;" }],
    [{ title: "Obyekt siyahısından adları almaq", code: "const users = [{ ad: \"Əli\" }, { ad: \"Vəli\" }];\nconst adlar = users.map(u => u.ad);", note: "Orijinal massiv dəyişmir." }],
    [{ problem: "Orijinal massivi səhvən mutasiya etmək", solution: "Yeni massiv üçün .map()/.filter() və ya [...arr] spread işlət." }],
    { title: "Praktik tapşırıq", prompt: "[1,5,10,15] massivindən > 5 olanları süz.", hint: ".filter(n => n > 5).", answer: "const boyuk = [1,5,10,15].filter(n => n > 5);" },
    ["map çevirir, filter süzür, reduce yekunlaşdırır."]
  );

  add(21, "js-dom", "JS Data və DOM", "DOM seçimi və dəyişmə", "7 dəq", "Orta",
    ["querySelector və querySelectorAll ilə element seçəcəksən.", "textContent, createElement və classList ilə təhlükəsiz DOM yeniləyəcəksən."],
    ["İstifadəçidən gələn mətni heç vaxt innerHTML ilə yazma — bu XSS hücumuna yol açır. Həmişə textContent və createElement istifadə et."],
    { title: "Həyatdan bənzətmə: Canlı ağac", body: "Brauzer HTML-i DOM ağacına çevirir; JS həmin ağacdakı budaqları tapıb rəngini və mətnini dəyişir." },
    "const btn = document.querySelector(\"#save\");\nbtn.textContent = \"Yadda saxlandı\";\nbtn.classList.add(\"is-done\");",
    [{ flag: "querySelector", desc: "CSS selektoru ilə ilk uyğun elementi tapır.", example: "document.querySelector('.card')" }, { flag: "textContent", desc: "Təhlükəsiz mətn yazmaq/oxumaq.", example: "el.textContent = msg;" }, { flag: "classList", desc: "add, remove, toggle sinif idarəsi.", example: "el.classList.toggle('is-open')" }],
    [{ title: "Yeni element yaratmaq", code: "const li = document.createElement(\"li\");\nli.textContent = \"Yeni tapşırıq\";\nlist.appendChild(li);", note: "Təhlükəsiz və sürətlidir." }],
    [{ problem: "İstifadəçi mətnini innerHTML-ə yazmaq (XSS)", solution: "Həmişə textContent istifadə et." }],
    { title: "Praktik tapşırıq", prompt: "#title elementinin mətnini dəyişib .active sinfi əlavə et.", hint: "textContent və classList.add.", answer: "const t = document.querySelector(\"#title\");\nt.textContent = \"Hazırdır\";\nt.classList.add(\"active\");" },
    ["DOM-a mətn yazanda həmişə textContent seç."]
  );

  add(22, "js-dom", "JS Data və DOM", "Hadisələr (Events)", "6 dəq", "Orta",
    ["addEventListener ilə click, input, submit və keydown tutacaqsan.", "e.preventDefault() ilə forma yenilənməsini dayandıracaqsan."],
    ["Events istifadəçinin hərəkətlərini (klik, yazı, klaviatura) JS funksiyasına bağlayır. HTML-də onclick yazmaq əvəzinə JS-də addEventListener işlət."],
    { title: "Həyatdan bənzətmə: Qapı zəngi", body: "addEventListener qapıya qoyulmuş zəngdir; kimsə basanda (click) təyin etdiyin reaksiya işləyir." },
    "btn.addEventListener(\"click\", (e) => {\n  console.log(\"Klikləndi:\", e.currentTarget);\n});",
    [{ flag: "addEventListener", desc: "Hadisə dinləyicisi əlavə edir.", example: "el.addEventListener('input', fn)" }, { flag: "preventDefault()", desc: "Brauzerin defolt davranışını (məs. submit reload) saxlayır.", example: "e.preventDefault();" }],
    [{ title: "Escape ilə pəncərə bağlama", code: "document.addEventListener(\"keydown\", (e) => {\n  if (e.key === \"Escape\") closeModal();\n});", note: "Klaviatura dostu UX." }],
    [{ problem: "submit hadisəsində e.preventDefault() unutmaq", solution: "Səhifə özbaşına yenilənir və JS nəticəsi itir." }],
    { title: "Praktik tapşırıq", prompt: "form submit-də reload-u dayandırıb console.log yaz.", hint: "e.preventDefault().", answer: "form.addEventListener(\"submit\", (e) => { e.preventDefault(); console.log(\"Göndərildi\"); });" },
    ["HTML-də inline onclick əvəzinə addEventListener işlət."]
  );

  add(23, "js-dom", "JS Data və DOM", "Formalar və localStorage", "6 dəq", "Orta",
    ["JSON.stringify və JSON.parse ilə obyekti yaddaşda saxlayacaqsan.", "try/catch ilə pozulmuş localStorage-dən saytı qoruyacaqsan."],
    ["localStorage səhifə yeniləndikdə belə məlumatı brauzerdə saxlayır (yalnız mətn). Obyekt və massivlər üçün JSON.stringify/parse lazımdır."],
    { title: "Həyatdan bənzətmə: Cib dəftəri", body: "Səhifəni bağlayıb açanda belə qeydlərin yerində qalır; try/catch isə dəftər cırıq olsa belə proqramın dayanmamasını təmin edir." },
    "try {\n  localStorage.setItem(\"user\", JSON.stringify({ ad: \"Nadir\" }));\n  const u = JSON.parse(localStorage.getItem(\"user\") || \"null\");\n} catch (e) { /* təhlükəsiz davam */ }",
    [{ flag: "setItem / getItem", desc: "Açar-dəyər yazır və oxuyur.", example: "localStorage.getItem('theme')" }, { flag: "JSON.stringify", desc: "Obyekti mətnə çevirir.", example: "JSON.stringify(obj)" }],
    [{ title: "Təhlükəsiz oxuma helper-i", code: "function load(key, fallback) {\n  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }\n  catch { return fallback; }\n}", note: "Pozulmuş JSON saytı çökdürmür." }],
    [{ problem: "localStorage-də parol/token kimi həssas data saxlamaq", solution: "localStorage XSS-ə açıqdır; yalnız tema, irəliləyiş kimi qeyri-həssas ayarları saxla." }],
    { title: "Praktik tapşırıq", prompt: "Tema seçimini try/catch ilə localStorage-də saxla.", hint: "localStorage.setItem(\"theme\", t).", answer: "try { localStorage.setItem(\"theme\", \"dark\"); } catch (e) {}" },
    ["localStorage yalnız mətn saxlayır; try/catch ilə qoru."]
  );

  add(24, "js-modern", "Müasir JS və Layihə", "Asinxron JS (Promise / async)", "7 dəq", "İrəli",
    ["Promise və async/await axınını izah edə biləcəksən.", "try/catch ilə asinxron xətaları tutacaqsan."],
    ["Şəbəkə sorğuları və taymerlər vaxt aparır. async/await kodu bloklamadan oxunaqlı, ardıcıl sətirlər kimi yazmağa imkan verir."],
    { title: "Həyatdan bənzətmə: Kafe siqnal cihazı", body: "Sifariş verib kassada donub durmursan — əlinə siqnal cihazı (Promise) verirlər, hazır olanda (await) götürürsən." },
    "async function yukle() {\n  try {\n    const cavab = await new Promise(r => setTimeout(() => r(\"Hazır!\"), 500));\n    console.log(cavab);\n  } catch (e) { console.error(e); }\n}",
    [{ flag: "async", desc: "Funksiyanın Promise qaytarmasını bildirir.", example: "async function get() {}" }, { flag: "await", desc: "Promise tamamlanana qədər gözləyir.", example: "const data = await task();" }],
    [{ title: "Taymer helper-i", code: "const gozle = ms => new Promise(res => setTimeout(res, ms));\nawait gozle(300);", note: "Oflayn şəraitdə də işləyir." }],
    [{ problem: "await yazıb funksiyanı async etməməyi unutmaq", solution: "await yalnız async funksiya (və ya ES modul) içində işləyir." }],
    { title: "Praktik tapşırıq", prompt: "200ms sonra 'OK' qaytaran async funksiya yaz.", hint: "new Promise(r => setTimeout(() => r('OK'), 200)).", answer: "async function test() {\n  return await new Promise(r => setTimeout(() => r(\"OK\"), 200));\n}" },
    ["async/await asinxron kodu oxunaqlı edir.", "Həmişə try/catch əlavə et."]
  );

  add(25, "js-modern", "Müasir JS və Layihə", "Xəta idarəetməsi və təmiz kod", "6 dəq", "Orta",
    ["try/catch/finally bloklarını düzgün quracaqsan.", "Kiçik funksiyalar və aydın adlandırma ilə oxunaqlı kod yazacaqsan."],
    ["Yaxşı xəta mesajı nə baş verdiyini və istifadəçinin nə etməli olduğunu deyir. Kodda təkrarlanan məntiqi kiçik helper funksiyalara ayır."],
    { title: "Həyatdan bənzətmə: Təhlükəsizlik kəməri", body: "try/catch qəzanın qarşısını almır, amma zərbənin bütün sistemi çökdürməsini önləyir." },
    "function bol(a, b) {\n  if (b === 0) throw new Error(\"Sıfıra bölmək olmaz\");\n  return a / b;\n}",
    [{ flag: "try / catch", desc: "Xətanı tutub səliqəli idarə edir.", example: "try { ... } catch (err) { ... }" }, { flag: "throw", desc: "Aydın xəta siqnalı qaldırır.", example: "throw new Error('Yanlış')" }],
    [{ title: "Boş catch-dən qaçmaq", code: "try { run(); } catch (err) { console.warn(\"Xəta:\", err.message); }", note: "Problemi gizlətmək debug-u çətinləşdirir." }],
    [{ problem: "Hər şeyi 300 sətirlik tək funksiyaya yığmaq", solution: "Məlumat, DOM render və event-ləri ayrı kiçik funksiyalara böl." }],
    { title: "Praktik tapşırıq", prompt: "Sıfıra bölməni yoxlayıb throw edən funksiya yaz.", hint: "if (b === 0) throw new Error(...).", answer: "const bol = (a, b) => { if (b === 0) throw new Error(\"0-a bölmək olmaz\"); return a / b; };" },
    ["Xətaları aydın mesajla idarə et.", "Kiçik, tək məsuliyyətli funksiyalar yaz."]
  );

  add(26, "js-modern", "Müasir JS və Layihə", "Yekun layihə: İnteraktiv To-Do", "8 dəq", "Orta",
    ["HTML forma, CSS Flexbox/Grid və JS DOM/localStorage-i tək layihədə birləşdirəcəksən.", "Əlavə et, tamamlandı işarələ və sil əməliyyatlarını təhlükəsiz (textContent) yazacaqsan."],
    ["Bütün öyrəndiklərini bir araya gətiririk: forma submit → massivə əlavə → localStorage-də saxla → DOM-u yenilə. Canlı nəticəni Sandbox tabında dərhal sına!"],
    { title: "Həyatdan bənzətmə: Mini tətbiq", body: "HTML sümük, CSS görünüş, JS isə yaddaş və davranışdır — üçü birlikdə işləyən real məhsul yaradır." },
    "form.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const text = input.value.trim();\n  if (!text) return;\n  items.push({ text, done: false });\n  input.value = \"\";\n  render();\n});",
    [{ flag: "trim()", desc: "Baş və sondakı boşluqları silir.", example: "input.value.trim()" }, { flag: "render()", desc: "State-dən DOM-u yenidən çəkir.", example: "render();" }],
    [{ title: "Təhlükəsiz siyahı elementi", code: "const li = document.createElement(\"li\");\nli.textContent = item.text;\nlist.appendChild(li);", note: "XSS təhlükəsi yoxdur." }],
    [{ problem: "Boş sətri siyahıya əlavə etmək", solution: "Əvvəl const text = input.value.trim(); if (!text) return; yoxla." }],
    { title: "Praktik tapşırıq", prompt: "Sandbox-da 'To-Do siyahısı' şablonunu seçib yeni tapşırıq əlavə et və tamamlandı işarələ.", hint: "Yuxarı menyudan Sandbox tabını aç.", answer: "Sandbox → 'To-Do' şablonu → İşə sal!" },
    ["State → localStorage → render() döngüsü müasir frontend-in təməlidir."]
  );
})();
