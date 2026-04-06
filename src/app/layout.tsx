import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flyite.com"),
  title: "International Travel Exchange (ITE) | Worry-Free Travel Since 1992",
  description:
    "Your partner in worry-free travel. International Travel Exchange specializes in airline ticketing, hotel bookings, tours, visa assistance, and travel insurance between Ghana, USA, and worldwide destinations. Serving with INTEGRITY, TRUST and EXCELLENCE since 1992.",
  keywords: [
    "ITE",
    "International Travel Exchange",
    "travel agency Ghana",
    "airline ticketing",
    "hotel bookings",
    "Ghana travel",
    "USA travel",
    "Accra travel agency",
    "visa assistance",
    "tour packages",
    "travel insurance",
  ],
  authors: [{ name: "International Travel Exchange Ltd." }],
  icons: {
    icon: "/logo-icon.png",
  },
  openGraph: {
    title: "International Travel Exchange (ITE) | Worry-Free Travel Since 1992",
    description:
      "Your partner in worry-free travel. Serving you with INTEGRITY, TRUST and EXCELLENCE since 1992.",
    url: "https://flyite.com",
    siteName: "International Travel Exchange",
    type: "website",
    images: [{ url: "/hero-bg.png", width: 1344, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "International Travel Exchange (ITE) | Worry-Free Travel Since 1992",
    description:
      "Your partner in worry-free travel. Serving with INTEGRITY, TRUST and EXCELLENCE since 1992.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
