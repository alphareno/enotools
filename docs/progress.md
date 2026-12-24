# Progress: EnoTools production readiness

Sumber rencana: `docs/production-plan.md`. Update file ini setelah tiap task.

## Asumsi

1. Rencana tidak diubah. Urutan fase: 1 Fondasi, 2 CI, 3 Hardening, 4 Deploy.
2. App tetap 100% client-side. Tanpa auth, DB, atau secret. Threat check fokus ke XSS, DoS lokal, dan supply chain.
3. Working tree punya perubahan logo yang belum di-commit (README, layout, Header, Footer, public/, docs/, icon, manifest). Perubahan ini harus di-commit terpisah dulu supaya "satu task, satu commit" tetap bersih. Menunggu keputusan.
4. F2 (Vitest) dan F4 (DOMPurify) menambah dependency baru. Menunggu persetujuan.
5. Task Fase 4 (D1-D4) butuh akses Vercel/domain dan jawaban pertanyaan terbuka di plan. Tidak disentuh sebelum kamu bilang lanjut.
6. Dev server lokal jalan di port 3000. Saya pakai `npm run build` dan `tsc` untuk verifikasi, dan stop dev server kalau bentrok.

## Status

### Fase 1: Fondasi keamanan dan test
| ID | Tugas | Status |
|----|-------|--------|
| F1 | Bump patch next dan transitif (`npm audit fix`) | done |
| F2 | Setup Vitest + script `test` | done (belum di-commit, tunggu tes manual) |
| F3 | Test XSS JWT, lalu escape HTML | done (belum di-commit) |
| F4 | Test XSS Markdown, lalu sanitize | done (belum di-commit) |
| F5 | Unit test logic murni, coverage >= 70% | done (belum di-commit) |

### Fase 2: CI
| ID | Tugas | Status |
|----|-------|--------|
| C1 | Tentukan remote utama | done (GitLab `origin`, GitHub ditunda karena akun pernah suspend) |
| C2 | Pipeline CI | done (config valid, tapi pipeline pertama gagal: akun GitLab belum terverifikasi identitas. Belum pernah jalan sungguhan) |
| C3 | Migrasi `next lint`, set `engines.node` | done (belum di-commit) |

### Fase 3: Hardening
| ID | Tugas | Status |
|----|-------|--------|
| H1 | Security headers + CSP | done (CSP Report-Only, belum di-commit) |
| H2 | `error.tsx` + `global-error.tsx` | done (belum di-commit) |
| H3 | Fix flash tema | done (belum di-commit) |
| H4 | `sitemap.ts` + `robots.ts` | done (31 URL, belum di-commit) |
| H5 | A11y | done (Lighthouse a11y 100 di 5 halaman, belum di-commit) |
| H6 | Batas ukuran upload, regex timeout | done (upload 10 MB; regex timeout ditunda karena opsional, belum di-commit) |

### Fase 4: Deploy dan operasional
| ID | Tugas | Status |
|----|-------|--------|
| D1 | Vercel + preview per PR | ditunda (lihat bagian Ditunda) |
| D2 | Domain + HTTPS | ditunda |
| D3 | Analytics + error tracking | ditunda |
| D4 | Uptime + Lighthouse | ditunda (baseline Lighthouse a11y 100 sudah ada dari H5) |
| D5 | README + runbook | done (README tanpa placeholder `your-org`, `docs/runbook.md` baru) |

## Ditunda: deploy (D1 sampai D4)

Keputusan user: deploy dipikirkan di lain hari. Konteks supaya tidak hilang:

- **Akses:** Vercel MCP dan CLI `vercel` tersedia. Aksi production (deploy, domain, env) tetap butuh persetujuan eksplisit per langkah.
- **D1:** repo ada di GitLab (`origin`). Auto deploy per push butuh akun Vercel terhubung ke GitLab (OAuth di dashboard, dilakukan user). Alternatif: deploy preview lewat CLI dari lokal. Urutan yang disarankan: preview dulu, production belakangan.
- **D2:** domain `enotools.dev` belum dikonfirmasi dimiliki. Kalau sudah, user mengubah DNS di registrar. Kalau belum, pembelian butuh konfirmasi user (biaya).
- **D3:** `@vercel/analytics` adalah dependency baru, tanya dulu. Pertimbangkan klaim "privacy first". Error tracking pihak ketiga (Sentry dll) butuh akun dan keputusan privasi.
- **D4:** Vercel MCP tidak punya uptime monitor. Opsi: UptimeRobot (butuh akun dan API key) atau scheduled pipeline GitLab yang `curl` situs. Lighthouse CI bisa lewat job GitLab.
- **Sebelum deploy:** pipeline GitLab belum pernah jalan sungguhan (hanya disimulasikan lokal). Cek CSP manual di 20 tool sebelum mode enforce.
- Pertanyaan terbuka plan yang masih ada: hosting tetap Vercel, kepemilikan domain, scope fitur Roadmap setelah go-live.

