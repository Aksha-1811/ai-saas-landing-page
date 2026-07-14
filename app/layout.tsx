import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clarivo AI — Turn documents into answers, insights, and action",
  description:
    "Clarivo AI transforms your documents into instant answers, actionable insights, and automated workflows — so your team moves faster with confidence.",
  keywords: [
    "document AI",
    "AI search",
    "document intelligence",
    "PDF analysis",
    "knowledge base",
  ],
  openGraph: {
    title: "Clarivo AI — Turn documents into answers, insights, and action",
    description:
      "Upload any document. Ask questions in plain language. Get cited answers, deep insights, and next steps.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
