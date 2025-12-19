import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CV ANAI NAU JAYA - Professional Business Solutions",
  description: "CV ANAI NAU JAYA adalah mitra terpercaya untuk solusi bisnis profesional di Jayapura, Papua. Kami menyediakan layanan berkualitas dengan integritas dan dedikasi tinggi.",
  keywords: ["CV ANAI NAU JAYA", "solusi bisnis", "konsultasi bisnis", "Jayapura", "Papua", "layanan profesional", "manajemen proyek", "transformasi digital"],
  authors: [{ name: "CV ANAI NAU JAYA" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "CV ANAI NAU JAYA - Professional Business Solutions",
    description: "Mitra terpercaya untuk solusi bisnis profesional di Jayapura, Papua. Komitmen pada kualitas dan integritas.",
    url: "https://anainaujaya.co.id",
    siteName: "CV ANAI NAU JAYA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV ANAI NAU JAYA - Professional Business Solutions",
    description: "Mitra terpercaya untuk solusi bisnis profesional di Jayapura, Papua.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="217aiuerru83abfqjmd8b7ako0bb1m" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
