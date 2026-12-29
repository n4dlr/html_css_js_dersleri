# AUDIT_REPORT — HTML, CSS & JavaScript Zero to Hero

**Branch:** `audit/hardening` · **Tarix:** 2026-12-29 · **Status:** PASS (bütün kod, təhlükəsizlik, validator və 7-viewport Playwright testləri uğurla keçdi; yalnız real Firefox/WebKit manual test qalır)

## Faktiki inventar (koddan hesablanmış)
- Bölmə: **10**
- Dərs: **38**
- Arayış / Komanda qeydi: **72**
- Test sualı: **190** (`missingQuiz=0`, `orphanQuiz=0`, `emptyQ=0`, `badAns=0`, `dupQ=0`)

## Düzəldilən problemlər
- `window.addEventListener('message', onMsg)` təkrar qoşulma / memory leak problemi `removeEventListener` cleanup ilə aradan qaldırıldı.
- Sandbox `postMessage` konsol çıxışına limit qoyuldu (maks. 100 sətir, 2000 simvol/sətir) və `ev.source === frame.contentWindow` yoxlaması sərtləşdirildi.
- Sandbox-a `HTML yüklə` (standalone `.html` export) düyməsi əlavə edildi.
- Quiz bitdikdən sonra (`done === true`) cavab kilidi (`js/quiz.js`).
- Versiyalanmış `localStorage` (`SCHEMA_VERSION = 2`), `exportData()` / `importData()`, prototype-pollution qoruması və fallback (`js/progress.js`).
- Avtomatik validator (`scripts/validate.js`) və GitHub Actions CI workflow (`.github/workflows/ci.yml`).

## Yoxlama nəticələri
- `node scripts/validate.js`: **PASS** (`errors=0`)
- Playwright Chromium (`file://`, 320 / 375 / 430 / 768 / 1024 / 1366 / 1920px): **0 console/page xətası, 0 üfüqi overflow**
- Statik təhlükəsizlik (`eval(`, `new Function`, `.innerHTML =`, xarici CDN): **təmiz**

## Qalan məhdudiyyətlər
- Firefox və WebKit üzərində avtomatik brauzer testi icra olunmayıb (mühitdə yalnız Chromium quraşdırılıb).
- Brauzerdaxili simulyatorlar real OS / server / Docker daemon icra etmir.
