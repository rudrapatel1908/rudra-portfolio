import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { home, previewDeployment, title, description, image, profile } from "./portfolioSite";
import "./studio.css";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./studio-fonts/Geist-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "./studio-fonts/GeistMono-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
});

// RP portfolio metadata v1
export const metadata: Metadata = {
  ...(home ? { metadataBase: new URL(home), alternates: { canonical: home } } : {}),
  title: { default: title, template: "%s | Rudra Patel" },
  description,
  applicationName: "Rudra Patel Portfolio",
  authors: [{ name: "Rudra Patel" }],
  robots: { index: !previewDeployment, follow: !previewDeployment },
  openGraph: {
    title, description, type: "website", siteName: "Rudra Patel",
    locale: "en_IN", url: home, images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
