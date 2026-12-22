# Mini-PRD: BelajarPas Mini Kuis

## 1. Ringkasan Aplikasi & User Flow

**Tujuan:** mengubah pengunjung landing page menjadi pengguna kuis gaya belajar singkat, lalu memberikan profil belajar dan saran praktis yang bisa langsung dicoba.

**Audiens:** pelajar yang ingin memahami pendekatan belajar yang terasa cocok bagi dirinya.

**Alur wajib:**

1. CTA di landing page membuka `/kuis`.
2. Tahap **Kuis** menampilkan satu dari delapan pertanyaan per layar. Pengguna memilih satu jawaban, dapat kembali untuk mengubah pilihan, dan melihat progres.
3. Setelah jawaban pertanyaan kedelapan dipilih, aplikasi berpindah otomatis ke tahap **Form Data Diri**. Hasil belum boleh ditampilkan.
4. Pengguna mengisi nama dan email. Setelah validasi berhasil, submit menyimpan data ke state client dan simulasi payload; aplikasi lalu menampilkan **Hasil & Tips**.
5. Pengguna dapat memilih **Ulangi Kuis** untuk menghapus state kuis dan kembali ke pertanyaan pertama, atau kembali ke landing page.

**Catatan produk:** kuis memberi rekomendasi awal untuk refleksi, bukan diagnosis ilmiah atau klaim bahwa setiap orang hanya memiliki satu gaya belajar.

## 2. Draf Lengkap 8 Pertanyaan Kuis beserta Pilihan Jawabannya

Setiap pertanyaan wajib dijawab dengan memilih satu opsi. Setiap opsi membawa satu kategori profil sebagai nilai `profileId`.

| ID | Pertanyaan | Opsi jawaban (`profileId`) |
| --- | --- | --- |
| Q1 | Saat mulai mempelajari topik baru, apa yang paling membantumu memahami gambaran besarnya? | A. Melihat diagram, peta konsep, atau contoh visual (`visual_terstruktur`); B. Mencoba contoh atau latihan langsung (`praktik_langsung`); C. Mendengar penjelasan lalu mendiskusikannya (`auditori_diskusi`); D. Membaca sendiri dan menulis rangkuman (`reflektif_mandiri`). |
| Q2 | Ketika penjelasan terasa rumit, apa langkah pertamamu? | A. Mengubahnya menjadi bagan atau daftar visual (`visual_terstruktur`); B. Mencari soal/contoh untuk dicoba (`praktik_langsung`); C. Bertanya atau menjelaskan ulang dengan suara (`auditori_diskusi`); D. Membaca ulang perlahan dan mencatat bagian penting (`reflektif_mandiri`). |
| Q3 | Bentuk catatan seperti apa yang paling mungkin kamu tinjau kembali? | A. Catatan berwarna dengan struktur, panah, atau mind map (`visual_terstruktur`); B. Langkah kerja, contoh, dan hasil percobaan (`praktik_langsung`); C. Poin diskusi atau penjelasan yang kuucapkan (`auditori_diskusi`); D. Rangkuman tertulis dengan pertanyaan untuk direnungkan (`reflektif_mandiri`). |
| Q4 | Bagaimana kamu paling suka berlatih sebelum ujian atau presentasi? | A. Meninjau diagram, kartu visual, atau ringkasan berlayout (`visual_terstruktur`); B. Mengerjakan latihan simulasi berulang (`praktik_langsung`); C. Melakukan tanya jawab atau belajar bersama (`auditori_diskusi`); D. Berlatih sendiri lalu mengevaluasi catatan (`reflektif_mandiri`). |
| Q5 | Jika punya 20 menit untuk belajar, kegiatan mana yang paling menarik bagimu? | A. Menyusun peta konsep ringkas (`visual_terstruktur`); B. Mengerjakan satu tantangan atau latihan (`praktik_langsung`); C. Mendengar penjelasan singkat dan membahasnya (`auditori_diskusi`); D. Membaca satu bagian lalu menulis inti pemahamanku (`reflektif_mandiri`). |
| Q6 | Apa yang membuatmu merasa sudah memahami sebuah materi? | A. Aku dapat melihat hubungan antarkonsep dalam diagram (`visual_terstruktur`); B. Aku dapat menerapkan materi untuk menyelesaikan contoh (`praktik_langsung`); C. Aku dapat menjelaskan atau mendiskusikannya dengan lancar (`auditori_diskusi`); D. Aku dapat menuliskan kembali pemahamanku dengan kata-kataku sendiri (`reflektif_mandiri`). |
| Q7 | Saat kehilangan fokus, cara mana yang paling membantumu kembali belajar? | A. Merapikan tampilan catatan dan menandai poin penting (`visual_terstruktur`); B. Beralih ke latihan singkat yang aktif (`praktik_langsung`); C. Mengajak teman berdiskusi atau mendengar penjelasan (`auditori_diskusi`); D. Mengambil jeda sejenak lalu melanjutkan sendiri dengan target kecil (`reflektif_mandiri`). |
| Q8 | Untuk topik yang menantang, dukungan belajar seperti apa yang akan kamu pilih? | A. Infografik, ilustrasi, atau peta langkah (`visual_terstruktur`); B. Demonstrasi, eksperimen, atau proyek mini (`praktik_langsung`); C. Tutor, kelompok diskusi, atau penjelasan audio (`auditori_diskusi`); D. Bacaan bertahap, jurnal belajar, dan waktu berpikir mandiri (`reflektif_mandiri`). |

