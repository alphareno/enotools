# Runbook: rilis dan rollback

Status: deploy belum disiapkan (D1 sampai D4 ditunda). Dokumen ini berlaku setelah project terhubung ke Vercel.

## Sebelum rilis

Semua langkah harus lulus di lokal dan di pipeline GitLab:

```bash
npm ci
npm run lint
npx tsc --noEmit
npm test
npm run build
npm audit --omit=dev --audit-level=high
```

Cek manual singkat di build production (`npm start`): beranda, satu tool per kategori, mode dark, dan pencarian (Ctrl/Cmd+K).

## Rilis

1. Buka merge request ke `master`. Pipeline `verify` harus hijau.
2. Cek preview deployment (per MR) di Vercel.
3. Merge ke `master`. Vercel membuat production deployment otomatis.
4. Setelah deploy: buka situs, cek beranda, `/sitemap.xml`, `/robots.txt`, dan header lewat `curl -I <url>`.
5. Lihat CSP Report-Only di console browser. Tidak boleh ada pelanggaran baru.

## Rollback

Pilih salah satu:

- **Dashboard Vercel:** Deployments, pilih deployment stabil terakhir, Promote to Production.
- **CLI:** `vercel rollback` (atau `vercel promote <deployment-url>`).
- **Git:** `git revert <commit>` lalu merge lewat MR. Jangan force push ke `master`.

Setelah rollback, cek ulang beranda dan satu tool, lalu catat penyebabnya di `docs/progress.md`.

## Insiden keamanan

1. Rollback dulu, selidiki sesudahnya.
2. Kalau penyebabnya dependency: `npm audit`, naikkan versi, jalankan test, rilis ulang.
3. Catat temuan dan perbaikan di `docs/security-review.md`.

## Catatan rilis pertama

- Tidak ada secret atau environment variable. Jangan menambahkan tanpa review.
- CSP masih Report-Only. Mode enforce menunggu cek manual 20 tool.
- Domain `enotools.dev`, analytics, dan uptime monitor belum disiapkan (lihat bagian "Ditunda" di `docs/progress.md`).
