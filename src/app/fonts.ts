import { Barlow_Condensed, Figtree } from "next/font/google";

/**
 * Headings: Barlow Condensed, 600 and 700 only.
 */
export const headingFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

/**
 * Body: Google Sans is not licensed for next/font/google, so Figtree is the
 * documented fallback from AGENTS.md. Swap this import when Google Sans is
 * self-hosted.
 */
export const bodyFont = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});
