export type ProfileId =
  | "visual_terstruktur"
  | "praktik_langsung"
  | "auditori_diskusi"
  | "reflektif_mandiri";

export type QuizOption = { id: string; label: string; profileId: ProfileId };
export type QuizQuestion = { id: string; prompt: string; options: QuizOption[] };

const options = (labels: [string, string, string, string]): QuizOption[] => [
  { id: "visual", label: labels[0], profileId: "visual_terstruktur" },
  { id: "praktik", label: labels[1], profileId: "praktik_langsung" },
  { id: "diskusi", label: labels[2], profileId: "auditori_diskusi" },
  { id: "refleksi", label: labels[3], profileId: "reflektif_mandiri" },
];

export const questions: QuizQuestion[] = [
  { id: "q1", prompt: "Saat mulai mempelajari topik baru, apa yang paling membantumu memahami gambaran besarnya?", options: options(["Melihat diagram, peta konsep, atau contoh visual", "Mencoba contoh atau latihan langsung", "Mendengar penjelasan lalu mendiskusikannya", "Membaca sendiri dan menulis rangkuman"]) },
  { id: "q2", prompt: "Ketika penjelasan terasa rumit, apa langkah pertamamu?", options: options(["Mengubahnya menjadi bagan atau daftar visual", "Mencari soal atau contoh untuk dicoba", "Bertanya atau menjelaskan ulang dengan suara", "Membaca ulang perlahan dan mencatat bagian penting"]) },
  { id: "q3", prompt: "Bentuk catatan seperti apa yang paling mungkin kamu tinjau kembali?", options: options(["Catatan berwarna dengan struktur, panah, atau mind map", "Langkah kerja, contoh, dan hasil percobaan", "Poin diskusi atau penjelasan yang kuucapkan", "Rangkuman tertulis dengan pertanyaan untuk direnungkan"]) },
  { id: "q4", prompt: "Bagaimana kamu paling suka berlatih sebelum ujian atau presentasi?", options: options(["Meninjau diagram, kartu visual, atau ringkasan berlayout", "Mengerjakan latihan simulasi berulang", "Melakukan tanya jawab atau belajar bersama", "Berlatih sendiri lalu mengevaluasi catatan"]) },
  { id: "q5", prompt: "Jika punya 20 menit untuk belajar, kegiatan mana yang paling menarik bagimu?", options: options(["Menyusun peta konsep ringkas", "Mengerjakan satu tantangan atau latihan", "Mendengar penjelasan singkat dan membahasnya", "Membaca satu bagian lalu menulis inti pemahamanku"]) },
  { id: "q6", prompt: "Apa yang membuatmu merasa sudah memahami sebuah materi?", options: options(["Aku dapat melihat hubungan antarkonsep dalam diagram", "Aku dapat menerapkan materi untuk menyelesaikan contoh", "Aku dapat menjelaskan atau mendiskusikannya dengan lancar", "Aku dapat menuliskan kembali pemahamanku dengan kata-kataku sendiri"]) },
  { id: "q7", prompt: "Saat kehilangan fokus, cara mana yang paling membantumu kembali belajar?", options: options(["Merapikan tampilan catatan dan menandai poin penting", "Beralih ke latihan singkat yang aktif", "Mengajak teman berdiskusi atau mendengar penjelasan", "Mengambil jeda sejenak lalu melanjutkan sendiri dengan target kecil"]) },
  { id: "q8", prompt: "Untuk topik yang menantang, dukungan belajar seperti apa yang akan kamu pilih?", options: options(["Infografik, ilustrasi, atau peta langkah", "Demonstrasi, eksperimen, atau proyek mini", "Tutor, kelompok diskusi, atau penjelasan audio", "Bacaan bertahap, jurnal belajar, dan waktu berpikir mandiri"]) },
];

export const profiles: Record<ProfileId, { name: string; description: string; tips: string[] }> = {
  visual_terstruktur: {
    name: "Visual Terstruktur",
    description: "Kamu cenderung terbantu saat materi disusun menjadi hubungan dan langkah yang terlihat jelas.",
    tips: ["Ubah satu topik menjadi peta konsep sederhana.", "Gunakan judul dan warna secara konsisten untuk mengelompokkan ide.", "Tutup catatan lalu gambar ulang hubungan utama dari ingatan.", "Pecah materi panjang menjadi diagram atau kartu ringkas."],
  },
  praktik_langsung: {
    name: "Praktik Langsung",
    description: "Kamu cenderung cepat memahami kegunaan konsep saat dapat mencoba, membuat, atau memecahkan sesuatu.",
    tips: ["Awali sesi dengan satu soal atau tugas kecil.", "Pelajari konsep seperlunya, lalu langsung terapkan pada contoh.", "Gunakan proyek mini atau simulasi untuk materi yang abstrak.", "Catat kesalahan dan ulangi latihan serupa setelah jeda."],
  },
  auditori_diskusi: {
    name: "Auditori / Diskusi",
    description: "Kamu cenderung terbantu saat mendengar penjelasan, mengucapkan kembali ide, atau bertukar pertanyaan.",
    tips: ["Jelaskan materi dengan suara seolah mengajar teman.", "Buat sesi tanya jawab singkat bersama teman.", "Rekam rangkuman audio singkat untuk ditinjau kembali.", "Setelah diskusi, tulis kesimpulan utama agar ide penting tetap terdokumentasi."],
  },
  reflektif_mandiri: {
    name: "Reflektif Mandiri",
    description: "Kamu cenderung nyaman membangun pemahaman dengan membaca, berpikir tenang, dan merangkum sendiri.",
    tips: ["Tetapkan satu target belajar kecil sebelum mulai.", "Baca materi dalam bagian pendek lalu tulis kembali intinya.", "Simpan pertanyaan yang belum terjawab untuk ditinjau kemudian.", "Akhiri sesi dengan refleksi: apa yang dipahami dan apa langkah berikutnya."],
  },
};
