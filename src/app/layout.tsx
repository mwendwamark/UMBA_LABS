import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { siteConfig } from "@/config/site";
import "@/styles/globals.css";
import { bodyFont, headingFont } from "./fonts";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Umba Labs — Web design and development in Nairobi",
    template: "%s | Umba Labs",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Umba Labs — Web design and development in Nairobi",
    description: siteConfig.description,
    url: "/",
    locale: "en_KE",
    // TODO: add a brand OG image once final assets exist.
  },
  twitter: {
    card: "summary",
    title: "Umba Labs — Web design and development in Nairobi",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  // Matches --color-cream in src/styles/tokens.css.
  themeColor: "#f3f2ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
