import { QuizContainer } from "@/components/quiz/QuizContainer";
import Link from "next/link";

export const metadata = {
  title: "Kuis Gaya Belajar Gratis — BelajarPas",
  description: "Jawab 8 pertanyaan singkat untuk menemukan tips belajar yang lebih pas untukmu.",
};

export default function QuizPage() {
  return <main className="site-grid min-h-[100svh] px-4 py-5 sm:px-8 sm:py-8"><div className="mx-auto flex min-h-[calc(100svh-2.5rem)] max-w-6xl flex-col sm:min-h-[calc(100svh-4rem)]"><header className="flex items-center justify-between"><Link href="/" className="focus-ring flex items-center gap-2 rounded-md" aria-label="BelajarPas, kembali ke beranda"><span className="grid size-9 place-items-center rounded-xl bg-[#236b52] text-lg font-bold text-white">b.</span><span className="text-lg font-bold tracking-[-.06em]">belajarpas<span className="text-[#82a849]">.</span></span></Link><span className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#87938a] sm:text-xs">Kuis gaya belajar</span></header><div className="flex flex-1 items-center justify-center py-7"><QuizContainer /></div><footer className="flex justify-center border-t border-[#dfe6dc] pt-4 text-[10px] text-[#89958b] sm:pt-5 sm:text-xs">Jawab sesuai kebiasaanmu, tidak ada jawaban benar atau salah.</footer></div></main>;
}
