import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mitt Workshop · Sip & Paint · Canvas + Tote",
  description:
    "Sip and paint with acrylics on stretched canvas and a cotton tote you keep — guided evenings with wine, grazing boards, and warm company.",
  openGraph: {
    title: "Mitt Workshop · Sip & Paint · Canvas + Tote",
    description:
      "Guided acrylic nights on canvas and tote bags, with wine and grazing boards.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
