# Mini-PRD: BelajarPas Landing Page

## 1. Ringkasan Produk & Tujuan

**Produk:** BelajarPas, layanan edukasi yang membantu pelajar menyusun cara belajar sesuai kebutuhan.

**Tujuan halaman:** Mengarahkan pengunjung untuk memulai **Kuis Gaya Belajar Gratis** selama 2 menit dan menerima rekomendasi rencana belajar personal.

**Metrik utama:** CTR CTA menuju kuis = jumlah klik CTA / jumlah sesi halaman. Catat klik per penempatan (`hero`, `final`, `sticky_mobile`) agar performanya dapat dibandingkan.

**Audiens:** Pelajar yang belajar mandiri, kesulitan memilih materi, menentukan langkah awal, atau menjaga rutinitas belajar.

**Asumsi implementasi:** React/Next.js dengan Tailwind CSS, mobile-first, dan komponen section modular. URL kuis disediakan melalui konfigurasi `QUIZ_URL`; gunakan placeholder yang mudah diganti sampai URL final tersedia.

## 2. User Flow

1. Pengunjung membuka landing page dari perangkat mobile, tablet, atau desktop.
2. Di hero, pengunjung membaca headline dan sub-headline, lalu melihat CTA dan micro-copy tanpa scroll pada viewport mobile yang didukung.
3. Pengunjung dapat scroll untuk memahami masalah, manfaat, cara kerja, dan bukti sosial.
4. CTA tetap mudah dijangkau melalui sticky bottom bar di mobile setelah hero keluar dari viewport.
5. Pengunjung menekan CTA hero, sticky mobile, atau final CTA.
6. Frontend mengirim event klik dengan penempatan CTA, lalu menavigasi ke `QUIZ_URL`.

## 3. Spesifikasi Tiap Section

| Urutan / Section | Konten wajib | Komponen UI | Interaksi |
| --- | --- | --- | --- |
| 1. Hero (above the fold) | Headline: **“Berhenti Belajar dengan Cara yang Salah. Temukan Metode Belajarmu dalam 2 Menit.”** Sub-headline: **“BelajarPas menyusun rencana belajar khusus sesuai gaya, target, dan waktu luangmu—tanpa materi yang membuang waktu.”** CTA: **“Ikuti Kuis Gaya Belajar Gratis”** Micro-copy: **“Gratis • Cuma 2 menit • Hasil langsung keluar”** | Headline, sub-headline, primary CTA, micro-copy. Tanpa navigasi header kompleks. | CTA membuka `QUIZ_URL`; kirim event `cta_click` dengan `placement: "hero"`. |
| 2. Masalah yang Diselesaikan | Tiga pain point: materi terlalu umum; bingung mulai dari mana; jadwal belajar berantakan. Jelaskan dampaknya secara singkat. | Section heading dan tiga kartu/list item dengan judul serta deskripsi pendek. | Tidak ada interaksi wajib. |
| 3. Manfaat Utama | Materi tepat sasaran; hemat waktu **15–30 menit/hari**; progres terukur. | Tiga benefit item, ikon opsional dan dekoratif. | Tidak ada interaksi wajib. |
| 4. Cara Kerja | 1) Isi kuis singkat. 2) Dapatkan peta belajar personal. 3) Mulai belajar & pantau hasil. | Tiga langkah bernomor, ditampilkan berurutan. | Tidak ada interaksi wajib. |
| 5. Bukti Sosial | Tampilkan 2–3 testimoni singkat. Sertakan statistik placeholder **“1.200+ pelajar terbantu”** dan tandai agar diganti data terverifikasi sebelum publikasi. | Kartu testimoni (kutipan, nama/label placeholder) dan blok statistik. | Tidak ada interaksi wajib. |
| 6. Penutup (Final CTA) | Headline penutup singkat, misalnya **“Mulai belajar dengan rencana yang lebih pas.”** CTA: **“Mulai Kuis Sekarang”** | Closing statement dan primary CTA. | CTA membuka `QUIZ_URL`; kirim event `cta_click` dengan `placement: "final"`. |

**Kontrak CTA:** Semua CTA mengarah ke URL kuis yang sama. Placeholder analytics harus aman ketika analytics belum terpasang sehingga navigasi tetap berjalan.

## 4. Spesifikasi Mobile & Responsivitas

