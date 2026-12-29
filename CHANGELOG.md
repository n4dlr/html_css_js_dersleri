# CHANGELOG — HTML, CSS & JavaScript Zero to Hero

## [audit/hardening] — 2026-12-29
### Fixed & Added
- `window.addEventListener('message', onMsg)` təkrar qoşulma / memory leak problemi `removeEventListener` cleanup ilə aradan qaldırıldı.
- Sandbox `postMessage` konsol çıxışına limit qoyuldu (maks. 100 sətir, 2000 simvol/sətir) və `ev.source === frame.contentWindow` yoxlaması sərtləşdirildi.
- Sandbox-a `HTML yüklə` (standalone `.html` export) düyməsi əlavə edildi.
- Quiz bitdikdən sonra (`done === true`) cavab kilidi (`js/quiz.js`).
- Versiyalanmış `localStorage` (`SCHEMA_VERSION = 2`), `exportData()` / `importData()`, prototype-pollution qoruması və fallback (`js/progress.js`).
- Avtomatik validator (`scripts/validate.js`) və GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- Əlavə sənədlər: `AUDIT_REPORT.md`, `TESTING.md`, `SECURITY.md`, `ARCHITECTURE.md`.

## [phase2/engineering] — 2026-12-29
- Hər `Run`-da iframe yenidən yaradılması, `console.error`, strict `postMessage` sxemi, `MAX_DOC_BYTES=100000`, 5/5 Playwright security testi, strict `validate.js` + `validation-report.json`.
