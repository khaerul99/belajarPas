import Link from "next/link";
import { subjects } from "@/data/quizData";
import type { QuizResult } from "@/lib/quizScoring";

function getFeedback(score: number) {
  if (score >= 85) return { title: "Hebat sekali!", text: "Pemahamanmu kuat. Pertahankan kebiasaan belajar dan coba tantangan yang lebih tinggi." };
  if (score >= 70) return { title: "Bagus, teruskan!", text: "Dasarmu sudah cukup baik. Sedikit latihan lagi bisa membuat hasilmu makin kuat." };
  if (score >= 50) return { title: "Terus berlatih!", text: "Kamu sudah punya bekal. Tinjau kembali soal yang belum tepat, lalu coba lagi." };
  return { title: "Yuk, belajar lagi!", text: "Tidak apa-apa, ini kesempatan untuk tahu bagian mana yang perlu dipelajari berikutnya." };
}

export function ResultView({ name, result, onRestart }: { name: string; result: QuizResult; onRestart: () => void }) {
  const feedback = getFeedback(result.score);
  return <section className="animate-in slide-from-right w-full duration-300">
    <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#77915a]"><span aria-hidden="true">✳</span> Hasil kuismu</div>
    <div className="rounded-[26px] border border-[#e0e8dc] bg-white/90 p-5 shadow-[0_20px_55px_rgba(49,74,47,.08)] sm:p-8">
      <p className="text-sm text-[#78867d]">Selesai, {name}!</p>
      <div className="mt-3 flex items-end gap-2"><span className="serif text-7xl leading-none tracking-[-.07em] text-[#236b52] sm:text-8xl">{result.score}</span><span className="mb-1 text-lg font-semibold text-[#819087]">/ 100</span></div>
      <h1 className="serif mt-4 text-3xl tracking-[-.04em] text-[#214632]">{feedback.title}</h1>
      <p className="mt-2 text-sm leading-6 text-[#64736a]">{feedback.text}</p>
      <p className="mt-4 rounded-xl bg-[#f1f5eb] px-4 py-3 text-xs font-semibold text-[#526d4e]">Jawaban benar: {result.correctCount} dari {result.total} soal</p>

      <div className="my-6 h-px bg-[#e7ece4]" />
      <h2 className="text-xs font-bold uppercase tracking-[.14em] text-[#71836d]">Nilai per mata pelajaran</h2>
      <div className="mt-4 space-y-4">{subjects.map((subject) => {
        const subjectResult = result.bySubject[subject];
        return <div key={subject}>
          <div className="mb-1.5 flex items-center justify-between gap-3 text-xs"><span className="font-semibold text-[#42564a]">{subject}</span><span className="text-[#75847a]">{subjectResult.correct}/{subjectResult.total} benar · <strong className="text-[#355d42]">{subjectResult.score}</strong></span></div>
          <div className="h-2 overflow-hidden rounded-full bg-[#e9eee5]"><div className="h-full rounded-full bg-[#82a84e] transition-[width] duration-500" style={{ width: `${subjectResult.score}%` }} /></div>
        </div>;
      })}</div>
    </div>
    <button type="button" onClick={onRestart} className="focus-ring mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#236b52] px-4 text-sm font-bold text-white transition hover:bg-[#174b3b]">↻ Ulangi Kuis</button>
    <div className="mt-4 text-center"><Link href="/" className="focus-ring rounded text-xs font-semibold text-[#6d7f6e] underline decoration-[#bdcbb6] underline-offset-4 hover:text-[#236b52]">Kembali ke BelajarPas</Link></div>
  </section>;
}
