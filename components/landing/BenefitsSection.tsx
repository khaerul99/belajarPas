const benefits = [
  { icon: "↗", title: "Materi tepat sasaran", text: "Fokus pada hal yang mendukung tujuanmu, dengan cara yang terasa masuk akal." },
  { icon: "◷", title: "Cukup 15–30 menit/hari", text: "Sesi singkat yang realistis lebih mudah masuk ke rutinitas sehari-hari." },
  { icon: "⌁", title: "Progres yang terukur", text: "Tahu apa yang sudah dipahami dan langkah kecil apa yang bisa diambil berikutnya." },
];

export function BenefitsSection() {
  return <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-[#7c945f]">Lebih sederhana, lebih terarah</p><h2 className="serif text-4xl leading-[1.05] tracking-[-.04em] sm:text-6xl">Cara belajar yang mengikuti <em className="text-[#5f8650]">kamu.</em></h2><p className="mt-5 max-w-md text-base leading-7 text-[#65736a]">Mulai dari rencana kecil yang cocok dengan gaya, target, dan waktu luangmu.</p></div><div className="divide-y divide-[#dfe6dc]">{benefits.map((benefit, index) => <article key={benefit.title} className="grid grid-cols-[44px_1fr] gap-4 py-5 first:pt-0 sm:grid-cols-[56px_1fr] sm:gap-5 sm:py-7"><span className="grid size-11 place-items-center rounded-2xl bg-[#e8efdb] text-xl text-[#3f7452] sm:size-14">{benefit.icon}</span><div><p className="mb-1 text-[10px] font-bold uppercase tracking-[.16em] text-[#91a087]">0{index + 1}</p><h3 className="text-lg font-bold tracking-tight sm:text-xl">{benefit.title}</h3><p className="mt-1 max-w-lg text-sm leading-6 text-[#68776d]">{benefit.text}</p></div></article>)}</div></div></section>;
}
