import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mathi Sankar M R — Full-Stack Developer & Software Engineer",
  description:
    "Full-stack developer and software engineer with 10 months of industry experience across 3 internships. M.Sc. Software Systems at PSG College of Technology.",
  keywords: [
    "Mathi Sankar",
    "full-stack developer",
    "software engineer",
    "portfolio",
    "PSG Tech",
    "KLA",
    "React",
    "Next.js",
    "Python",
  ],
  openGraph: {
    title: "Mathi Sankar M R — Full-Stack Developer",
    description:
      "Portfolio of Mathi Sankar M R — full-stack developer with experience at KLA.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
