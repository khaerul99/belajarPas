export function ProgressBar({ current, total }: { current: number; total: number }) {
  const value = Math.round((current / total) * 100);
  return <div className="w-full" aria-label={`Pertanyaan ${current} dari ${total}`}><div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#6f7e73]"><span>Pertanyaan {current} dari {total}</span><span>{value}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-[#e9eee5]"><div className="h-full rounded-full bg-[#7fa84a] transition-[width] duration-500 ease-out" style={{ width: `${value}%` }} /></div></div>;
}
