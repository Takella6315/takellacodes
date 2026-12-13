import { DM_Sans } from "next/font/google";
import "./globals.css";
import SimpleHeader from "@/components/SimpleHeader";
import SimpleFooter from "@/components/SimpleFooter";
import ParticleField from "@/components/ParticleField";
import BootSequence from "@/components/BootSequence";
import { ThemeProvider } from "@/components/Providers";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
  metadataBase: new URL("https://takellacodes.vercel.app/"),

  title: {
    template: "Teja Akella| %s",
    default: "Teja Akella| Home",
  },
  description: `Teja Akella's Portfolio Website`,
  referrer: "origin-when-cross-origin",
  keywords: [
    "Teja",
    "Akella",
    "Portfolio",
    "Projects",
    "Contact",
    "Website",
    "Portfolio Website",
  ],
  authors: [
    { name: "Teja" },
    { name: "Akella", url: "https://takellacodes.vercel.app/" },
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
    },
  },
  openGraph: {
    title: "Teja Akella | AI Security Researcher",
    description:
      "AI security, AI safety and alignment, and ML systems researcher. Member of Technical Staff for AI Security & Safety at Lila Sciences and ECE student at Georgia Tech (Cyber Forensics Innovation Lab, Systems for AI Lab). Published at ACM CCS 2026; previously at Capital One and NASA Ames Research Center.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${dmSans.className} flex flex-col min-h-screen antialiased bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <BootSequence />
          <ParticleField />
          <SimpleHeader />
          {children}
          <SimpleFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
