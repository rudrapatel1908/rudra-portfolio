import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: {
    default: "Rudra Patel | Developer Portfolio",
    template: "%s | Rudra Patel",
  },
  description:
    "Rudra Patel is a Computer Science student exploring AI, software engineering, intelligent systems and cybersecurity. Explore his projects and technical journey.",

  applicationName: "Rudra Patel Portfolio",

  openGraph: {
    title: "Rudra Patel | Developer Portfolio",
    description:
      "Exploring AI, software engineering and cybersecurity. Building intelligent systems and practical solutions.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
