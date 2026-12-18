# EnoTools: Production Readiness Plan

Audit: 2026-12-18. Basis: kode di `master` + perubahan logo yang belum di-commit.

## 1. Status saat ini

**Jalan**
- 20 tool client-side (encoding, text, developer, CSS, design, math, image), semua render lewat `ToolRenderer` (dynamic import, `ssr: false`).
- Home, `/tools`, `/categories`, `/category/[slug]`, `/tools/[slug]` (SSG, 38 halaman), `not-found`.
- Search ⌘K, dark mode (localStorage), responsive layout, metadata + OG + favicon/manifest (baru).
- `npm run build` sukses, `tsc --noEmit` bersih.

**Setengah jadi**
- Dark mode: toggle di `useEffect` tanpa inline script, jadi ada flash tema saat load.
- Manifest ada tapi bukan PWA (tanpa service worker). Ini memang di luar scope.
- README: Screenshots "Coming soon", link deploy Vercel masih `your-org`.

**Belum ada**
- Test (framework, script, satupun test case).
- CI/CD, `sitemap.xml`, `robots.txt`, `error.tsx`/`global-error.tsx`, security headers/CSP, monitoring/analytics.

**Asumsi**
- Tetap 100% client-side: tanpa auth, DB, API, atau secret. Area "Data" dan "Auth" jadi N/A.
- Domain target `enotools.dev` (sesuai `metadataBase`), hosting Vercel (sesuai README).
- "Production ready" = aman, stabil, terukur, dan bisa di-deploy ulang otomatis. Bukan menambah tool baru.

## 2. Gap analysis

