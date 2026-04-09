import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";

import "@/app/globals.css";
import { CartProvider } from "@/components/client/cart-provider";
import { siteConfig } from "@/lib/site";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-bebas",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Paramacho | Toshkentdagi mashhur paramach",
    template: "%s | Paramacho",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Paramacho",
    description: siteConfig.description,
    siteName: "Paramacho",
    locale: "uz_UZ",
    type: "website",
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paramacho",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className={`${manrope.variable} ${bebas.variable}`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
