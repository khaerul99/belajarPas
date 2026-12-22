import type { QuizQuestion } from "@/data/quizData";

export function QuestionCard({ question, selectedId, onSelect, onBack, canGoBack, direction }: {
  question: QuizQuestion;
  selectedId?: string;
  onSelect: (optionId: string) => void;
  onBack: () => void;
  canGoBack: boolean;
  direction: number;
}) {
  return <section key={question.id} className={`animate-in w-full duration-300 ${direction < 0 ? "slide-from-left" : "slide-from-right"}`} aria-labelledby="question-title">
    <div className="mt-7 sm:mt-10"><span className="inline-flex rounded-full bg-[#eaf0e1] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.13em] text-[#527345]">{question.subject}</span></div>
    <h1 id="question-title" className="serif mt-3 text-[clamp(1.8rem,7vw,3rem)] leading-[1.08] tracking-[-.045em] text-[#1b3b30]">{question.prompt}</h1>
    <p className="mt-3 text-sm text-[#7a877e]">Pilih satu jawaban yang menurutmu benar.</p>
    <div className="mt-6 grid gap-2.5 sm:mt-8 sm:gap-3">{question.options.map((option, index) => {
      const isSelected = selectedId === option.id;
      return <button key={option.id} type="button" onClick={() => onSelect(option.id)} aria-pressed={isSelected} className={`focus-ring group flex min-h-[60px] w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left text-sm leading-5 transition sm:min-h-[68px] sm:px-5 sm:text-base ${isSelected ? "border-[#82a84e] bg-[#f1f6e7] text-[#244936] shadow-[0_5px_16px_rgba(59,92,54,.07)]" : "border-[#e3e9df] bg-white/75 text-[#3d5045] hover:border-[#b6cba1] hover:bg-white"}`}><span className={`grid size-8 shrink-0 place-items-center rounded-xl text-xs font-bold transition ${isSelected ? "bg-[#236b52] text-white" : "bg-[#eef2e9] text-[#7a8c70] group-hover:bg-[#e4edda]"}`}>{String.fromCharCode(65 + index)}</span><span className="flex-1">{option.label}</span><span className={`grid size-5 place-items-center rounded-full border text-[10px] ${isSelected ? "border-[#236b52] bg-[#236b52] text-white" : "border-[#d6dfd3] text-transparent"}`} aria-hidden="true">✓</span></button>;
    })}</div>
    <div className="mt-5 flex items-center justify-between"><button type="button" onClick={onBack} disabled={!canGoBack} className="focus-ring min-h-11 rounded-lg px-3 text-sm font-semibold text-[#64746a] transition hover:bg-[#edf1e9] disabled:cursor-not-allowed disabled:opacity-35">← Kembali</button><span className="text-[10px] text-[#9aa49b]">Jawabanmu tersimpan otomatis</span></div>
  </section>;
}
