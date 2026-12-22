import { CtaLink } from "@/components/landing/CtaLink";
import Link from "next/link";

export const HERO_ID = "hero-section";

export function HeroSection() {
  return (
    <section id={HERO_ID} className="site-grid relative flex min-h-svh flex-col overflow-hidden px-5 pb-8 pt-5 sm:px-8 md:pt-8 lg:min-h-190 lg:px-14">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link href="/" className="focus-ring flex items-center gap-2.5 rounded-md" aria-label="BelajarPas, beranda">
          <span className="grid size-9 place-items-center rounded-xl bg-[#236b52] text-lg font-bold text-white">b.</span>
          <span className="text-lg font-bold tracking-[-0.06em]">belajarpas<span className="text-[#82a849]">.</span></span>
        </Link>
        <span className="hidden text-xs font-semibold uppercase tracking-[.18em] text-[#718078] sm:inline">Ruang belajar yang lebih pas</span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center py-7 sm:py-12 lg:py-16">
        <div className="max-w-185">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d8e3d6] bg-white/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-[#436453] sm:mb-6 sm:text-xs">
            <span className="size-1.5 rounded-full bg-[#87b348]" /> Kenali cara belajarmu
          </div>
          <h1 className="serif max-w-175 text-[clamp(2.15rem,9vw,5rem)] leading-[.99] tracking-[-.055em] text-[#19392e] sm:text-[clamp(3.5rem,7vw,5.3rem)]">
            Berhenti Belajar dengan Cara yang Salah. Temukan Metode Belajarmu dalam 2 Menit.
          </h1>
          <p className="mt-4 max-w-150 text-[14px] leading-[1.55] text-[#617168] sm:mt-6 sm:text-lg sm:leading-8">
            BelajarPas menyusun rencana belajar khusus sesuai gaya, target, dan waktu luangmu—tanpa materi yang membuang waktu.
          </p>
          <div className="mt-5 flex flex-col items-start gap-3 sm:mt-8 sm:gap-4">
            <CtaLink placement="hero" className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#236b52] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_25px_rgba(35,107,82,.19)] transition hover:-translate-y-0.5 hover:bg-[#174b3b] sm:min-h-14 sm:w-auto sm:px-7 sm:text-base">
              Ikuti Kuis Gaya Belajar Gratis <span aria-hidden="true">↗</span>
            </CtaLink>
            <p className="text-xs font-medium tracking-[.01em] text-[#718078] sm:text-sm">Gratis <span className="px-1.5 text-[#9caf91]">•</span> Cuma 2 menit <span className="px-1.5 text-[#9caf91]">•</span> Hasil langsung keluar</p>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-4 bottom-10 hidden h-110 w-97.5 items-center justify-center lg:flex xl:right-4" aria-hidden="true">
          <div className="absolute size-90 rounded-full border border-[#d9e4d6]" />
          <div className="absolute size-71.25 rounded-full border border-dashed border-[#bfd0bd]" />
          <div className="absolute right-4 top-12 size-20 rounded-full bg-[#d9eb9c] blur-[1px]" />
          <div className="relative w-70 rotate-[5deg] rounded-[28px] border border-white bg-white p-5 shadow-[0_28px_70px_rgba(37,65,48,.14)]">
            <div className="mb-5 flex items-center justify-between"><span className="text-xs font-bold text-[#345846]">peta belajarmu</span><span className="text-xs text-[#8c9b90]">01 / 08</span></div>
            <div className="h-2 rounded-full bg-[#edf1e8]"><div className="h-full w-[34%] rounded-full bg-[#80aa4d]" /></div>
            <div className="serif mt-7 text-2xl leading-tight">Apa yang paling membantumu memahami hal baru?</div>
            <div className="mt-5 space-y-2"><div className="rounded-xl border border-[#c5d8b5] bg-[#f4f8e9] px-3 py-3 text-xs text-[#315344]">Melihat gambaran dan pola</div><div className="rounded-xl border border-[#edf0e9] px-3 py-3 text-xs text-[#7b887f]">Mencoba langsung</div><div className="rounded-xl border border-[#edf0e9] px-3 py-3 text-xs text-[#7b887f]">Mendengar dan berdiskusi</div></div>
          </div>
          <div className="absolute bottom-8 left-0 rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-lg"><span className="mr-2 text-[#80aa4d]">✳</span><span className="text-xs font-semibold text-[#416150]">2 menit untuk mulai lebih pas</span></div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-[#dce5db] pt-4 text-[10px] font-semibold uppercase tracking-[.14em] text-[#87948b] sm:pt-5 sm:text-[11px]">
        <span>Belajar sesuai ritmemu</span><span className="hidden sm:inline">Sedikit demi sedikit, lebih berarti</span><span aria-hidden="true">↓</span>
      </div>
    </section>
  );
}
