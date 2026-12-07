import type { Metadata, Viewport } from "next";
import { Archivo, DM_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const description =
  "Julian Masciarelli is a 3D artist in Guadalajara, Mexico: hard-surface vehicles and weapons, stylized environments, characters and print-ready products.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Julian Masciarelli — 3D Artist", template: "%s — Julian Masciarelli" },
  description,
  openGraph: { title: "Julian Masciarelli — 3D Artist", description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0B0D12" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