- Terapkan layout mobile-first dengan breakpoint Tailwind untuk tablet dan desktop.
- Pada viewport target QA minimum **320 × 568 CSS px**, headline, sub-headline, CTA hero, dan micro-copy harus terlihat dalam satu layar tanpa scroll. Atur ukuran tipografi, line-height, jarak, dan padding agar muat.
- Gunakan kontras teks tinggi, ukuran teks yang nyaman dibaca, serta area sentuh tombol minimal 44 × 44 CSS px.
- Jangan tampilkan navigasi header kompleks; fokus visual utama adalah CTA kuis.
- Sticky bottom CTA hanya tampil di breakpoint mobile dan muncul otomatis setelah hero tidak lagi terlihat. Gunakan `IntersectionObserver` atau mekanisme setara; sembunyikan kembali saat hero terlihat.
- Sisakan ruang bawah konten agar sticky bar tidak menutupi section dan hormati safe area perangkat.
- Sticky CTA berlabel **“Mulai Kuis Gratis”**, menuju `QUIZ_URL`, dan mengirim `cta_click` dengan `placement: "sticky_mobile"`.
- Tablet dan desktop tetap menampilkan seluruh section dalam urutan yang ditentukan; sticky bar mobile tidak tampil.
- Gunakan semantik HTML, urutan heading logis, focus state keyboard, dan label CTA jelas.

## 5. Struktur Folder & Daftar Komponen Frontend

Contoh struktur Next.js App Router (sesuaikan jika proyek memakai React/Vite):

```text
src/
  app/
    page.tsx                 # Komposisi halaman dan metadata
    layout.tsx               # Root layout, font, global styles
    globals.css              # Tailwind directives dan token dasar
  components/
    sections/
      HeroSection.tsx
      PainPointsSection.tsx
      BenefitsSection.tsx
      HowItWorksSection.tsx
      SocialProofSection.tsx
      FinalCtaSection.tsx
    StickyMobileCta.tsx      # Visibilitas berdasarkan posisi hero
    CtaLink.tsx              # Navigasi + event tracking terpusat
  lib/
    analytics.ts             # Adapter placeholder untuk event analytics
    config.ts                # QUIZ_URL dan konfigurasi halaman
```

**Tanggung jawab komponen:**

- `page.tsx`: menyusun enam section sesuai urutan PRD dan menyediakan referensi elemen hero bagi sticky CTA.
- `CtaLink`: menerima label dan `placement`, mengirim `cta_click`, lalu membuka URL kuis.
- `StickyMobileCta`: mengamati hero dan merender CTA hanya saat hero telah dilewati pada layar mobile.
- Komponen section: menyajikan konten; navigasi kuis ditangani oleh `CtaLink`.
- `analytics.ts`: fungsi placeholder bertipe, misalnya `trackEvent("cta_click", { placement })`, yang dapat disambungkan ke analytics kelak.
- `config.ts`: memusatkan `QUIZ_URL`; jangan menyebarkan URL placeholder di banyak komponen.

## 6. Out of Scope

Fase ini mencakup landing page frontend dan placeholder event tracking. Hal berikut **belum dikerjakan**:

- Sistem login, akun, atau autentikasi.
- Database, backend, penyimpanan hasil, atau personalisasi berbasis data nyata.
- Payment gateway, checkout, atau penjualan berbayar.
- Isi, logika, scoring, dan halaman hasil kuis.
- Integrasi analytics produksi, dashboard, atau consent management.
- CMS, panel admin, dan pengelolaan testimoni/statistik.

## 7. Acceptance Criteria

- [ ] Implementasi mengikuti urutan Hero → Masalah → Manfaat → Cara Kerja → Bukti Sosial → Penutup.
- [ ] Hero memuat headline, sub-headline, CTA, dan micro-copy persis sesuai teks yang ditetapkan.
- [ ] Pada viewport 320 × 568 CSS px, seluruh konten hero termasuk CTA dan micro-copy terlihat tanpa scroll.
- [ ] Pain points menyebut materi terlalu umum, bingung mulai dari mana, dan jadwal berantakan.
- [ ] Manfaat menyebut materi tepat sasaran, 15–30 menit/hari, dan progres terukur.
- [ ] Cara kerja memuat ketiga langkah yang ditentukan secara berurutan.
- [ ] Bukti sosial menampilkan 2–3 testimoni dan statistik placeholder “1.200+ pelajar terbantu”, ditandai untuk verifikasi sebelum publikasi.
- [ ] Final CTA memuat headline penutup dan tombol “Mulai Kuis Sekarang”.
- [ ] CTA hero, final, dan sticky mobile menuju `QUIZ_URL` yang sama serta mengirim event dengan `placement` yang benar.
- [ ] Sticky CTA tampil di mobile setelah hero dilewati, tidak tampil saat hero terlihat, tidak menutupi konten, dan tidak tampil di tablet/desktop.
- [ ] Layout responsif; teks kontras, tombol mudah disentuh, dan CTA dapat dioperasikan dengan keyboard.
- [ ] Tidak ada navigasi header kompleks yang mengalihkan fokus dari kuis.
- [ ] Tidak ada fitur out-of-scope seperti login, database, pembayaran, atau implementasi isi kuis.
