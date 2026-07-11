import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "../styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vidiyal | Emergency Response & Donation Platform",
  description: "A donation platform where emergency crisis response meets transparent, verified NGO aid.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} scroll-smooth`}>
      <body className="bg-bg text-text min-h-screen font-sans antialiased selection:bg-ongoing/10 selection:text-ongoing">
        {children}
      </body>
    </html>
  );
}
