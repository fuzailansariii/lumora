import type { Metadata } from "next";

import { DM_Sans, Libre_Caslon_Text } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const libreCaslon = Libre_Caslon_Text({
  variable: "--font-libre-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Lumora — The Modern Archive",
  description: "Create timeless photobooks from your favorite memories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${libreCaslon.variable}`}
    >
      <body>{children}
        
      </body>
    </html>
  );
}