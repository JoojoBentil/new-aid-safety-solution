import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BUSINESS } from "@/lib/constants";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://newaidsafetysolution.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "New Aid Safety Solution | CCTV, Electric Fence & Automated Gates",
    template: "%s | New Aid Safety Solution",
  },
  description:
    "New Aid Safety Solution provides CCTV camera installation, electric fence installation and automated gate solutions to help protect homes and businesses.",
  keywords: [
    "New Aid Safety Solution",
    "CCTV camera installation",
    "electric fence installation",
    "automated gate installation",
    "security technology solutions",
    "home security installation",
    "commercial security systems",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: BUSINESS.shortName,
    title: "New Aid Safety Solution | CCTV, Electric Fence & Automated Gates",
    description:
      "New Aid Safety Solution provides CCTV camera installation, electric fence installation and automated gate solutions to help protect homes and businesses.",
    images: [
      {
        url: "/images/hero-security.jpg",
        width: 1200,
        height: 630,
        alt: "New Aid Safety Solution — Smart Security Solutions for Homes and Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "New Aid Safety Solution | CCTV, Electric Fence & Automated Gates",
    description:
      "CCTV camera installation, electric fence installation, and automated gate solutions for homes and businesses.",
    images: ["/images/hero-security.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#102C65" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1221" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-ink antialiased dark:bg-[#0B1221] dark:text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
