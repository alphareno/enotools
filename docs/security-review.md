# Security review: akhir Fase 3

Tanggal: 2026-12-18. Basis: working tree setelah H1 sampai H6. App 100% client-side, tanpa backend, DB, auth, atau secret.

## OWASP Top 10 (2021)

| # | Kategori | Status | Bukti |
|---|----------|--------|-------|
| A01 | Broken Access Control | N/A | Tidak ada auth, role, atau endpoint data. |
| A02 | Cryptographic Failures | Aman | Tidak ada data sensitif disimpan. `localStorage` hanya berisi `theme`. HSTS aktif. MD5/SHA-1 di Hash Generator adalah fitur, bukan pengamanan. |
| A03 | Injection | Aman | 4 titik `dangerouslySetInnerHTML`: theme script (string konstan), JWT x2 (di-escape, ada test), Markdown (DOMPurify, `form`, `input`, `style` dilarang, ada test). Tanpa `eval`, `new Function`, `document.write`. |
| A04 | Insecure Design | Risiko kecil | Regex Tester menjalankan pola user di main thread (ReDoS menghentikan tab sendiri). Ditunda, opsional di plan. |
| A05 | Security Misconfiguration | Sebagian | Header lengkap (nosniff, DENY, Referrer-Policy, Permissions-Policy, HSTS). CSP masih Report-Only, belum memblokir. Lihat sisa risiko. |
| A06 | Vulnerable Components | Aman untuk production | `npm audit --omit=dev`: 0 vuln. Audit penuh: 3 vuln dev-only (brace-expansion high, postcss-selector-parser moderate) lewat tooling eslint dan tailwind. |
| A07 | Identification and Auth Failures | N/A | Tidak ada auth. |
| A08 | Software and Data Integrity | Aman | Lockfile di-commit. CI memakai `npm ci --ignore-scripts`. Tanpa script pihak ketiga. Font Google dimuat lewat CSS, tanpa SRI. |
| A09 | Logging and Monitoring Failures | Terbuka | Belum ada error tracking atau monitoring (D3, D4). `error.tsx` hanya menampilkan digest, tidak membocorkan stack. |
| A10 | SSRF | N/A | Tidak ada request server-side. Tidak ada `fetch` di kode aplikasi. |

## Temuan yang diperbaiki di Fase 3

- Markdown preview meloloskan atribut `style` dan `<form action="https://...">` (phishing atau overlay). Diperbaiki di `src/lib/markdown.ts` dengan `FORBID_TAGS` dan `FORBID_ATTR`.
- Upload file tanpa batas (Base64, Hash, Palette, QR logo). Batas 10 MB lewat `src/lib/limits.ts`.

## Konfigurasi deployment

- `next.config.ts` memasang header via `src/lib/security-headers.ts`. Terverifikasi lewat `curl -I` di build production.
- `.gitlab-ci.yml`: tanpa secret, tanpa jadwal, timeout 15 menit, `--ignore-scripts`.
- Belum diperiksa: header di Vercel (D1), karena belum ada deployment.

## Sisa risiko

1. CSP Report-Only tidak memblokir apa pun. Perlu diubah ke `Content-Security-Policy` setelah cek manual 20 tool tanpa laporan pelanggaran. Sampel 4 halaman (home, QR, Markdown, Palette) bersih.
2. `script-src 'unsafe-inline'` diperlukan oleh inline script Next dan theme script. Nonce butuh rendering dinamis dan mematikan static export. Ditunda.
3. ReDoS di Regex Tester.
4. 3 vuln dev-only. Perbaikan butuh upgrade major eslint/tailwind (di luar scope).
