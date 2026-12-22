"use client";

import Link from "next/link";
import type { CtaPlacement } from "@/lib/analytics";
import { trackCtaClick } from "@/lib/analytics";

export function CtaLink({
  children,
  placement,
  className,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  placement: CtaPlacement;
  className: string;
  "aria-label"?: string;
}) {
  return (
    <Link href="/kuis" onClick={() => trackCtaClick(placement)} className={`focus-ring ${className}`} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
