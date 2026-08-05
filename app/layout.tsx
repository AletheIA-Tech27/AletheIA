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
  title: "AletheIA | Desarrollo Web & Automatización",
  description:
    "Agencia de desarrollo web minimalista, arquitectura moderna y automatización de procesos para escalar tu negocio.",
  keywords: [
    "desarrollo web",
    "automatización",
    "Next.js",
    "diseño minimalista",
    "AletheIA",
  ],
  openGraph: {
    title: "AletheIA | Desarrollo Web & Automatización",
    description:
      "Agencia de desarrollo web minimalista, arquitectura moderna y automatización de procesos para escalar tu negocio.",
    url: "https://aletheia-starter.com",
    siteName: "AletheIA",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "AletheIA - Desarrollo Web & Automatización",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
