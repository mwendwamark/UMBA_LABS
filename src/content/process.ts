export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  summary: string;
  does: string[];
  youGet: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "discover",
    number: "01",
    title: "Discover",
    summary:
      "We learn how your business works, who your customers are and what the site has to achieve.",
    does: [
      "Goals and audience",
      "Market and competitor review",
      "Content audit",
    ],
    youGet: "A short written brief",
  },
  {
    id: "define",
    number: "02",
    title: "Define",
    summary:
      "We agree the scope, structure and content before any design starts.",
    does: [
      "Sitemap and page structure",
      "Features and priorities",
      "Content plan",
    ],
    youGet: "An agreed scope and sitemap",
  },
  {
    id: "design",
    number: "03",
    title: "Design",
    summary:
      "We design and build the site in the open, so you see progress as it happens.",
    does: [
      "Mobile first visual design",
      "Clean, fast code",
      "Regular previews you can open and comment on",
    ],
    youGet: "A working preview link from week one",
  },
  {
    id: "deliver",
    number: "04",
    title: "Deliver",
    summary: "We launch, measure and keep improving.",
    does: [
      "Testing on real devices",
      "Launch and handover",
      "Performance and SEO checks",
    ],
    youGet: "A live site and a handover",
  },
];
