export type Service = {
  id: string;
  number: string;
  title: string;
  summary: string;
  includes: string[];
  href: string;
};

export const services: Service[] = [
  {
    id: "websites",
    number: "01",
    title: "Websites",
    summary:
      "Fast, well built sites that explain what you do and make it easy to get in touch.",
    includes: [
      "Company and portfolio sites",
      "Landing pages",
      "SEO ready page structure",
      "Mobile first design",
    ],
    href: "/services",
  },
  {
    id: "web-apps",
    number: "02",
    title: "Web apps",
    summary: "Custom tools shaped around how your business runs.",
    includes: [
      "Dashboards and admin panels",
      "Customer portals",
      "Booking and workflow tools",
      "Integrations and APIs",
    ],
    href: "/services",
  },
  {
    id: "e-commerce",
    number: "03",
    title: "E-commerce",
    summary:
      "Online stores that are quick to buy from and easy to manage.",
    includes: [
      "Product catalogue and search",
      "Payment integration",
      "Order management",
      "Speed and SEO tuned",
    ],
    href: "/services",
  },
  {
    id: "care-plans",
    number: "04",
    title: "Care plans",
    summary:
      "Ongoing support so your site stays fast, secure and current.",
    includes: [
      "Updates and backups",
      "Uptime and security monitoring",
      "Content changes",
      "Regular performance reviews",
    ],
    href: "/services",
  },
  {
    id: "ai-agents",
    number: "05",
    title: "AI agents",
    summary:
      "Custom AI assistants that handle repetitive work for your business.",
    includes: [
      "Customer support and enquiry assistants",
      "Workflow and task automation",
      "Assistants trained on your own documents",
      "Integration with your existing tools",
    ],
    href: "/services",
  },
];
