import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "PDF Nova — Transform Documents. Empower Students.",
  description: "The fastest, most beautiful AI-powered PDF and Student Productivity platform. 60+ tools including PDF conversion, AI study notes, resume builder, and more.",
  keywords: "PDF tools, PDF converter, AI study notes, resume builder, student tools, PDF editor, merge PDF, compress PDF",
  openGraph: {
    title: "PDF Nova — Transform Documents. Empower Students.",
    description: "The fastest, most beautiful AI-powered PDF and Student Productivity platform with 60+ tools.",
    type: "website",
    locale: "en_US",
    siteName: "PDF Nova",
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF Nova — Transform Documents. Empower Students.",
    description: "AI-powered PDF and Student Productivity platform with 60+ tools.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased bg-dark text-light min-h-screen">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
