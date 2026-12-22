import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BelajarPas — Kuis Campuran Gratis",
  description: "Jawab kuis Matematika, Bahasa Indonesia, dan PPKN untuk melihat nilai total dan hasil per mata pelajaran.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
