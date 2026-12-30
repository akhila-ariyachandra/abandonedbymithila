import type { Metadata } from "next";
import { Geist, Grenze_Gotisch } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const grenzeGotisch = Grenze_Gotisch({
  variable: "--font-grenze-gotisch",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abandoned by Mithila",
  description: "A graveyard of the games Mithila abandoned to go and play something else.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${grenzeGotisch.variable}`}>
      <body>{children}</body>
    </html>
  );
}
