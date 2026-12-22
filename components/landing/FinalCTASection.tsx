import { CtaLink } from "@/components/landing/CtaLink";

export function FinalCTASection() {
  return (
    <section className="px-5 pb-8 sm:px-8 sm:pb-10 lg:px-14">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#dceba9] px-6 py-12 text-center sm:px-12 sm:py-16">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-[#5b7840]">Waktunya mulai</p>
        <h2 className="serif mx-auto max-w-2xl text-4xl leading-[1.05] tracking-[-.045em] sm:text-6xl">Coba kuis campuran gratis sekarang.</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#536b4e]">Jawab 8 soal Matematika, Bahasa Indonesia, dan PPKN untuk melihat nilaimu.</p>
        <CtaLink placement="final_cta" className="focus-ring mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#236b52] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#174b3b]">Mulai Kuis Sekarang <span aria-hidden="true">↗</span></CtaLink>
      </div>
      <footer className="mx-auto flex max-w-7xl justify-between px-1 pt-6 text-[10px] text-[#849087] sm:pt-8 sm:text-xs"><span>© 2025 BelajarPas</span><span>Kuis campuran tiga mapel.</span></footer>
    </section>
  );
}
