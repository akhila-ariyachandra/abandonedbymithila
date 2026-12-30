import type { Metadata } from "next";
import { Barlow_Semi_Condensed, New_Rocker } from "next/font/google";

const barlow = Barlow_Semi_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const newRocker = New_Rocker({
  variable: "--font-new-rocker",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Abandoned by Mithila",
  description: "A graveyard of the games Mithila abandoned to go and play something else.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${newRocker.variable}`}>
      <body>{children}</body>
    </html>
  );
}
