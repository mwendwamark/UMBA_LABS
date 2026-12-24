// DRAFT: owner must confirm every answer before launch.

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FaqGroup = {
  id: string;
  label: string;
  items: FaqItem[];
};

export const faqGroups: FaqGroup[] = [
  {
    id: "getting-started",
    label: "Getting started",
    items: [
      {
        id: "what-does-umba-labs-do",
        question: "What does Umba Labs do?",
        answer:
          "We design and build websites, web apps, e-commerce stores and AI agents for businesses in Kenya and beyond. After launch, our care plans keep everything updated and running.",
      },
      {
        id: "how-does-a-project-start",
        question: "How does a project start?",
        answer:
          "You send us a short enquiry. We reply to arrange a call, learn about your business, then agree the scope, structure and content before any design begins.",
      },
      {
        id: "outside-nairobi",
        question: "Do you work with businesses outside Nairobi?",
        answer:
          "Yes. We work with businesses across Kenya and beyond. Meetings happen over video or phone.",
      },
    ],
  },
  {
    id: "cost-and-timelines",
    label: "Cost and timelines",
    items: [
      {
        id: "website-cost",
        question: "How much does a website cost?",
        answer:
          "It depends on the number of pages, the features and the content. After a short call we send a written quote before any work starts.",
      },
      {
        id: "project-timeline",
        question: "How long does a project take?",
        answer:
          "A small marketing site takes less time than a web app or an online store. We agree a timeline in the scope, before work begins.",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    items: [
      {
        id: "care-plans",
        question: "What are care plans?",
        answer:
          "Ongoing support after launch: updates and backups, uptime and security monitoring, content changes and regular performance reviews.",
      },
      {
        id: "ai-agents",
        question: "What can an AI agent do for my business?",
        answer:
          "It can answer customer questions, automate repetitive workflows, work from your own documents and connect to the tools you already use.",
      },
      {
        id: "google-rankings",
        question: "Will my website rank on Google?",
        answer:
          "We build the technical foundation: fast pages, clean structure and proper metadata. Rankings also depend on your content, competition and time, so nobody can honestly promise a position.",
      },
    ],
  },
];
