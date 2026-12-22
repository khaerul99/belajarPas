# Mini-PRD: Kuis Pengetahuan BelajarPas

## 1. Ringkasan Aplikasi & User Flow

**Tujuan:** menguji pengetahuan dasar pelajar dalam Matematika, Bahasa Indonesia, dan PPKN, lalu menampilkan nilai keseluruhan serta nilai per mata pelajaran.

**Alur:** CTA landing page membuka `/kuis` → jawab 8 soal (1 soal per layar) → isi nama dan email → submit valid → lihat skor. Pengguna dapat kembali untuk mengubah jawaban dan mengulang kuis dari awal.

**Komposisi soal:** 3 Matematika, 3 Bahasa Indonesia, 2 PPKN. Setiap soal memiliki empat opsi dan satu jawaban benar.

## 2. Draf Lengkap 8 Pertanyaan beserta Pilihan Jawaban

| ID | Mapel | Pertanyaan | Pilihan | Kunci & pembahasan |
| --- | --- | --- | --- | --- |
| Q1 | Matematika | Berapakah hasil dari 24 + 18? | A. 38 · B. 42 · C. 44 · D. 48 | **B. 42** — 24 + 18 = 42. |
| Q2 | Matematika | Berapakah hasil dari ¾ + ⅛? | A. ⅝ · B. ⅞ · C. 1 · D. 1⅛ | **B. ⅞** — ¾ = 6/8, jadi 6/8 + 1/8 = 7/8. |
| Q3 | Matematika | Satu pensil harganya Rp4.500. Berapa harga 6 pensil? | A. Rp24.000 · B. Rp26.000 · C. Rp27.000 · D. Rp30.000 | **C. Rp27.000** — 6 × Rp4.500 = Rp27.000. |
| Q4 | Bahasa Indonesia | Apa gagasan utama kalimat: “Setiap pagi, Rani menyiram tanaman di halaman agar tetap segar.”? | A. Rani menyiram tanaman setiap pagi. · B. Halaman Rani sangat luas. · C. Tanaman harus dipindahkan ke dalam rumah. · D. Rani membeli tanaman baru. | **A** — Kalimat terutama menjelaskan kegiatan Rani menyiram tanaman setiap pagi. |
| Q5 | Bahasa Indonesia | Manakah penulisan kata baku yang tepat? | A. Aktifitas · B. Aktivitas · C. Aktipitas · D. Aktifvitas | **B. Aktivitas** — Bentuk baku adalah “aktivitas”. |
| Q6 | Bahasa Indonesia | Kalimat “Angin malam berbisik di antara pepohonan” menggunakan majas apa? | A. Hiperbola · B. Metafora · C. Personifikasi · D. Litotes | **C. Personifikasi** — Sifat manusia “berbisik” diberikan kepada angin. |
| Q7 | PPKN | Contoh sikap yang sesuai dengan sila ketiga Pancasila adalah … | A. Memaksakan pendapat kepada teman · B. Bekerja sama dan menjaga kerukunan meski berbeda · C. Memilih teman hanya dari daerah yang sama · D. Mengabaikan hasil kesepakatan bersama | **B** — Sila Persatuan Indonesia mengajak kita menjaga kerukunan dalam keberagaman. |
| Q8 | PPKN | Keputusan bersama sebaiknya diambil melalui … | A. Musyawarah untuk mencapai mufakat · B. Keputusan satu orang tanpa berdiskusi · C. Mengikuti pendapat yang paling keras · D. Membatalkan diskusi bersama | **A** — Musyawarah untuk mufakat mencerminkan pengamalan sila keempat. |

## 3. Logika Penilaian & Tampilan Hasil

- Setiap jawaban benar bernilai 1; jawaban salah bernilai 0. Tidak ada pengurangan nilai.
- Nilai total: `round(jumlahBenar / 8 × 100)`, dalam rentang 0–100.
- Nilai mapel: `round(jumlahBenarMapel / jumlahSoalMapel × 100)`. Tampilkan jumlah benar dan nilai tiap mapel.
- Umpan balik nilai: 85–100 **Hebat sekali!**; 70–84 **Bagus, teruskan!**; 50–69 **Terus berlatih!**; 0–49 **Yuk, belajar lagi!**
- Hasil hanya muncul setelah form nama/email valid dan berhasil disubmit.
- Hasil menampilkan sapaan dengan nama, skor total `/100`, jumlah jawaban benar dari 8, nilai Matematika, Bahasa Indonesia, PPKN, dan umpan balik singkat.
- Payload simulasi `{ name, email, answers, result }` dicetak ke `console.log` saat submit valid.

## 4. Spesifikasi Form Nama & Email

- Form tampil otomatis setelah soal Q8 dijawab. Tidak boleh melewati form untuk melihat skor.
- Nama wajib diisi dan minimal 2 karakter sesudah `trim()`.
- Email wajib diisi, bebas spasi, dan mengikuti format praktis `nama@domain.tld`.
- Pesan error spesifik muncul di bawah field terkait; field dan pesan terhubung dengan atribut aksesibilitas.
- Tombol submit berlabel **“Lihat Nilai Kuis”**. Cegah double-submit saat proses berlangsung.

## 5. State & Struktur Komponen Frontend

- `stage`: `quiz`, `lead_form`, atau `result`.
- `currentQuestionIndex`: 0–7.
- `answers`: map `questionId -> optionId`.
- State form: `name`, `email`, `errors`, `isSubmitting`.
- `result`: nilai total, jumlah benar, serta breakdown nilai per mapel.
- `data/quizData.ts`: daftar soal, mapel, opsi, kunci jawaban, dan pembahasan.
- `lib/quizScoring.ts`: kalkulasi murni yang mengembalikan nilai total dan mapel.
- `QuizContainer`: mengatur urutan tahap, jawaban, validasi, kalkulasi, dan reset.
- `ProgressBar`, `QuestionCard`, `LeadForm`, `ResultView`: komponen tampilan untuk tiap bagian alur.

## 6. Out of Scope

Belum termasuk database, backend API, login, payment gateway, penyimpanan hasil permanen, email automation, leaderboard, timer, bank soal dinamis, dan analitik belajar lintas sesi.

## 7. Acceptance Criteria

- [ ] Terdapat tepat 8 soal: 3 Matematika, 3 Bahasa Indonesia, dan 2 PPKN.
- [ ] Tiap soal menampilkan satu pertanyaan dengan empat opsi dan hanya satu kunci jawaban benar.
- [ ] Satu soal tampil per layar, progress menunjukkan nomor dari 8, dan pengguna dapat kembali tanpa kehilangan jawaban.
- [ ] Setelah Q8, form nama/email tampil; hasil tidak tersedia sebelum form lolos validasi dan disubmit.
- [ ] Validasi nama dan email menampilkan error spesifik dan mencegah submit ganda.
- [ ] Nilai total sama dengan jumlah jawaban benar dibagi 8, dikali 100, lalu dibulatkan.
- [ ] Nilai per mapel sesuai jumlah benar terhadap jumlah soal mapel tersebut.
- [ ] Hasil menampilkan sapaan nama, nilai total dari 100, jawaban benar dari 8, breakdown tiga mapel, dan umpan balik rentang nilai.
- [ ] Payload simulasi mencakup nama, email, jawaban, dan seluruh hasil skor.
- [ ] Tombol ulangi menghapus state dan kembali ke soal pertama; tautan kembali menuju `/`.
- [ ] Kuis nyaman digunakan di mobile dan tidak memiliki horizontal overflow.

