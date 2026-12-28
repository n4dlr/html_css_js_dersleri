/* ZERO TO HERO — JavaScript & Real Mini Layihələr (Dərs 19–32) */
window.WebGuide = window.WebGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.WebGuide.sections.push(
  { id: "js-core", title: "6. JS Əsasları", order: 7, tag: "JS", description: "Dəyişənlər, tiplər, operatorlar, şərtlər, döngülər və funksiyalar." },
  { id: "js-dom", title: "7. JS Data və DOM", order: 8, tag: "JS", description: "Massivlər, obyektlər, DOM seçimi, Events, Formalar və localStorage." },
  { id: "js-projects", title: "8. Müasir JS & Real Layihələr", order: 9, tag: "JS", description: "Async/Await, xəta idarəsi və 3 real mini layihə: Sayğac, Viktorina, To-Do." }
);

(function () {
  var L = window.WebGuide.lessons;
  function add(o) { o.track = "JS"; L.push(o); }

  add({
    id: 19, sectionId: "js-core", sectionTitle: "6. JS Əsasları", title: "JavaScript nədir? Dəyişənlər", readTime: "6 dəq", difficulty: "0-dan",
    goals: ["const, let və var fərqini izah edəcəksən.", "string, number, boolean, null, undefined tiplərini tanıyacaqsan.", "console.log ilə nəticəni yoxlayacaqsan."],
    explanation: ["JavaScript veb səhifənin beynidir. Dəyişən isə məlumatı müvəqqəti saxladığımız adlı qutudur. Müasir JS-də defolt olaraq const seç (sonradan dəyişməyəcək), qiyməti dəyişəcəksə let yaz."],
    analogy: { title: "Həyatdan bənzətmə: Etiketli qutular", body: "const möhürlü qutudur, let açılıb yenilənən qutudur." },
    glossary: [{ term: "String", def: "Dırnaq içində mətn: \"Salam\"." }, { term: "Boolean", def: "Yalnız true (doğru) və ya false (yanlış)." }],
    syntax: "const ad = \"Nadir\";\nlet bal = 10;\nbal += 5;\nconst aktiv = true;\nconsole.log(`${ad}: ${bal}`);",
    flags: [
      { flag: "const", desc: "Yenidən təyin olunmayan dəyişən.", example: "const PI = 3.14;" },
      { flag: "let", desc: "Dəyişə bilən blok dəyişəni.", example: "let say = 0;" },
      { flag: "typeof", desc: "Dəyərin tipini qaytarır.", example: "typeof ad // 'string'" }
    ],
    examples: [{ title: "1. Template literal", code: "const ad = \"Aysel\";\nconst yas = 20;\nconsole.log(`Salam, ${ad}! Yaş: ${yas}`);", note: "Ters dırnaq (`) içində ${...} işlənir." }],
    mistakes: [{ problem: "Hər yerdə köhnə var yazmaq", solution: "Təhlükəsiz blok scope üçün const/let seç." }],
    task: { title: "Tapşırıq: İlk dəyişənlər", prompt: "const seher = \"Bakı\" və let temp = 24 yaradıb console.log ilə çap et.", hint: "`${seher}: ${temp}°C`.", answer: "const seher = \"Bakı\";\nlet temp = 24;\nconsole.log(`${seher}: ${temp}°C`);" },
    summary: ["Defolt const, dəyişərsə let.", "console.log nəticəni tez görmək üçündür."],
    sandbox: { html: "<div class=\"card\"><h2>Console nəticəsinə aşağıda bax ↓</h2><p>JS kodunda ad və rəqəmi dəyişib yenidən işə sal!</p></div>", css: "body { font-family: system-ui, sans-serif; padding: 20px; background: #0f1e33; color: #e8f1fb; } .card { background: #162a45; padding: 18px; border-radius: 12px; }", js: "const ad = 'Bakı';\nlet derece = 22;\nderece += 3;\nconsole.log(`${ad} hava: ${derece}°C`);\nconsole.log('Tip:', typeof derece);" }
  });

  add({
    id: 20, sectionId: "js-core", sectionTitle: "6. JS Əsasları", title: "Operatorlar və şərtlər", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["=== ilə == fərqini izah edəcəksən.", "if / else if / else və ternary (? :) yazacaqsan."],
    explanation: ["=== həm dəyəri, həm tipi yoxlayır (5 === '5' false-dur). == isə tipləri gizlicə çevirdiyi üçün gözlənilməz bug yaradır. Qərar vermək üçün if / else işlədirik."],
    analogy: { title: "Həyatdan bənzətmə: Svetofor", body: "Yaşıl → keç (if), sarı → gözlə (else if), qırmızı → dayan (else)." },
    glossary: [{ term: "Ternary", def: "Qısa birsətirli şərt: şərt ? doğru : yanlış." }],
    syntax: "const bal = 75;\nconst netice = bal >= 50 ? \"Keçdi\" : \"Təkrar et\";\nconsole.log(netice);",
    flags: [
      { flag: "===", desc: "Dəyər və tip üzrə sərt bərabərlik.", example: "5 === \"5\" // false" },
      { flag: "&& / ||", desc: "Məntiqi VƏ / VƏ YA.", example: "a > 0 && b > 0" },
      { flag: "? :", desc: "Qısa şərt operatoru.", example: "ok ? 'Bəli' : 'Xeyr'" }
    ],
    examples: [{ title: "1. Qiymət hesablama", code: "const bal = 88;\nif (bal >= 90) console.log('A');\nelse if (bal >= 70) console.log('B');\nelse console.log('C');", note: "İlk doğru budaq icra edilir." }],
    mistakes: [{ problem: "Müqayisədə tək = yazmaq", solution: "Yoxlama üçün həmişə === yaz." }],
    task: { title: "Tapşırıq: Cüt ya tək?", prompt: "Ternary ilə ədədin cüt və ya tək olduğunu çap et.", hint: "n % 2 === 0.", answer: "const n = 7;\nconsole.log(n % 2 === 0 ? 'Cüt' : 'Tək');" },
    summary: ["Həmişə === və !== işlət."]
  });

  add({
    id: 21, sectionId: "js-core", sectionTitle: "6. JS Əsasları", title: "Döngülər (Loops)", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["for, for...of və while döngülərini seçəcəksən.", "break və continue davranışını biləcəksən."],
    explanation: ["Eyni işi 100 dəfə əl ilə yazmamaq üçün döngülər var. Massiv üzərində gəzmək üçün ən sadə və oxunaqlı yol for...of-dur."],
    analogy: { title: "Həyatdan bənzətmə: Konveyer lent", body: "Hər element qarşından keçdikcə eyni yoxlamanı təkrar edirsən." },
    glossary: [{ term: "İterasiya", def: "Döngünün bir addımı (bir dövrəsi)." }],
    syntax: "const diller = ['HTML', 'CSS', 'JS'];\nfor (const dil of diller) {\n  console.log(dil);\n}",
    flags: [
      { flag: "for...of", desc: "Massiv elementləri üzrə sadə döngü.", example: "for (const x of arr)" },
      { flag: "break", desc: "Döngüdən dərhal çıxır.", example: "if (x === 0) break;" },
      { flag: "continue", desc: "Yalnız cari addımı ötürür.", example: "if (x < 0) continue;" }
    ],
    examples: [{ title: "1. Cəm tapmaq", code: "let cem = 0;\nfor (let i = 1; i <= 5; i++) cem += i;\nconsole.log(cem); // 15", note: "1+2+3+4+5 = 15." }],
    mistakes: [{ problem: "while şərtini dəyişməyib sonsuz döngü yaratmaq", solution: "Sayğacı döngü içində mütləq artır/azalt." }],
    task: { title: "Tapşırıq: Cəm", prompt: "for...of ilə [10, 20, 30] cəmini hesabla.", hint: "let sum = 0;", answer: "let sum = 0;\nfor (const x of [10, 20, 30]) sum += x;\nconsole.log(sum);" },
    summary: ["Massiv üçün for...of ən təmiz döngüdür."]
  });

  add({
    id: 22, sectionId: "js-core", sectionTitle: "6. JS Əsasları", title: "Funksiyalar", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["function və arrow function (=>) yazacaqsan.", "Parametr, defolt dəyər və return işlədəcəksən."],
    explanation: ["Funksiya təkrar istifadə olunan kiçik kod maşınıdır. Ona giriş (parametr) verirsən, o işini görüb nəticəni (return) qaytarır."],
    analogy: { title: "Həyatdan bənzətmə: Şirəçəkən", body: "Meyvə (parametr) atırsan, hazır şirə (return) alırsan." },
    glossary: [{ term: "Parametr", def: "Funksiyanın qəbul etdiyi giriş dəyəri." }, { term: "Return", def: "Funksiyanın qaytardığı yekun nəticə." }],
    syntax: "const topla = (a, b = 0) => a + b;\nconsole.log(topla(4, 6)); // 10",
    flags: [
      { flag: "=>", desc: "Qısa arrow function sintaksisi.", example: "const kv = x => x * x;" },
      { flag: "return", desc: "Nəticəni geri qaytarır.", example: "return a + b;" }
    ],
    examples: [{ title: "1. Defolt parametrli salamlaşma", code: "const salam = (ad = 'Qonaq') => `Salam, ${ad}!`;\nconsole.log(salam());\nconsole.log(salam('Aysel'));", note: "Arqument verilməyəndə 'Qonaq' işlənir." }],
    mistakes: [{ problem: "{ } bloklu arrow funksiyada return unutmaq", solution: "Böyük blokda return açıq yazılmalıdır." }],
    task: { title: "Tapşırıq: Kvadrat", prompt: "Ədədin kvadratını qaytaran arrow funksiya yaz.", hint: "const kv = n => n * n;", answer: "const kv = n => n * n;\nconsole.log(kv(5));" },
    summary: ["Kiçik, tək iş görən funksiyalar yaz."]
  });

  add({
    id: 23, sectionId: "js-dom", sectionTitle: "7. JS Data və DOM", title: "Massivlər və obyektlər", readTime: "7 dəq", difficulty: "Orta",
    goals: ["map, filter və reduce istifadə edəcəksən.", "Obyekt destructuring ({ ad }) yazacaqsan."],
    explanation: ["Obyektlər ad-dəyər cütlükləridir ({ ad: 'Əli', yas: 25 }). Massivlər isə sıralı siyahılardır (['HTML', 'CSS']). map çevirir, filter süzür, reduce yekunlaşdırır."],
    analogy: { title: "Həyatdan bənzətmə: Süzgəc və etiket", body: "filter uyğunları saxlayır; map hər birinin üstünü yeniləyir." },
    glossary: [{ term: "Destructuring", def: "Obyekt/massivdən sahələri qısa yolla çıxarmaq." }],
    syntax: "const arr = [1, 2, 3, 4];\nconst cut = arr.filter(n => n % 2 === 0);\nconst ikiqat = cut.map(n => n * 2); // [4, 8]",
    flags: [
      { flag: ".map()", desc: "Yeni çevrilmiş massiv qaytarır.", example: "arr.map(x => x * 2)" },
      { flag: ".filter()", desc: "Şərtə uyanları süzür.", example: "arr.filter(x => x > 5)" },
      { flag: ".reduce()", desc: "Tək dəyərə yekunlaşdırır.", example: "arr.reduce((s,x)=>s+x,0)" }
    ],
    examples: [{ title: "1. Destructuring", code: "const user = { ad: 'Vəli', rol: 'Tələbə' };\nconst { ad, rol } = user;\nconsole.log(ad, rol);", note: "Çox oxunaqlıdır." }],
    mistakes: [{ problem: "Orijinal massivi səhvən dəyişmək", solution: ".map()/.filter() yeni massiv yaradır." }],
    task: { title: "Tapşırıq: Süzgəc", prompt: "[2, 7, 12, 4] massivindən > 5 olanları süz.", hint: ".filter(n => n > 5).", answer: "console.log([2, 7, 12, 4].filter(n => n > 5));" },
    summary: ["map çevirir, filter süzür, reduce yığır."]
  });

  add({
    id: 24, sectionId: "js-dom", sectionTitle: "7. JS Data və DOM", title: "DOM seçimi və təhlükəsiz dəyişmə", readTime: "7 dəq", difficulty: "Orta",
    goals: ["querySelector ilə element seçəcəksən.", "textContent, createElement və classList ilə XSS-siz DOM quracaqsan."],
    explanation: ["Brauzer HTML-i DOM ağacına çevirir. JS həmin ağacdakı elementi tapıb mətnini və sinfini dəyişir. İstifadəçi mətnini heç vaxt innerHTML-ə yazma — həmişə textContent işlət!"],
    analogy: { title: "Həyatdan bənzətmə: Canlı ağac", body: "HTML ağacın toxumudur; DOM canlı ağacdır; JS isə yarpaqları yeniləyən bağbandır." },
    glossary: [{ term: "DOM", def: "Document Object Model — brauzerin yaddaşdakı HTML ağacı." }, { term: "XSS", def: "innerHTML vasitəsilə zərərli skript yeridilməsi hücumu." }],
    syntax: "const h = document.querySelector('#title');\nh.textContent = 'Salam DOM!';\nh.classList.add('active');",
    flags: [
      { flag: "querySelector", desc: "CSS selektoru ilə ilk uyğun elementi tapır.", example: "document.querySelector('.card')" },
      { flag: "textContent", desc: "XSS-siz mətn oxu/yaz.", example: "el.textContent = 'Salam';" },
      { flag: "classList", desc: "add, remove, toggle sinif idarəsi.", example: "el.classList.toggle('open')" }
    ],
    examples: [{ title: "1. Yeni element əlavə etmək", code: "const li = document.createElement('li');\nli.textContent = 'Yeni maddə';\nlist.appendChild(li);", note: "Təhlükəsiz və sürətlidir." }],
    mistakes: [{ problem: "İstifadəçi mətnini innerHTML-ə yazmaq", solution: "Həmişə textContent seç." }],
    task: { title: "Tapşırıq: Element yarat", prompt: "Yeni <p> yaradıb mətnini 'Hazır!' et və body-yə əlavə et.", hint: "createElement('p'), textContent, appendChild.", answer: "const p = document.createElement('p'); p.textContent = 'Hazır!'; document.body.appendChild(p);" },
    summary: ["Mətn yazarkən həmişə textContent istifadə et."]
  });

  add({
    id: 25, sectionId: "js-dom", sectionTitle: "7. JS Data və DOM", title: "Hadisələr (Events)", readTime: "6 dəq", difficulty: "Orta",
    goals: ["click, input, submit və keydown hadisələrini tutacaqsan.", "e.preventDefault() ilə forma reload-unu dayandıracaqsan."],
    explanation: ["Veb saytı canlı edən əsas şey hadisələrdir: düyməyə klik, yazma (input), form göndərmə (submit) və klaviatura (keydown). addEventListener bu hadisələri dinləyir."],
    analogy: { title: "Həyatdan bənzətmə: Qapı zəngi", body: "addEventListener qapıdakı zəngdir; kimsə basanda (click) təyin etdiyin funksiya işə düşür." },
    glossary: [{ term: "Callback", def: "Hadisə baş verəndə çağırılan funksiya." }],
    syntax: "btn.addEventListener('click', () => {\n  console.log('Klikləndi!');\n});",
    flags: [
      { flag: "addEventListener", desc: "Hadisə dinləyicisi qoşur.", example: "el.addEventListener('input', fn)" },
      { flag: "preventDefault()", desc: "Defolt brauzer əməlini saxlayır.", example: "e.preventDefault();" }
    ],
    examples: [{ title: "1. Escape ilə bağlama", code: "document.addEventListener('keydown', e => {\n  if (e.key === 'Escape') console.log('Bağlandı');\n});", note: "Klaviatura əlçatanlığı üçün vacibdir." }],
    mistakes: [{ problem: "submit-də e.preventDefault() unutmaq", solution: "Səhifə yenilənib JS state-ini itirir." }],
    task: { title: "Tapşırıq: Canlı yazı", prompt: "input hadisəsində dəyəri console.log et.", hint: "inp.addEventListener('input', ...)", answer: "inp.addEventListener('input', () => console.log(inp.value));" },
    summary: ["Inline onclick yerinə addEventListener yaz."]
  });

  add({
    id: 26, sectionId: "js-dom", sectionTitle: "7. JS Data və DOM", title: "Formalar və localStorage", readTime: "6 dəq", difficulty: "Orta",
    goals: ["JSON.stringify/parse ilə obyekti saxlayacaqsan.", "try/catch ilə pozulmuş datadan qorunacaqsan."],
    explanation: ["localStorage səhifə bağlansa belə məlumatı brauzerdə saxlayır (yalnız mətn kimi). Obyekt və massivlər üçün JSON.stringify (yazanda) və JSON.parse (oxuyanda) lazımdır."],
    analogy: { title: "Həyatdan bənzətmə: Cib dəftəri", body: "Səhifəni bağlayıb açanda qeydlər yerində qalır." },
    glossary: [{ term: "JSON", def: "Məlumatları mətn kimi saxlamaq üçün standart format." }],
    syntax: "try {\n  localStorage.setItem('user', JSON.stringify({ ad: 'Nadir' }));\n  const u = JSON.parse(localStorage.getItem('user') || 'null');\n} catch (e) {}",
    flags: [
      { flag: "setItem/getItem", desc: "Açar-dəyər yazır və oxuyur.", example: "localStorage.getItem('theme')" },
      { flag: "JSON.stringify", desc: "Obyekti mətnə çevirir.", example: "JSON.stringify(obj)" }
    ],
    examples: [{ title: "1. Təhlükəsiz oxuma", code: "function load(k, fb) {\n  try { return JSON.parse(localStorage.getItem(k)) ?? fb; }\n  catch { return fb; }\n}", note: "Pozulmuş JSON saytı dayandırmır." }],
    mistakes: [{ problem: "localStorage-də parol saxlamaq", solution: "Yalnız tema, dil, irəliləyiş kimi qeyri-həssas datanı saxla." }],
    task: { title: "Tapşırıq: Tema saxla", prompt: "try/catch ilə 'theme' açarına 'light' yaz.", hint: "localStorage.setItem.", answer: "try { localStorage.setItem('theme', 'light'); } catch (e) {}" },
    summary: ["localStorage yalnız mətn saxlayır; try/catch ilə qoru."]
  });

  add({
    id: 27, sectionId: "js-projects", sectionTitle: "8. Müasir JS & Real Layihələr", title: "Asinxron JS (Promise / async)", readTime: "7 dəq", difficulty: "İrəli",
    goals: ["Promise və async/await məntiqini izah edəcəksən.", "try/catch ilə asinxron xətaları tutacaqsan."],
    explanation: ["Taymer və şəbəkə sorğuları vaxt aparır. async/await kodu bloklamadan oxunaqlı, ardıcıl sətirlər kimi yazmağa imkan verir."],
    analogy: { title: "Həyatdan bənzətmə: Kafe peyceri", body: "Sifariş verib kassada donmursan — hazır olanda siqnal cihazı (Promise) xəbər verir." },
    glossary: [{ term: "Promise", def: "Gələcəkdə tamamlanacaq (resolved) və ya xəta verəcək (rejected) nəticə." }],
    syntax: "async function yukle() {\n  try {\n    const data = await new Promise(r => setTimeout(() => r('Hazır!'), 400));\n    console.log(data);\n  } catch (e) { console.error(e); }\n}",
    flags: [
      { flag: "async", desc: "Funksiyanı asinxron edir.", example: "async function get() {}" },
      { flag: "await", desc: "Promise bitənə qədər gözləyir.", example: "const x = await task();" }
    ],
    examples: [{ title: "1. Gözləmə helper-i", code: "const sleep = ms => new Promise(r => setTimeout(r, ms));\nawait sleep(300);", note: "Oflayn da işləyir." }],
    mistakes: [{ problem: "async yazmadan await işlətmək", solution: "await yalnız async funksiya içində işləyir." }],
    task: { title: "Tapşırıq: Async salam", prompt: "200ms sonra 'OK' qaytaran async funksiya yaz.", hint: "new Promise + setTimeout.", answer: "async function ok() { return await new Promise(r => setTimeout(() => r('OK'), 200)); }" },
    summary: ["async/await + try/catch müasir standartdır."]
  });

  add({
    id: 28, sectionId: "js-projects", sectionTitle: "8. Müasir JS & Real Layihələr", title: "Xəta idarəsi və debug", readTime: "6 dəq", difficulty: "Orta",
    goals: ["try/catch/finally bloklarını quracaqsan.", "Boş catch-dən qaçıb aydın xəta mesajı verəcəksən."],
    explanation: ["Səhvlər qaçılmazdır — vacib olan onları səliqəli tutmaq və istifadəçiyə nə baş verdiyini və nə etməli olduğunu sadə dildə deməkdir."],
    analogy: { title: "Həyatdan bənzətmə: Təhlükəsizlik kəməri", body: "try/catch qəzanı yox etmir, amma bütün proqramın çökməsinin qarşısını alır." },
    glossary: [{ term: "Debug", def: "Koddakı xətanı addım-addım tapıb düzəltmək prosesi." }],
    syntax: "function bol(a, b) {\n  if (b === 0) throw new Error('Sıfıra bölmək olmaz');\n  return a / b;\n}",
    flags: [
      { flag: "try/catch", desc: "Xətanı tutub idarə edir.", example: "try { ... } catch (e) { ... }" },
      { flag: "finally", desc: "Hər halda sonda icra olunur.", example: "finally { cleanup(); }" },
      { flag: "throw", desc: "Yeni xəta yaradır.", example: "throw new Error('Mesaj')" }
    ],
    examples: [{ title: "1. Təhlükəsiz bölmə", code: "try { console.log(bol(10, 0)); }\ncatch (e) { console.log('Xəta:', e.message); }", note: "Proqram dayanmır." }],
    mistakes: [{ problem: "Boş catch {} yazmaq", solution: "Ən azı səbəbi qeyd et və ya istifadəçiyə bildir." }],
    task: { title: "Tapşırıq: Yaş yoxlaması", prompt: "Yaş mənfidirsə throw new Error edən funksiya yaz.", hint: "if (y < 0) throw ...", answer: "function checkAge(y) { if (y < 0) throw new Error('Yaş mənfi ola bilməz'); return y; }" },
    summary: ["Aydın xəta mesajı = peşəkar UX."]
  });

  add({
    id: 29, sectionId: "js-projects", sectionTitle: "8. Müasir JS & Real Layihələr", title: "Layihə 1: İnteraktiv Sayğac", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["State + click event + textContent birləşməsini real mini layihədə görəcəksən.", "Artır, Azalt və Sıfırla düymələrini quracaqsan."],
    explanation: ["Ən yaxşı öyrənmə yolu real layihə qurmaqdır! Bu mini layihədə tək bir `let count = 0;` dəyişəni ekrandakı rəqəmi idarə edir."],
    analogy: { title: "Həyatdan bənzətmə: Təsbeh sayğacı", body: "Hər basanda rəqəm artır, sıfırla basanda başa qayıdır." },
    glossary: [{ term: "State", def: "Tətbiqin cari vəziyyətini saxlayan məlumat (məs. count)." }],
    syntax: "let count = 0;\ninc.onclick = () => { count++; out.textContent = count; };",
    flags: [{ flag: "textContent", desc: "Ekrandakı rəqəmi yeniləyir.", example: "out.textContent = count;" }],
    examples: [{ title: "1. Rəng dəyişən sayğac", code: "out.style.color = count > 0 ? '#34d399' : count < 0 ? '#f87171' : '#e8f1fb';", note: "Müsbət yaşıl, mənfi qırmızı olur." }],
    mistakes: [{ problem: "Rəqəmi DOM-dan oxuyub mətn kimi '0' + 1 = '01' almaq", solution: "Həmişə JS dəyişənində (let count = 0) saxla." }],
    task: { title: "Tapşırıq: +5 düyməsi", prompt: "Sandbox-ı açıb sayğaca '+5' düyməsi əlavə et.", hint: "count += 5;", answer: "plus5.onclick = () => { count += 5; render(); };" },
    summary: ["State → render() döngüsü hər tətbiqin ürəyidir."],
    sandbox: { html: "<div class=\"box\">\n  <h1 id=\"n\">0</h1>\n  <div class=\"row\">\n    <button id=\"dec\">−1</button>\n    <button id=\"rst\">Sıfırla</button>\n    <button id=\"inc\">+1</button>\n  </div>\n</div>", css: "body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 220px; background: #07111f; color: #e8f1fb; }\n.box { text-align: center; background: #162a45; padding: 24px 32px; border-radius: 16px; border: 1px solid #304a69; }\nh1 { font-size: 3.5rem; margin: 0 0 12px; }\n.row { display: flex; gap: 8px; }\nbutton { padding: 10px 18px; border: 0; border-radius: 8px; font-weight: 700; cursor: pointer; background: #2496ed; color: #07111f; }", js: "let count = 0;\nconst out = document.getElementById('n');\nfunction render() {\n  out.textContent = count;\n  out.style.color = count > 0 ? '#34d399' : count < 0 ? '#f87171' : '#e8f1fb';\n}\ndocument.getElementById('inc').onclick = () => { count++; render(); console.log('Say:', count); };\ndocument.getElementById('dec').onclick = () => { count--; render(); console.log('Say:', count); };\ndocument.getElementById('rst').onclick = () => { count = 0; render(); console.log('Sıfırlandı'); };\nrender();" }
  });

  add({
    id: 30, sectionId: "js-projects", sectionTitle: "8. Müasir JS & Real Layihələr", title: "Layihə 2: Mini Viktorina", readTime: "7 dəq", difficulty: "Orta",
    goals: ["Obyekt massivindən sualları dinamik render edəcəksən.", "Düz/səhv cavabı və yekun balı göstərəcəksən."],
    explanation: ["Bu layihədə suallar massiv kimi saxlanır, JS düymələri yaradır, klikdə balı hesablayıb dərhal rəy verir."],
    analogy: { title: "Həyatdan bənzətmə: İmtahan kartı", body: "Hər kartda sual, 3 variant və düzgün cavab indeksi var." },
    glossary: [{ term: "Render", def: "Məlumatdan (data) ekrandakı HTML-i yaratmaq." }],
    syntax: "q.opts.forEach((txt, i) => {\n  const b = document.createElement('button');\n  b.textContent = txt;\n  b.onclick = () => check(i);\n});",
    flags: [{ flag: "forEach", desc: "Hər variant üçün düymə yaradır.", example: "opts.forEach(...)" }],
    examples: [{ title: "1. Cavab yoxlaması", code: "if (i === q.ans) { score++; msg.textContent = 'Doğrudur!'; }", note: "Dərhal əks-əlaqə verir." }],
    mistakes: [{ problem: "Əvvəlki düymələri təmizləməyi unutmaq", solution: "Hər render əvvəlində container.textContent = ''; yaz." }],
    task: { title: "Tapşırıq: Yeni sual əlavə et", prompt: "Sandbox-da quiz massivinə 3-cü sual əlavə edib sına.", hint: "{ q: '...', opts: [...], ans: 0 }", answer: "{ q: 'CSS açılışı?', opts: ['Cascading Style Sheets', 'Code Style'], ans: 0 }" },
    summary: ["Data-driven UI: HTML-i əl ilə təkrarlama, JS ilə yarat."]
  });

  add({
    id: 31, sectionId: "js-projects", sectionTitle: "8. Müasir JS & Real Layihələr", title: "Layihə 3: İnteraktiv To-Do", readTime: "8 dəq", difficulty: "Orta",
    goals: ["Forma submit, massiv idarəsi, tamamlandı işarəsi və silməni tək tətbiqdə birləşdirəcəksən.", "textContent ilə təhlükəsiz UI quracaqsan."],
    explanation: ["Bütün öyrəndiklərini birləşdirən klassik portfolio layihəsi: yaz → Əlavə et → üstünə kliklə tamamla → Sil. Hər addım state → render() ardıcıllığı ilə işləyir."],
    analogy: { title: "Həyatdan bənzətmə: Canlı qeyd dəftəri", body: "Yeni iş yazırsan, bitirəndə üstündən xətt çəkirsən." },
    glossary: [{ term: "CRUD", def: "Create, Read, Update, Delete — hər tətbiqin 4 əsas əməliyyatı." }],
    syntax: "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const t = inp.value.trim(); if (!t) return;\n  items.push({ text: t, done: false });\n  inp.value = ''; render();\n});",
    flags: [{ flag: "trim()", desc: "Boşluqları təmizləyir.", example: "inp.value.trim()" }, { flag: "splice()", desc: "Massivdən elementi silir.", example: "items.splice(i, 1)" }],
    examples: [{ title: "1. Tamamlandı keçidi", code: "item.done = !item.done; render();", note: "Boolean dəyəri tərsinə çevirir." }],
    mistakes: [{ problem: "Boş tapşırığın əlavə olunması", solution: "if (!t) return; ilə qarşısını al." }],
    task: { title: "Tapşırıq: Sandbox-da To-Do", prompt: "Aşağıdakı Sandbox düyməsi ilə To-Do tətbiqini açıb 2 tapşırıq əlavə et, birini tamamla, birini sil.", hint: "Sandbox-da sına →", answer: "Uğurla icra olundu!" },
    summary: ["CRUD + State + Event = real frontend tətbiqi."],
    sandbox: { html: "<div class=\"app\">\n  <h2>Tapşırıqlarım</h2>\n  <form id=\"f\"><input id=\"inp\" placeholder=\"Yeni iş...\" required><button>Əlavə et</button></form>\n  <ul id=\"list\"></ul>\n</div>", css: "body { font-family: system-ui, sans-serif; padding: 16px; background: #0f1e33; color: #e8f1fb; }\n.app { max-width: 360px; margin: 0 auto; }\nform { display: flex; gap: 8px; margin-bottom: 12px; }\ninput { flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #355478; background: #07111f; color: #fff; font-size: 16px; }\nbutton { padding: 10px 14px; border: 0; border-radius: 8px; background: #34d399; color: #07111f; font-weight: 700; cursor: pointer; }\nul { list-style: none; padding: 0; display: grid; gap: 6px; }\nli { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #162a45; border-radius: 8px; cursor: pointer; }\nli.done span { text-decoration: line-through; opacity: 0.6; }\nli button { background: #f87171; padding: 4px 10px; }", js: "const items = [{ text: 'HTML öyrən', done: true }, { text: 'CSS Flexbox məşq et', done: false }];\nconst f = document.getElementById('f'), inp = document.getElementById('inp'), list = document.getElementById('list');\nfunction render() {\n  list.textContent = '';\n  items.forEach((it, i) => {\n    const li = document.createElement('li');\n    if (it.done) li.classList.add('done');\n    const sp = document.createElement('span'); sp.textContent = it.text;\n    sp.onclick = () => { it.done = !it.done; render(); console.log('Dəyişdi:', it.text); };\n    const del = document.createElement('button'); del.textContent = '×'; del.type = 'button';\n    del.onclick = () => { items.splice(i, 1); render(); console.log('Silindi:', it.text); };\n    li.appendChild(sp); li.appendChild(del); list.appendChild(li);\n  });\n}\nf.addEventListener('submit', e => {\n  e.preventDefault(); const t = inp.value.trim(); if (!t) return;\n  items.push({ text: t, done: false }); inp.value = ''; render(); console.log('Əlavə edildi:', t);\n});\nrender();" }
  });

  add({
    id: 32, sectionId: "js-projects", sectionTitle: "8. Müasir JS & Real Layihələr", title: "Yekun: Növbəti addımlar (Hero yolu)", readTime: "5 dəq", difficulty: "Hamı üçün",
    goals: ["Zero-to-Hero səyahətini yekunlaşdıracaqsan.", "Git/GitHub, Fetch API və React/TypeScript-ə necə keçəcəyini biləcəksən."],
    explanation: [
      "Təbriklər! Sıfırdan başlayıb veb proqramlaşdırmanın üç sütununu — HTML, CSS və JavaScript — öyrəndin. İndi ən vacib addım hər gün kiçik real layihələr qurmaqdır.",
      "Növbəti mərhələdə tövsiyə olunan yol: 1) Öz portfolio saytını qur və GitHub Pages-də yayımla. 2) Fetch API ilə real JSON API-lardan data çək. 3) TypeScript və ya React/Vue kimi müasir alətlərə keç."
    ],
    analogy: { title: "Həyatdan bənzətmə: Velosiped sürmək", body: "Kitab oxumaqla velosiped öyrənilmir — yalnız hər gün sürməklə (kod yazmaqla) ustalaşırsan." },
    glossary: [{ term: "Portfolio", def: "Öz hazırladığın real layihələrin toplusu (iş tapmaq üçün ən güclü sübut)." }],
    syntax: "// Növbəti həftə planı:\n// 1. Portfolio saytı (HTML + CSS Grid)\n// 2. Kalkulyator (JS Events)\n// 3. GitHub Pages ilə onlayn yayım",
    flags: [
      { flag: "Git / GitHub", desc: "Kodunu saxlamaq və paylaşmaq.", example: "git push origin main" },
      { flag: "DevTools (F12)", desc: "Elements, Console və Network yoxlaması.", example: "F12" },
      { flag: "MDN Docs", desc: "Ən etibarlı rəsmi veb sənədləri.", example: "developer.mozilla.org" }
    ],
    examples: [{ title: "1. Gündəlik 30 dəqiqə qaydası", code: "10 dəq → oxu\n15 dəq → Sandbox-da dəyiş\n5 dəq  → mini test ver", note: "Davamlılıq uzun marafonlardan daha effektivdir." }],
    mistakes: [{ problem: "Yalnız video izləyib heç kod yazmamaq", solution: "Hər dərsdən sonra kodu öz əlinlə dəyişib sına." }],
    task: { title: "Son tapşırıq: İrəliləyişinə bax", prompt: "İrəliləyiş səhifəsini açıb tamamladığın dərsləri yoxla və ilk şəxsi sayt fikrini qeyd et.", hint: "Yuxarı menyu → İrəliləyiş.", answer: "Uğurlar, Hero! 🚀" },
    summary: ["Əsl inkişaf öz layihələrini quranda başlayır.", "Hər gün kiçik addımlarla davam et!"]
  });
})();
