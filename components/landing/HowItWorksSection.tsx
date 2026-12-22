const steps = [
  { number: "01", title: "Isi kuis singkat", text: "Jawab 8 pertanyaan ringan tentang kebiasaan belajarmu." },
  { number: "02", title: "Dapatkan peta personal", text: "Kenali kecenderunganmu dan temukan tips yang bisa dicoba." },
  { number: "03", title: "Mulai & pantau hasil", text: "Susun sesi singkat dan lihat progresmu selangkah demi selangkah." },
];

export function HowItWorksSection() {
  return <section className="bg-[#1d4738] px-5 py-20 text-[#f4f5e9] sm:px-8 sm:py-28 lg:px-14"><div className="mx-auto max-w-7xl"><p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-[#b9d47d]">Mulai dari sini</p><div className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end"><h2 className="serif max-w-xl text-4xl leading-[1.05] tracking-[-.04em] sm:text-6xl">Tiga langkah kecil<br className="hidden sm:block" /> menuju belajar pas.</h2><p className="max-w-sm text-sm leading-6 text-[#c2d0c1]">Tidak perlu mengubah semuanya sekaligus. Mulai dengan memahami dirimu.</p></div><div className="grid gap-8 border-t border-white/20 pt-6 md:grid-cols-3 md:gap-8">{steps.map((step) => <article key={step.number}><span className="serif text-4xl text-[#b7d67a]">{step.number}</span><h3 className="mt-6 text-xl font-semibold">{step.title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-[#c2d0c1]">{step.text}</p></article>)}</div></div></section>;
}
