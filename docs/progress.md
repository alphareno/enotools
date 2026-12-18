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
| F1 | Bump patch next dan transitif (`npm audit fix`) | todo |
| F2 | Setup Vitest + script `test` | todo (butuh approval dependency) |
| F3 | Test XSS JWT, lalu escape HTML | todo |
| F4 | Test XSS Markdown, lalu sanitize | todo (butuh approval dependency) |
| F5 | Unit test logic murni, coverage >= 70% | todo |

### Fase 2: CI
| ID | Tugas | Status |
|----|-------|--------|
| C1 | Tentukan remote utama | blocked (butuh keputusan) |
| C2 | Pipeline CI | todo |
| C3 | Migrasi `next lint`, set `engines.node` | todo |

### Fase 3: Hardening
| ID | Tugas | Status |
|----|-------|--------|
| H1 | Security headers + CSP | todo |
| H2 | `error.tsx` + `global-error.tsx` | todo |
| H3 | Fix flash tema | todo |
| H4 | `sitemap.ts` + `robots.ts` | todo |
| H5 | A11y | todo |
| H6 | Batas ukuran upload, regex timeout | todo |

### Fase 4: Deploy dan operasional
| ID | Tugas | Status |
|----|-------|--------|
| D1 | Vercel + preview per PR | todo |
| D2 | Domain + HTTPS | todo |
| D3 | Analytics + error tracking | todo |
| D4 | Uptime + Lighthouse | todo |
| D5 | README + runbook | todo |
