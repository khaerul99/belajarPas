export type CtaPlacement = "hero" | "final_cta" | "sticky_mobile";

export function trackCtaClick(placement: CtaPlacement) {
  if (typeof window !== "undefined") {
    window.console.info("[BelajarPas analytics] cta_click", { placement });
  }
}
