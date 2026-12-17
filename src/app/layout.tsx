import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Võ Nhật Trường Duy — Software Engineer (Full-Stack & Mobile)",
  description:
    "Portfolio of Võ Nhật Trường Duy — Software Engineer specializing in TypeScript, React, Next.js, React Native, Zalo Mini Apps, .NET, and PostgreSQL.",
  keywords: [
    "Võ Nhật Trường Duy",
    "truongduytven",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "React Native",
    "InsurTech",
    "Three.js",
  ],
  openGraph: {
    title: "Võ Nhật Trường Duy — Software Engineer",
    description:
      "Full-Stack & Mobile Software Engineer building scalable web portals, cross-platform mobile apps, and backend services.",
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
      className={`${jakarta.variable} ${jetbrains.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-dvh antialiased selection:bg-sky-400/25 selection:text-sky-100"
      >
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
