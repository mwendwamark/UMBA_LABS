export type ProjectPanel = "orange" | "graphite" | "stone";
export type ProjectStatus = "live" | "in-development";

export type ProjectImages = {
  desktop: string;
  mobile: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  highlights?: string[];
  tags?: string[];
  url?: string;
  year?: number;
  role?: string;
  panel: ProjectPanel;
  status?: ProjectStatus;
  images?: ProjectImages;
};

export const projects: Project[] = [
  {
    slug: "turfske",
    name: "TurfsKE",
    category: "Booking platform",
    summary:
      "Find and book football pitches across Kenya. Pick a slot, pay online and show a booking code.",
    highlights: [
      "Real time slot availability",
      "Paystack checkout and booking codes",
      "Dashboard for turf managers",
    ],
    tags: ["Next.js", "Paystack", "Dashboard"],
    url: "https://turfske.co.ke",
    // TODO: add the launch year once confirmed.
    year: undefined,
    // TODO: add the project role once confirmed.
    role: undefined,
    panel: "orange",
    status: "live",
    images: {
      desktop: "/work/turfske/desktop.web",
      mobile: "/work/turfske/mobile.web",
    },
  },
  {
    slug: "kilimo-link",
    name: "KilimoLink",
    category: "Agri marketplace",
    summary:
      "A platform that links farmers directly to buyers, with separate sign up for each and a produce catalogue.",
    tags: ["Next.js"],
    url: "https://kilimolink.vercel.app",
    // TODO: add the launch year once confirmed.
    year: undefined,
    // TODO: add the project role once confirmed.
    role: undefined,
    panel: "graphite",
    status: "live",
    images: {
      desktop: "/work/kilimo-link/desktop.webp",
      mobile: "/work/kilimo-link/mobile.webp",
    },
  },
  {
    slug: "kaputei-motors",
    name: "Kaputei Motors",
    category: "Dealership website",
    summary:
      "A used car dealership site with searchable inventory, clear pricing and a page for every vehicle.",
    tags: ["Next.js", "Supabase"],
    url: "https://kaputeimotors.vercel.app",
    // TODO: add the launch year once confirmed.
    year: undefined,
    // TODO: add the project role once confirmed.
    role: undefined,
    panel: "stone",
    status: "live",
    images: {
      desktop: "/work/kaputei-motors/desktop.webp",
      mobile: "/work/kaputei-motors/mobile.webp",
    },
  },
  {
    slug: "retention-system",
    name: "Customer retention system",
    category: "In development",
    // TODO: replace with a one line description from the owner.
    summary: "A customer retention system, currently being built.",
    panel: "graphite",
    status: "in-development",
  },
];