## Sisa risiko (dari review keamanan)

CSP Report-Only dan `script-src 'unsafe-inline'`, ReDoS Regex Tester, 3 vuln dev-only di `npm audit` penuh, regex timeout (S5) ditunda. Detail di `docs/security-review.md`.

## Redesign: "Tool Inventory" (di luar plan awal, atas permintaan user)

Status: selesai di working tree, belum di-commit (tunggu user bilang "commit").

- Konsep: HUD game. Panel mandiri (dock, navbar, hero, featured, inventory, sidebar, footer) melayang di atas latar pegboard. Judul panel berupa tab di tepi atas. Tool tampil sebagai slot inventory bernomor, dengan 4 slot kosong sebagai tanda katalog bertambah.
- Aksen: satu warna ungu (mengikuti logo). Dark jadi tampilan utama, light tersedia (kertas hangat).
- Token: variabel CSS di `src/app/globals.css`, ramp `surface` di `tailwind.config.ts` diganti netral gunmetal, sehingga 20 tool ikut berubah tanpa diedit satu per satu.
- Font self-host lewat `next/font/local` (Big Shoulders Display, Barlow Semi Condensed, JetBrains Mono). Link Google Fonts dihapus, jadi CSP tidak lagi mengizinkan `fonts.googleapis.com` dan `fonts.gstatic.com` (test baru di `security-headers.test.ts`).
- Ikon: 20 ikon tool dan glyph UI digambar sendiri di `src/components/icons.tsx` (dipetakan per slug). Lucide masih dipakai di dalam komponen tool.
- Komponen baru: `Dock`, `Topbar`, `SearchProvider`, `Inventory`, `ToolSlot`, `AdSlot` (placeholder iklan 300x250 dan 728x90, ukuran tetap), `PageHead`, `OpenSearchButton`. Dihapus: `Header.tsx`, `ToolCard.tsx`.
- Copy: klaim "privacy first / data never leaves" diganti menjadi "tool tidak mengunggah input; iklan dimuat di frame terpisah". Klaim iklan di frame terpisah baru benar setelah iklan sungguhan dipasang lewat iframe. Em dash di teks situs dibersihkan (kecuali peta entity HTML).
- Verifikasi: `tsc` bersih, lint 0 error (2 warning `<img>` lama), 87 test lulus, build exit 0. Production di port 3100: Lighthouse accessibility 100, best practices 100, SEO 100 di `/`, `/tools`, `/tools/jwt-decoder`. Performance 82 (home), 85 (tools), 90 (jwt), CLS 0, TBT sekitar 600 ms pada throttling mobile. 0 error/warning console termasuk pelanggaran CSP Report-Only di 4 halaman.
- Poles bagian dalam 20 tool: kelas semantik baru di `globals.css` (`well`, `out`, `seg-group`, `seg-on/off`, `chip-on/off`, `field-label`, `well-title`, `tab-on`), dipasang lewat penggantian string di semua file `src/components/tools/*.tsx`. Kartu bergaris tipis jadi well, kotak output jadi socket, toggle jadi segmented control, tab garis bawah jadi tab chunky, select bawaan browser diberi panah sendiri, emoji diganti ikon gambar, warna biru default (preview CSS tool) jadi ungu. Dicek lewat screenshot semua 20 tool (dark), 3 tool di light, dan state hasil (JWT, JSON tree, Regex match).
- Sisa: TBT home bisa dikurangi; dua slot iklan masih placeholder dan butuh Privacy Policy, consent, dan pelonggaran CSP saat iklan sungguhan dipasang.