| # | Area | Temuan | Prioritas |
|---|------|--------|-----------|
| S1 | Keamanan | `next@15.5.19` kena advisory **critical**. Ada juga high di `postcss`, `nanoid`, `source-map-js`, `sharp` dan moderate di `semver` (`npm audit --omit=dev`: 6 vuln). Fix tersedia di 15.5.x. | Blocker |
| S2 | Keamanan | **XSS di JWT Decoder**: `syntaxHighlight()` (`JwtDecoder.tsx:141`) menyisipkan string payload ke `dangerouslySetInnerHTML` tanpa escape HTML. Token berisi `"<img src=x onerror=...>"` akan dieksekusi. | Blocker |
| S3 | Keamanan | **XSS di Markdown Editor**: `marked.parse()` tanpa sanitizer, hasilnya langsung ke `dangerouslySetInnerHTML` (`MarkdownEditor.tsx:198`). Saat ini self-XSS, tapi jadi berbahaya begitu ada fitur share/prefill. | Blocker |
| S4 | Keamanan | Tidak ada security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`, `Permissions-Policy`) di `next.config.ts`. | Penting |
| S5 | Keamanan | Regex Tester bisa freeze tab (ReDoS dari input user sendiri). | Nice to have |
| S6 | Keamanan | Upload file (Base64, Hash, Palette, QR logo) tanpa batas ukuran, file besar bisa membuat tab hang. | Nice to have |
| D1 | Data | Tidak ada DB/backup/migrasi karena app stateless. Hanya `localStorage` untuk tema. | N/A |
| Q1 | Kualitas | Nol test. Logic murni (MD5, base64, slug, case, unit, timestamp, JWT parse) belum terverifikasi. | Blocker |
| Q2 | Kualitas | Tidak ada `error.tsx`/`global-error.tsx`. Error render di satu tool membuat seluruh halaman crash. | Penting |
| Q3 | Kualitas | `next lint` deprecated di Next 15.5 dan dihapus di 16. Lint masih pakai `FlatCompat`. | Nice to have |
| Q4 | Kualitas | Tidak ada error tracking (Sentry atau sejenisnya). | Penting |
| P1 | Performa | First Load JS 103–113 kB, semua halaman statis. Sudah baik. | OK |
| P2 | Performa | `<img>` di ColorPaletteExtractor/QR (warning lint). Wajar karena data URL. | Nice to have |
| P3 | Performa | Belum ada baseline Lighthouse/Core Web Vitals. | Penting |
| U1 | UX | Flash tema (FOUC) saat load di dark mode. | Penting |
| U2 | UX | Aksesibilitas lemah: banyak input tanpa `<label>`/`aria-label` (JwtDecoder, MarkdownEditor, UrlEncoder, WordCounter, HtmlEntities = 0). SearchModal tanpa `role="dialog"`/focus trap. | Penting |
| U3 | UX | Loading state untuk dynamic import tool belum dicek per tool. | Nice to have |
| R1 | Deployment | Tidak ada CI (lint, typecheck, test, build, audit) di GitHub/GitLab. | Blocker |
| R2 | Deployment | Dua remote (`origin` GitLab, `github` GitHub), tidak jelas mana yang sumber deploy. | Penting |
| R3 | Deployment | `sitemap.xml` dan `robots.txt` tidak ada, padahal README klaim "SEO optimized". | Penting |
| R4 | Deployment | Domain, analytics, dan uptime monitoring belum dikonfigurasi. | Penting |
| R5 | Deployment | `engines.node` tidak didefinisikan. | Nice to have |
| O1 | Dokumentasi | README: link deploy placeholder, screenshot kosong, tidak ada bagian test/CI/security policy. | Nice to have |
| O2 | Dokumentasi | Belum ada runbook rilis/rollback. | Nice to have |

## 3. Keputusan pengembangan

**Urutan dan alasan**
1. **Security dulu (S1–S3).** Celah critical dan XSS bisa dieksploitasi begitu situs publik. Fix-nya kecil dan jelas.
2. **Test + CI (Q1, R1).** Tanpa ini, setiap fix berikutnya berisiko regresi. Bug XSS ditangani TDD: test gagal dulu, baru fix.
3. **Hardening (S4, Q2, U1, U2, R3).** Kualitas yang terlihat oleh user dan crawler.
4. **Deploy + monitoring (R2, R4, Q4, P3).** Terakhir, setelah build terjamin hijau.

**Out of scope (sengaja ditunda)**
- Item Roadmap README: tool baru, favorites, history, PWA offline, share link, API, plugin system.
- Upgrade major: Next 16, Tailwind 4, ESLint 10, TS 7, lucide 1.x, marked/diff major.
- Auth, DB, backend apa pun.
- Redesign UI.

## 4. Rencana bertahap

### Fase 1: Fondasi keamanan dan test
| ID | Tugas | Usaha | Dep | Kriteria selesai |
|----|-------|-------|-----|------------------|
| F1 | Bump patch `next`, `eslint-config-next`, dan dependency transitif (`npm audit fix`, tanpa `--force`) | S | - | `npm audit --omit=dev` 0 critical/high, build hijau |
| F2 | Setup Vitest + script `test` | S | - | `npm test` jalan, minimal 1 test lulus |
| F3 | Test XSS JWT (gagal), lalu escape HTML di `syntaxHighlight` | S | F2 | Test payload `<img onerror>` tidak menghasilkan tag HTML |
| F4 | Test XSS Markdown (gagal), lalu sanitize output (DOMPurify) | S | F2 | `<script>`/`onerror` hilang dari output, markdown normal tetap render |
| F5 | Unit test logic murni: md5/sha, base64 UTF-8, slug, case, unit, timestamp, JWT parse | M | F2 | Coverage modul logic ≥ 70%, semua lulus |

### Fase 2: CI
| ID | Tugas | Usaha | Dep | Kriteria selesai |
|----|-------|-------|-----|------------------|
| C1 | Tentukan remote utama (lihat pertanyaan Q-2) | S | - | Diputuskan |
| C2 | Pipeline: `npm ci`, lint, `tsc --noEmit`, test, build, `npm audit --audit-level=high` | M | C1, F2 | Pipeline hijau di PR/push ke `master` |
| C3 | Migrasi `next lint` ke ESLint CLI + set `engines.node` | S | C2 | `npm run lint` tanpa deprecation warning |

### Fase 3: Hardening
| ID | Tugas | Usaha | Dep | Kriteria selesai |
|----|-------|-------|-----|------------------|
| H1 | Security headers + CSP di `next.config.ts` | M | F1 | securityheaders.com grade A, semua tool tetap jalan (cek manual 20 tool) |
| H2 | `error.tsx` + `global-error.tsx` | S | - | Error yang dipaksa di satu tool menampilkan fallback, header/footer tetap ada |
| H3 | Fix flash tema (inline script di `<head>`, aman terhadap CSP) | S | H1 | Reload dalam dark mode tanpa flash putih |
| H4 | `src/app/sitemap.ts` + `robots.ts` | S | - | `/sitemap.xml` memuat semua 38 URL, `/robots.txt` valid |
| H5 | A11y: label/aria di 5 tool tanpa label, `role="dialog"` + focus trap SearchModal | M | - | Lighthouse Accessibility ≥ 95 di home + 3 tool sampel |
| H6 | Batas ukuran file upload + timeout/worker regex (opsional) | M | - | File > batas memunculkan pesan error, tab tidak hang |

### Fase 4: Deploy dan operasional
| ID | Tugas | Usaha | Dep | Kriteria selesai |
|----|-------|-------|-----|------------------|
| D1 | Hubungkan repo ke Vercel, preview per PR | S | C2 | Preview URL otomatis di setiap PR |
| D2 | Domain `enotools.dev` + HTTPS | S | D1 | Domain resolve, cert valid |
| D3 | Analytics privacy-friendly (Vercel Analytics) + error tracking | S | D1 | Event dan error terlihat di dashboard |
| D4 | Uptime monitor + baseline Lighthouse | S | D2 | Alert aktif, skor Performance/SEO ≥ 90 tercatat |
| D5 | Update README (deploy link, screenshot, test/CI) + runbook rilis/rollback | S | D1 | README tanpa placeholder, runbook ada di `docs/` |

## 5. Risiko dan pertanyaan terbuka

**Risiko**
- CSP ketat bisa merusak tool yang pakai `data:`/`blob:` (QR, Palette, Base64 file) atau style inline. Mitigasi: CSP mode report-only dulu.
- `npm audit fix` bisa ikut menaikkan transitive dependency yang mengubah perilaku. Mitigasi: lakukan setelah test F5 ada, atau verifikasi manual.
- Tanpa test UI, regresi visual tidak tertangkap. E2E (Playwright) sengaja ditunda.

**Pertanyaan terbuka**
1. **Hosting:** tetap Vercel? Domain `enotools.dev` sudah dimiliki?
2. **Remote utama:** GitLab (`origin`) atau GitHub (`github`)? Ini menentukan CI (GitLab CI vs GitHub Actions).
3. **Analytics/error tracking:** boleh pakai layanan pihak ketiga, mengingat klaim "privacy first"? Atau cukup Vercel Analytics tanpa error tracking?
4. **Scope fitur:** setuju semua item Roadmap README ditunda sampai setelah go-live?
