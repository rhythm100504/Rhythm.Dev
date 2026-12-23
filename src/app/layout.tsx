import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Silkscreen } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const silkscreen = Silkscreen({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Rhythm Shesha — Software Developer | Interactive Portfolio",
  description:
    "Portfolio of Rhythm Shesha, Software Developer building cross-platform Flutter, Dart, Firebase, and Node.js applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${jakartaSans.variable} ${jetbrainsMono.variable} ${silkscreen.variable} bg-[#060b16] text-slate-100 antialiased selection:bg-emerald-400/30 selection:text-emerald-100`}
      >
        {children}
      </body>
    </html>
  );
}
