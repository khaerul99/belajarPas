export type Subject = "Matematika" | "Bahasa Indonesia" | "PPKN";

export type QuizOption = {
  id: string;
  label: string;
  isCorrect: boolean;
};

export type QuizQuestion = {
  id: string;
  subject: Subject;
  prompt: string;
  explanation: string;
  options: QuizOption[];
};

export const questions: QuizQuestion[] = [
  {
    id: "q1",
    subject: "Matematika",
    prompt: "Berapakah hasil dari 24 + 18?",
    explanation: "24 + 18 = 42.",
    options: [
      { id: "a", label: "38", isCorrect: false },
      { id: "b", label: "42", isCorrect: true },
      { id: "c", label: "44", isCorrect: false },
      { id: "d", label: "48", isCorrect: false },
    ],
  },
  {
    id: "q2",
    subject: "Matematika",
    prompt: "Berapakah hasil dari ¾ + ⅛?",
    explanation: "¾ sama dengan 6/8. Jadi 6/8 + 1/8 = 7/8.",
    options: [
      { id: "a", label: "⅝", isCorrect: false },
      { id: "b", label: "⅞", isCorrect: true },
      { id: "c", label: "1", isCorrect: false },
      { id: "d", label: "1⅛", isCorrect: false },
    ],
  },
  {
    id: "q3",
    subject: "Matematika",
    prompt: "Satu pensil harganya Rp4.500. Berapa harga 6 pensil?",
    explanation: "6 × Rp4.500 = Rp27.000.",
    options: [
      { id: "a", label: "Rp24.000", isCorrect: false },
      { id: "b", label: "Rp26.000", isCorrect: false },
      { id: "c", label: "Rp27.000", isCorrect: true },
      { id: "d", label: "Rp30.000", isCorrect: false },
    ],
  },
  {
    id: "q4",
    subject: "Bahasa Indonesia",
    prompt: "Apa gagasan utama kalimat berikut? “Setiap pagi, Rani menyiram tanaman di halaman agar tetap segar.”",
    explanation: "Kalimat tersebut terutama menjelaskan kegiatan Rani menyiram tanaman setiap pagi.",
    options: [
      { id: "a", label: "Rani menyiram tanaman setiap pagi.", isCorrect: true },
      { id: "b", label: "Halaman Rani sangat luas.", isCorrect: false },
      { id: "c", label: "Tanaman harus dipindahkan ke dalam rumah.", isCorrect: false },
      { id: "d", label: "Rani membeli tanaman baru.", isCorrect: false },
    ],
  },
  {
    id: "q5",
    subject: "Bahasa Indonesia",
    prompt: "Manakah penulisan kata baku yang tepat?",
    explanation: "Bentuk baku yang benar adalah “aktivitas”, bukan “aktifitas”.",
    options: [
      { id: "a", label: "Aktifitas", isCorrect: false },
      { id: "b", label: "Aktivitas", isCorrect: true },
      { id: "c", label: "Aktipitas", isCorrect: false },
      { id: "d", label: "Aktifvitas", isCorrect: false },
    ],
  },
  {
    id: "q6",
    subject: "Bahasa Indonesia",
    prompt: "Kalimat “Angin malam berbisik di antara pepohonan” menggunakan majas apa?",
    explanation: "Personifikasi memberi sifat atau tindakan manusia, yaitu “berbisik”, kepada angin.",
    options: [
      { id: "a", label: "Hiperbola", isCorrect: false },
      { id: "b", label: "Metafora", isCorrect: false },
      { id: "c", label: "Personifikasi", isCorrect: true },
      { id: "d", label: "Litotes", isCorrect: false },
    ],
  },
  {
    id: "q7",
    subject: "PPKN",
    prompt: "Contoh sikap yang sesuai dengan sila ketiga Pancasila adalah …",
    explanation: "Sila ketiga, Persatuan Indonesia, mengajak kita menjaga kerukunan dalam keberagaman.",
    options: [
      { id: "a", label: "Memaksakan pendapat kepada teman", isCorrect: false },
      { id: "b", label: "Bekerja sama dan menjaga kerukunan meski berbeda", isCorrect: true },
      { id: "c", label: "Memilih teman hanya dari daerah yang sama", isCorrect: false },
      { id: "d", label: "Mengabaikan hasil kesepakatan bersama", isCorrect: false },
    ],
  },
  {
    id: "q8",
    subject: "PPKN",
    prompt: "Keputusan bersama sebaiknya diambil melalui …",
    explanation: "Musyawarah untuk mencapai mufakat mencerminkan pengamalan sila keempat Pancasila.",
    options: [
      { id: "a", label: "Musyawarah untuk mencapai mufakat", isCorrect: true },
      { id: "b", label: "Keputusan satu orang tanpa berdiskusi", isCorrect: false },
      { id: "c", label: "Mengikuti pendapat yang paling keras", isCorrect: false },
      { id: "d", label: "Membatalkan diskusi bersama", isCorrect: false },
    ],
  },
];

export const subjects: Subject[] = ["Matematika", "Bahasa Indonesia", "PPKN"];
