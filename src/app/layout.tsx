import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import { SoundEffectsProvider } from "@/components/audio/SoundEffectsProvider";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jed Gabriel Malonzo — Software, Mobile & IoT Engineer",
  description:
    "Portfolio of Jed Gabriel Malonzo, BS Information Technology builder from Antipolo, Philippines crafting full-stack web apps, mobile experiences, AI tools, and IoT systems.",
  openGraph: {
    title: "Jed Gabriel Malonzo — Software, Mobile & IoT Engineer",
    description:
      "Full-stack web, Flutter/React Native mobile, AI integration, and ESP32 IoT engineering portfolio.",
    type: "website",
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
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#151312] font-sans text-white antialiased">
        <SoundEffectsProvider />
        {children}
      </body>
    </html>
  );
}
