import type { ReactNode } from "react";

import type { Metadata } from "next";
import Script from "next/script";

import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/sora/400.css";
import "@fontsource/sora/500.css";
import "@fontsource/sora/600.css";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alonsoalcuadrado.com"),
  title: "Erick Alonso | Senior Full-Stack Developer",
  description:
    "Recruiter-focused personal site for Erick Alonso, a senior full-stack developer and technical lead specializing in modern frontend systems, APIs, cloud architecture, and product delivery.",
  openGraph: {
    title: "Erick Alonso | Senior Full-Stack Developer",
    description:
      "A premium personal site highlighting Erick Alonso's full-stack engineering, frontend architecture, cloud delivery, and technical leadership experience.",
    url: "https://alonsoalcuadrado.com",
    siteName: "alonsoalcuadrado.com",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Erick Alonso | Senior Full-Stack Developer",
    description:
      "Modern recruiter-ready portfolio for Erick Alonso, focused on impact, architecture, cloud delivery, and product execution."
  }
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html data-theme="light" lang="en" suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        {children}
      </body>
    </html>
  );
}
