import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dune Coffee Shop",
    template: "%s | Dune Coffee Shop",
  },
  description:
    "Dune Coffee Shop — café, brunch, events, gallery, and reservations in Antananarivo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col bg-brand-cream bg-texture text-brand-dark selection:bg-brand-orange/20 overflow-x-hidden">
        <Toaster position="top-center" richColors />
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
