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
  title: "Ansh Malik — Flutter Developer",
  description:
    "Portfolio of Ansh Malik — Flutter Developer with 3 years of experience building mobile apps published on the App Store.",
  keywords: ["Flutter", "Dart", "Mobile Developer", "Ansh Malik", "Portfolio"],
  authors: [{ name: "Ansh Malik" }],
  openGraph: {
    title: "Ansh Malik — Flutter Developer",
    description:
      "Building polished, performant cross-platform apps with Flutter.",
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
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
