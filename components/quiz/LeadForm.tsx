export type LeadErrors = { name?: string; email?: string };

export function LeadForm({ name, email, errors, isSubmitting, onNameChange, onEmailChange, onSubmit, onBack }: {
  name: string;
  email: string;
  errors: LeadErrors;
  isSubmitting: boolean;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onBack: () => void;
}) {
  return <section className="animate-in slide-from-right w-full duration-300"><div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#eaf0e1] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#527345]"><span>✳</span> Langkah terakhir</div><h1 className="serif mt-4 text-[clamp(2rem,8vw,3.3rem)] leading-[1.02] tracking-[-.05em]">Hasilnya sudah dekat.</h1><p className="mt-3 max-w-lg text-sm leading-6 text-[#6d7b71]">Isi data singkat ini untuk melihat profil dan tips belajar yang bisa kamu coba.</p>
    <form className="mt-7 space-y-4" onSubmit={onSubmit} noValidate>
      <div><label htmlFor="lead-name" className="mb-1.5 block text-xs font-bold text-[#42564a]">Nama</label><input id="lead-name" name="name" autoComplete="name" value={name} onChange={(event) => onNameChange(event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={`focus-ring min-h-12 w-full rounded-xl border bg-white px-4 text-sm text-[#203c2f] placeholder:text-[#a4aea5] ${errors.name ? "border-[#c45c4e]" : "border-[#dfe6dc]"}`} placeholder="Nama panggilanmu" />{errors.name && <p id="name-error" className="mt-1.5 text-xs font-medium text-[#a23c32]">{errors.name}</p>}</div>
      <div><label htmlFor="lead-email" className="mb-1.5 block text-xs font-bold text-[#42564a]">Email</label><input id="lead-email" name="email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(event) => onEmailChange(event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={`focus-ring min-h-12 w-full rounded-xl border bg-white px-4 text-sm text-[#203c2f] placeholder:text-[#a4aea5] ${errors.email ? "border-[#c45c4e]" : "border-[#dfe6dc]"}`} placeholder="nama@email.com" />{errors.email && <p id="email-error" className="mt-1.5 text-xs font-medium text-[#a23c32]">{errors.email}</p>}</div>
      <button type="submit" disabled={isSubmitting} className="focus-ring mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#236b52] px-4 text-sm font-bold text-white transition hover:bg-[#174b3b] disabled:cursor-wait disabled:opacity-70">{isSubmitting ? "Menyiapkan hasil…" : "Lihat Hasil & Tips Belajarku"}<span aria-hidden="true">↗</span></button>
    </form><button type="button" onClick={onBack} className="focus-ring mt-4 min-h-11 rounded-lg px-3 text-sm font-semibold text-[#64746a] hover:bg-[#edf1e9]">← Kembali ke pertanyaan</button><p className="mt-1 text-center text-[10px] leading-4 text-[#9aa49b]">Data hanya dipakai untuk menampilkan hasil di sesi ini.</p>
  </section>;
}