## 3. Logika Penilaian (Scoring Logic) & Daftar Kategori Hasil + Tips Singkatnya

### Perhitungan skor

- Inisialisasi skor empat profil pada `0`.
- Setiap jawaban menambah `1` pada profil yang ditetapkan opsi terpilih. Delapan jawaban menghasilkan delapan poin total.
- Hasil adalah profil dengan skor tertinggi.
- **Aturan seri deterministik:** jika ada beberapa profil dengan skor tertinggi yang sama, pilih profil yang mendapat poin dari jawaban paling akhir di antara profil seri. Implementasi dapat mengiterasi jawaban dari Q8 ke Q1 lalu mengambil profil seri pertama yang ditemui. Jika data jawaban tidak lengkap, jangan hitung hasil atau tampilkan hasil; arahkan pengguna kembali ke kuis.
- Hasil dihitung setelah form valid dan disubmit. Jangan menampilkan skor atau profil sebelum submit berhasil.

### Kategori hasil

| `profileId` | Nama profil | Deskripsi singkat | Tips praktis |
| --- | --- | --- | --- |
| `visual_terstruktur` | Visual Terstruktur | Kamu cenderung terbantu saat materi disusun menjadi hubungan dan langkah yang terlihat jelas. | 1. Ubah satu topik menjadi peta konsep sederhana. 2. Gunakan judul dan warna secara konsisten untuk mengelompokkan ide. 3. Tutup catatan lalu gambar ulang hubungan utama dari ingatan. 4. Pecah materi panjang menjadi diagram atau kartu ringkas. |
| `praktik_langsung` | Praktik Langsung | Kamu cenderung cepat memahami kegunaan konsep saat dapat mencoba, membuat, atau memecahkan sesuatu. | 1. Awali sesi dengan satu soal atau tugas kecil. 2. Pelajari konsep seperlunya, lalu langsung terapkan pada contoh. 3. Gunakan proyek mini atau simulasi untuk materi yang abstrak. 4. Catat kesalahan dan ulangi latihan serupa setelah jeda. |
| `auditori_diskusi` | Auditori / Diskusi | Kamu cenderung terbantu saat mendengar penjelasan, mengucapkan kembali ide, atau bertukar pertanyaan. | 1. Jelaskan materi dengan suara seolah mengajar teman. 2. Buat sesi tanya jawab singkat bersama teman. 3. Rekam rangkuman audio singkat untuk ditinjau kembali. 4. Setelah diskusi, tulis kesimpulan utama agar ide penting tetap terdokumentasi. |
| `reflektif_mandiri` | Reflektif Mandiri | Kamu cenderung nyaman membangun pemahaman dengan membaca, berpikir tenang, dan merangkum sendiri. | 1. Tetapkan satu target belajar kecil sebelum mulai. 2. Baca materi dalam bagian pendek lalu tulis kembali intinya. 3. Simpan pertanyaan yang belum terjawab untuk ditinjau kemudian. 4. Akhiri sesi dengan refleksi: apa yang dipahami dan apa langkah berikutnya. |

