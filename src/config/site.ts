export type NavItem = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Umba Labs",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "info@umbalabs.co.ke",
  description:
    "Umba Labs designs and builds fast, modern websites, web apps and AI agents for businesses in Kenya and beyond.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;
