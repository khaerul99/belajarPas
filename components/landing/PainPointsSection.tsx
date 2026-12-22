const pains = [
  { no: "01", title: "Materi terlalu umum", text: "Semua terasa penting, tapi tidak semuanya relevan dengan target belajarmu." },
  { no: "02", title: "Bingung mulai dari mana", text: "Kebanyakan pilihan bikin langkah pertama terasa lebih berat dari seharusnya." },
  { no: "03", title: "Jadwal berantakan", text: "Rencana belajar yang tidak cocok dengan ritmemu sulit bertahan lama." },
];

export function PainPointsSection() {
  return (
    <section className="bg-[#f0f2e9] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl sm:mb-14"><p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-[#7c945f]">Terasa familiar?</p><h2 className="serif text-4xl leading-[1.05] tracking-[-.04em] sm:text-6xl">Belajar keras saja<br className="hidden sm:block" /> belum tentu terasa pas.</h2></div>
        <div className="grid gap-3 md:grid-cols-3 md:gap-4">{pains.map((pain) => <article key={pain.no} className="rounded-2xl border border-[#e1e6d9] bg-[#f8f9f3] p-5 sm:p-7"><span className="text-xs font-bold tracking-widest text-[#90a17d]">{pain.no}</span><h3 className="serif mt-7 text-2xl tracking-[-.03em] sm:mt-10">{pain.title}</h3><p className="mt-3 text-sm leading-6 text-[#66756b]">{pain.text}</p></article>)}</div>
      </div>
    </section>
  );
}
