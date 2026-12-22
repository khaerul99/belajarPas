import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BelajarPas — Temukan Cara Belajar yang Pas",
  description: "Temukan metode belajarmu dan mulai dengan rencana belajar yang terasa pas. Ikuti kuis gratis selama 2 menit.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
