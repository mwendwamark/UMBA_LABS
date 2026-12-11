export type NavItem = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Umba Labs",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://umbalabs.co.ke",
  email: "info@umbalabs.co.ke",
  description:
    "Umba Labs is a web design and development studio in Nairobi. We design and build fast, considered websites.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;
