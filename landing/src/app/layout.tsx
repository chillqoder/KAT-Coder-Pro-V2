import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VIBE.DEV | We Build Your Product While You Describe It",
  description: "We don't just write code — we vibe it into existence. Ship your product in days, not months with AI-assisted development workflows.",
  keywords: ["vibe coding", "AI development", "MVP", "SaaS", "web development", "startup", "rapid development"],
  authors: [{ name: "VIBE.DEV" }],
  openGraph: {
    title: "VIBE.DEV | We Build Your Product While You Describe It",
    description: "Ship your product in days, not months. AI-powered development with human expertise.",
    type: "website",
    locale: "en_US",
    siteName: "VIBE.DEV",
  },
  twitter: {
    card: "summary_large_image",
    title: "VIBE.DEV | We Build Your Product While You Describe It",
    description: "Ship your product in days, not months.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
