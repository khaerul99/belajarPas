# Mini-PRD: BelajarPas Landing Page

## 1. Ringkasan Produk & Tujuan

BelajarPas mengajak pelajar mengerjakan kuis pengetahuan singkat yang berisi 8 soal Matematika, Bahasa Indonesia, dan PPKN. Hasilnya berupa skor total 0–100 serta nilai tiap mata pelajaran.

**Metrik utama:** CTR CTA menuju kuis. Catat sumber klik hero, final_cta, dan sticky_mobile.

## 2. User Flow

1. Pengunjung membuka landing page.
2. Hero menjelaskan kuis campuran gratis dan menampilkan tombol untuk memulai.
3. Pengunjung dapat membaca manfaat, cara kerja, dan bukti sosial.
4. CTA hero, final, atau sticky mobile mengirim event klik lalu membuka /kuis.
5. Pengunjung menjawab kuis, mengisi data diri, lalu melihat skor sesuai PRD-quiz.md.

## 3. Spesifikasi Tiap Section

| Section | Konten wajib | Interaksi |
| --- | --- | --- |
| Hero | Headline: “Uji Kemampuanmu dalam 2 Menit. Tiga Mata Pelajaran, Satu Skor.” Sub-headline menjelaskan kuis Matematika, Bahasa Indonesia, dan PPKN. CTA: “Ikuti Kuis Campuran Gratis”. Micro-copy: “Gratis • 8 soal • Nilai langsung keluar”. | CTA ke /kuis dan event cta_click placement hero. |
| Masalah | Materi terlalu umum, bingung mulai, jadwal belajar sulit dijaga. | Tidak ada. |
| Manfaat | Latihan 8 soal lintas mapel, skor total dari 100, nilai per mapel. | Tidak ada. |
| Cara Kerja | 1) Jawab 8 soal. 2) Isi nama dan email. 3) Lihat nilai total dan per mapel. | Tidak ada. |
| Bukti Sosial | 2–3 testimoni placeholder dan statistik “1.200+ pelajar terbantu” berlabel angka contoh sampai diverifikasi. | Tidak ada. |
| Final CTA | Ajakan singkat dan tombol “Mulai Kuis Sekarang”. | CTA ke /kuis dan event placement final_cta. |
| Sticky mobile CTA | Tombol “Mulai Kuis Campuran Gratis”, muncul setelah hero dilewati. | CTA ke /kuis dan event placement sticky_mobile. |

Placeholder analytics tidak boleh menghambat navigasi.

## 4. Spesifikasi Mobile & Responsivitas

- Mobile-first, responsif untuk mobile, tablet, dan desktop.
- Headline, sub-headline, CTA hero, dan micro-copy terlihat pada viewport minimum 320 × 568 CSS px tanpa scroll.
- Gunakan kontras tinggi, target sentuh minimum 44 × 44 CSS px, dan focus state keyboard.
- Hindari navigasi header rumit.
- Sticky CTA hanya tampil pada mobile setelah hero dilewati. Hormati safe area dan sisakan ruang agar bar tidak menutupi konten.

## 5. Struktur Folder & Komponen Frontend

- app/page.tsx menyusun Hero, Masalah, Manfaat, Cara Kerja, Bukti Sosial, dan Final CTA.
- components/landing berisi HeroSection, PainPointsSection, BenefitsSection, HowItWorksSection, SocialProofSection, FinalCTASection, StickyMobileCTA, dan CtaLink.
- CtaLink mengirim tracking placement dan menavigasi ke /kuis.
- StickyMobileCTA mengamati posisi hero dengan IntersectionObserver.
- Aplikasi kuis mengikuti PRD-quiz.md.

## 6. Out of Scope

Belum mencakup login, database, backend API, payment gateway, penyimpanan hasil permanen, email automation, leaderboard, bank soal dinamis, dan analytics produksi.

## 7. Acceptance Criteria

- [ ] CTA hero, final, dan sticky mobile menuju /kuis serta mencatat placement masing-masing.
- [ ] Hero menampilkan headline, sub-headline, CTA, dan micro-copy sesuai PRD.
- [ ] Section tampil berurutan sesuai spesifikasi.
- [ ] Konten hero muat pada viewport 320 × 568 CSS px.
- [ ] Sticky CTA mobile muncul setelah hero dilewati dan tidak menutupi konten.
- [ ] Tampilan responsif, kontras tinggi, dan dapat dioperasikan dengan keyboard.

