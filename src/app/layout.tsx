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
  metadataBase: new URL("https://hawahnaiga.vercel.app"),

  title: {
    default: "Hawah Naiga | Strategic Growth & Client Acquisition Partner",
    template: "%s | Hawah Naiga",
  },

  description:
    "Hawah Naiga helps vision-led businesses attract the right clients, build meaningful relationships, and turn conversations into long-term partnerships.",

  keywords: [
    "Hawah Naiga",
    "strategic growth partner",
    "client acquisition",
    "relationship development",
    "business development",
    "brand positioning",
    "marketing strategist",
    "client relationship management",
    "business partnerships",
  ],

  authors: [{ name: "Hawah Naiga" }],
  creator: "Hawah Naiga",
  publisher: "Hawah Naiga",

  openGraph: {
    title: "Hawah Naiga | Strategic Growth & Client Acquisition Partner",
    description:
      "Turning conversations into high-value partnerships through strategic client acquisition, relationship development, and opportunity mapping.",
    url: "https://hawahnaiga.vercel.app",
    siteName: "Hawah Naiga",
    images: [
      {
        url: "/profile.jpeg",
        width: 1200,
        height: 630,
        alt: "Hawah Naiga - Strategic Growth Partner",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hawah Naiga | Strategic Growth Partner",
    description:
      "Helping vision-led businesses attract the right clients and build lasting partnerships.",
    images: ["/profile.jpeg"],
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}