import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { site } from "./lib/site";
import { getSiteUrl } from "./lib/site-url";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: `${site.name} — ${site.tagline}`,
  description: site.blurb,
  openGraph: {
    title: site.name,
    description: site.tagline,
    type: "website",
    images: ["/brand/ruffini-casa.png"],
  },
  icons: {
    icon: "/brand/ruffini-badge.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
