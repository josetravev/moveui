import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { RollingBall } from "@/registry/rolling-ball/rolling-ball";
import { TopBar } from "@/components/top-bar";
import { BackToTop } from "@/components/back-to-top";
import { CinemaCut } from "@/components/cinema-cut";
import { themeScript } from "@/components/theme-script";
import "@/styles/theme.css";

// Sans is Helvetica from the system (see --ml-font-sans). Geist Mono stays for specs and code.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Move UI",
  description: "UI components and transitions with weight. Copy, paste, ship.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="system" data-scroll-behavior="smooth" suppressHydrationWarning className={`${geistMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <TopBar />
        {children}
        <BackToTop />
        <RollingBall />
        <CinemaCut />
      </body>
    </html>
  );
}
