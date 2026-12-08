import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DotFieldCanvas } from "@/components/DotFieldCanvas";
import { PROFILE } from "@/data/profile";

const schibsted = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — Software Development Engineer`,
  description: PROFILE.summary,
  keywords: [
    "Ankur Kumar Pathak",
    "Software Development Engineer",
    "Rust",
    "Tonic gRPC",
    "Python",
    "FastAPI",
    "Kubernetes",
    "Argo CD",
    "GitOps",
    "RAG",
    "OpenAI",
    "Bengaluru",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — Software Development Engineer`,
    description: PROFILE.summary,
    type: "profile",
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
      className={`${schibsted.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0e0e11] text-[#f1f1ec] relative">
        <DotFieldCanvas />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#fff500] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0e0e11]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="relative z-10 flex-1 pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
