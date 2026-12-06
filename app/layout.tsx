import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://abdessamad-elkhal.vercel.app';
const SITE_TITLE = 'ELKHAL Abdessamad — Full-Stack Software Engineer';
const SITE_DESCRIPTION = 'Full-stack and microservices developer specializing in Spring Boot, React, Angular, and AI/ML integration. Building production systems with Keycloak authentication, real-time data processing, and intelligent decision support. Open to 6-month PFE internship from February 2027.';

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: "Full Stack Developer, Software Engineer, Microservices, Spring Boot, React, Angular, Keycloak, Machine Learning, AI, XGBoost, TensorFlow, Morocco, PFE Internship, BMCE Capital, Spring Cloud, Docker, Kafka",
  authors: [{ name: "ELKHAL Abdessamad" }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "ELKHAL Abdessamad Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ELKHAL Abdessamad - Full Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
