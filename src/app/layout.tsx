import type { Metadata } from "next";
import { Geist_Mono, Host_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/shared/SmoothScrollProvider";
import { ContactModalProvider } from "@/components/shared/ContactModalContext";
import { IntroSequenceProvider } from "@/components/shared/IntroSequenceContext";
import { ContactModal } from "@/components/shared/ContactModal";
import { PagePreloader } from "@/components/shared/PagePreloader";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-host-grotesk",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hemant Wadhwa — Software Engineer & AI Web Developer",
  description:
    "Personal portfolio of Hemant Wadhwa — Software Engineer, AI Web Developer, and Computer Science Engineering student building intelligent, reliable web experiences.",
  keywords: [
    "Hemant Wadhwa",
    "Portfolio",
    "Software Engineer",
    "AI Web Developer",
    "Next.js",
    "Three.js",
    "Reamora",
  ],
  authors: [{ name: "Hemant Wadhwa", url: "https://github.com/wadhwahemant" }],
  openGraph: {
    title: "Hemant Wadhwa — I Build Digital Experiences That Matter.",
    description:
      "Software Engineer & AI Web Developer turning ambitious ideas into intelligent software through clean code and consistency.",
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
      className={`${hostGrotesk.variable} ${geistMono.variable}`}
    >
      <body className="font-sans bg-[#070707] text-white antialiased">
        <SmoothScrollProvider>
          <IntroSequenceProvider>
            <ContactModalProvider>
              <PagePreloader />
              <div
                aria-hidden="true"
                className="editorial-grain pointer-events-none fixed inset-0 z-30 opacity-[0.035]"
              />
              {children}
              <ContactModal />
            </ContactModalProvider>
          </IntroSequenceProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
