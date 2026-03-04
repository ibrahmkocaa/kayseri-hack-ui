import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kayseri Hackathon 2026 | Kayseri Büyükşehir Belediyesi",
  description:
    "Kayseri'nin geleceğini kodla. 48 saat boyunca şehrin sorunlarına teknoloji ile çözüm üret. 15-17 Mayıs 2026, Kayseri Kongre Merkezi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <body
        className={`${geistSans.variable} font-sans antialiased bg-hack-charcoal text-foreground`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
