import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "@/components/ToastContainer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AIconnect - Premium Communication Platform",
  description: "Experience next-gen real-time communication with AIconnect. Messaging, voice, and collaboration features inspired by Discord.",
  keywords: ["chat", "messaging", "voice", "collaboration", "communication"],
  authors: [{ name: "AIconnect Team" }],
  creator: "AIconnect",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aiconnect.app",
    title: "AIconnect - Premium Communication Platform",
    description: "Next-generation real-time communication platform",
    siteName: "AIconnect",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIconnect",
    description: "Premium real-time communication platform",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
