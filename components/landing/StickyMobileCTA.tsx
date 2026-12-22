"use client";

import { useEffect, useState } from "react";
import { CtaLink } from "@/components/landing/CtaLink";

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-section");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0.08 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#dce5dc] bg-[#f8f9f3]/95 px-4 pt-3 backdrop-blur-md transition duration-300 md:hidden ${visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"}`} style={{ paddingBottom: "calc(.75rem + env(safe-area-inset-bottom))" }} aria-hidden={!visible}>
    <CtaLink placement="sticky_mobile" className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#236b52] px-4 text-sm font-bold text-white shadow-lg" aria-label="Mulai Kuis Campuran Gratis">Mulai Kuis Campuran Gratis <span aria-hidden="true">↗</span></CtaLink>
  </div>;
}
