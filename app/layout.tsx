import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AletheIA | Desarrollo Web & Inteligencia Artificial",
  description:
    "Agencia de desarrollo web minimalista, arquitectura moderna e integración de modelos de Inteligencia Artificial de alto rendimiento.",
  keywords: [
    "desarrollo web",
    "inteligencia artificial",
    "Next.js",
    "diseño minimalista",
    "AletheIA",
  ],
  openGraph: {
    title: "AletheIA | Desarrollo Web & Inteligencia Artificial",
    description:
      "Agencia de desarrollo web minimalista, arquitectura moderna e integración de modelos de Inteligencia Artificial de alto rendimiento.",
    url: "https://aletheia-starter.com",
    siteName: "AletheIA",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "AletheIA - Desarrollo Web & Inteligencia Artificial",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
