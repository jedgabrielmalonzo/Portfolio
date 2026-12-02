import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import { SoundEffectsProvider } from "@/components/audio/SoundEffectsProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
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

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("portfolio-theme");var m=(t==="light"||t==="dark")?t:"dark";var r=document.documentElement;r.classList.remove("light","dark");r.classList.add(m);r.dataset.theme=m;r.style.colorScheme=m;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-canvas)] font-sans text-[var(--text-ink)] antialiased">
        <ThemeProvider>
          <SoundEffectsProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
