import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wasif23ahad.me"),
  title: "Mohammad Wasif Ahad — AI Engineer",
  description:
    "Portfolio of Mohammad Wasif Ahad, an AI Engineer building production LLM systems, agentic workflows, and security-first backends.",
  openGraph: {
    title: "Mohammad Wasif Ahad — AI Engineer",
    description:
      "Portfolio of Mohammad Wasif Ahad, an AI Engineer building production LLM systems, agentic workflows, and security-first backends.",
    type: "website",
    url: "https://www.wasif23ahad.me",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Wasif Ahad — AI Engineer",
    description:
      "Portfolio of Mohammad Wasif Ahad, an AI Engineer building production LLM systems, agentic workflows, and security-first backends.",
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
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
        {children}
      </body>
    </html>
  );
}