**Bentuk data yang disarankan:** `questions[]` dengan `id`, `prompt`, dan `options[]` berisi `id`, `label`, `profileId`; `profiles` berupa map dari `profileId` ke `name`, `description`, dan `tips[]`. Data ini menjadi satu sumber untuk tampilan dan scoring.

## 4. Spesifikasi Form Nama & Email (Aturan Validasi & Simulasi Submit)

- Form muncul otomatis setelah pengguna memilih jawaban Q8.
- Field **Nama** dan **Email** wajib diisi. Label terhubung ke input; gunakan tipe input yang sesuai (`text` dan `email`).
- Nama valid jika `trim()` menghasilkan sekurangnya dua karakter. Simpan nama yang sudah di-trim.
- Email valid jika tidak kosong dan cocok dengan validasi format email praktis: satu bagian lokal, karakter `@`, domain dengan setidaknya satu titik, serta tidak ada spasi. Normalisasi dengan `trim()`; tidak wajib mengubah kapitalisasi.
- Tampilkan pesan spesifik di dekat field terkait, misalnya **“Nama minimal 2 karakter.”**, **“Email wajib diisi.”**, atau **“Masukkan alamat email yang valid.”** Hubungkan pesan error ke input dengan atribut aksesibilitas.
- Tombol submit berlabel **“Lihat Hasil & Tips Belajarku”**. Form dapat dikirim dengan tombol maupun keyboard.
- Saat submit, validasi ulang kedua field dan pastikan delapan jawaban tersedia. Jika tidak valid, tetap di form dan tampilkan error; hasil tidak boleh muncul.
- Cegah submit ganda dengan status `isSubmitting`; nonaktifkan tombol saat proses singkat berlangsung. Setelah berhasil, hitung profil, susun payload `{ name, email, answers, result }`, simpan ke client-side state, dan cetak payload ke `console.log` sebagai simulasi submit sebelum berpindah ke hasil.
- Tidak ada request jaringan atau penyimpanan permanen yang diwajibkan. Bila `localStorage` dipakai, jangan menyimpan data sensitif tanpa kebutuhan dan jangan menjadikannya syarat flow.

## 5. Desain State & Struktur Komponen Frontend

### State minimum

- `stage`: salah satu dari `quiz`, `lead_form`, `result`.
- `currentQuestionIndex`: indeks soal aktif (0–7).
- `answers`: map `questionId -> optionId`; jawaban tetap ada ketika pengguna kembali.
- `name`, `email`: nilai form.
- `errors`: error per field.
- `isSubmitting`: flag untuk mencegah submit ganda.
- `resultProfileId`: ID profil yang ditetapkan setelah submit sukses.

State dapat dikelola oleh `QuizContainer` dengan React state dan callback terkontrol. `stage` bergerak berurutan `quiz -> lead_form -> result`; aksi kembali hanya berpindah antarpertanyaan selama kuis. Reset mengosongkan seluruh state dan kembali ke Q1.

### Komponen yang disarankan

