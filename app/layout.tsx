import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

const title = siteName;
const description = siteDescription;
const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Harshivkrishna — Freelance Web Developer in Chennai, India",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Harshivkrishna",
  },
  description,
  applicationName: siteName,
  keywords: [
    "Harshivkrishna",
    "freelance web developer",
    "freelance web developer Chennai",
    "web developer Chennai",
    "website developer India",
    "Next.js developer",
    "React developer",
    "MERN stack developer",
    "freelance React developer India",
    "e-commerce website development",
    "custom web app development",
    "business website design",
    "SEO friendly website development",
    "hire freelance web developer",
  ],
  authors: [
    { name: "Harshivkrishna", url: "https://github.com/harshivkrishna" },
  ],
  creator: "Harshivkrishna",
  publisher: "Harshivkrishna",
  category: "technology",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: ["/icon-32.png"],
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: title,
    title,
    description,
    locale: "en_IN",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#04071d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
