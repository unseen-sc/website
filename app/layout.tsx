import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { MotionProvider } from "./components/MotionProvider";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dataMono = IBM_Plex_Mono({
  variable: "--font-data",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://unseen.cv"),
  title: "Unseen — a live instrument for Snapchat's hidden signals",
  description:
    "A browser extension that exposes the presence and read-receipt signals Snapchat doesn't show you, and lets you silence the ones it doesn't need to see.",
  openGraph: {
    title: "Unseen — a live instrument for Snapchat's hidden signals",
    description:
      "A browser extension that exposes the presence and read-receipt signals Snapchat doesn't show you, and lets you silence the ones it doesn't need to see.",
    url: "https://unseen.cv",
    siteName: "Unseen",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${dataMono.variable} antialiased`}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