- `app/kuis/page.tsx`: route `/kuis`, metadata, dan render container.
- `components/quiz/QuizContainer.tsx`: pemilik state, transisi tahap, pemilihan jawaban, validasi, scoring, dan reset.
- `components/quiz/ProgressBar.tsx`: progres numerik dan visual untuk pertanyaan 1–8.
- `components/quiz/QuestionCard.tsx`: prompt, pilihan jawaban, dan tombol kembali.
- `components/quiz/LeadForm.tsx`: field nama/email, validasi, error, submit, dan status tombol.
- `components/quiz/ResultView.tsx`: sapaan personal, nama profil, deskripsi, empat tips, tombol ulangi, dan tautan kembali ke `/`.
- `data/quizData.ts` atau `data/quizData.js`: delapan pertanyaan, pilihan, profil, deskripsi, dan tips sebagai data terpusat.
- Fungsi scoring terpisah dapat berada di `data/quizData` atau `lib/quizScoring`; fungsi tersebut harus murni dan mudah ditinjau.

### Perilaku tampilan

- Mobile-first, satu pertanyaan per layar, tanpa horizontal overflow.
- Opsi berupa tombol/card lebar dengan area sentuh nyaman (minimal 44 × 44 CSS px), indikator pilihan yang jelas, dan focus state keyboard.
- Saat opsi dipilih, simpan jawaban dan lanjut ke pertanyaan berikutnya. Pada Q8, lanjut ke form.
- Tombol **Kembali** pada Q1 dinonaktifkan atau tidak ditampilkan. Pada pertanyaan berikutnya, tombol memundurkan indeks tanpa menghapus jawaban yang telah tersimpan.
- Gunakan transisi singkat dan tidak menghalangi input; konten tetap dapat digunakan dengan `prefers-reduced-motion`.

## 6. Out of Scope

MVP ini hanya menyediakan kuis dan simulasi di sisi client. Belum ada:

- Integrasi database atau penyimpanan hasil yang persisten.
- Pengiriman email, email automation, CRM, atau integrasi pemasaran.
- Backend API atau layanan autentikasi/login.
- Payment gateway, pembelian, atau langganan.
- Validasi email melalui tautan, verifikasi identitas, atau perlindungan bot tingkat produksi.
- Klaim diagnosis psikologis atau hasil yang tervalidasi secara ilmiah.

## 7. Acceptance Criteria

- [ ] CTA dari landing page membuka route `/kuis`.
- [ ] Kuis memiliki tepat delapan pertanyaan, satu pertanyaan per layar, dengan 3–4 pilihan pada setiap pertanyaan.
- [ ] Progress menampilkan nomor pertanyaan aktif dari delapan dan indikator visual yang sesuai.
- [ ] Pengguna dapat kembali ke soal sebelumnya dan mengubah jawaban; jawaban lain tetap tersimpan.
- [ ] Setelah memilih jawaban Q8, form data diri muncul otomatis; hasil belum terlihat.
- [ ] Nama kosong atau kurang dari dua karakter setelah trim menghasilkan pesan error yang jelas.
- [ ] Email kosong dan format email tidak valid menghasilkan pesan error yang jelas di field email.
- [ ] Submit form tidak berhasil ketika data invalid atau jawaban belum lengkap; hasil tetap tersembunyi.
- [ ] Submit valid menampilkan hasil dengan sapaan nama, satu profil, deskripsi, dan 3–4 tips yang cocok dengan profil tersebut.
- [ ] Perhitungan menghitung seluruh jawaban sesuai `profileId`; tie menghasilkan profil deterministik sesuai aturan seri.
- [ ] Payload simulasi berisi nama, email, jawaban, dan hasil serta dicetak saat submit valid.
- [ ] Submit ganda dicegah selama status submit aktif.
- [ ] Tombol **Ulangi Kuis** membersihkan jawaban, form, error, hasil, dan kembali ke pertanyaan pertama.
- [ ] Tautan kembali ke landing page membuka `/`.
- [ ] Pada viewport mobile, pertanyaan dan opsi mudah dibaca/ditap, dapat dioperasikan dengan keyboard, dan tidak menyebabkan horizontal overflow.
- [ ] Tidak ada database, email automation asli, login, payment gateway, atau fitur di luar cakupan MVP.
