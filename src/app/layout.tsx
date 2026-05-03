import type { Metadata } from "next";
import { Inter, Cinzel_Decorative, Cormorant_Garamond, Space_Mono } from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALGOJO — Digital Dalang",
  description: "Arya Rizky Ardhi Pratama — Developer & Creator. Mengorkestrasi kode seperti dalang menggerakkan wayang.",
  openGraph: {
    title: "ALGOJO — Digital Dalang",
    description: "Mengorkestrasi kode seperti dalang menggerakkan wayang.",
    images: ["/assets/gunungan.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${cinzelDecorative.variable} ${cormorantGaramond.variable} ${inter.variable} ${spaceMono.variable}`}>
      <body className="noise-overlay">
        {children}
      </body>
    </html>
  );
}
