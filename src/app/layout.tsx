import type { Metadata } from "next";
import { Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "NutriCove Telehealth Services — We Build Telehealth Companies",
  description:
    "End-to-end telehealth infrastructure for healthcare entrepreneurs. Legal, technology, providers, pharmacy, compliance, and AI — launched in weeks, not years.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Z48VRSQV24"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Z48VRSQV24');
          `}
        </Script>
      </head>
      <body className={`${sora.variable} antialiased`}>{children}</body>
    </html>
  );
}
