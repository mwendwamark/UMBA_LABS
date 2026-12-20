import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/Button";
import { TextReveal } from "@/components/TextReveal/TextReveal";
import { siteConfig } from "@/config/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Umba Labs — Web design and development in Nairobi" },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    locale: "en_KE",
    title: "Umba Labs — Web design and development in Nairobi",
    description: siteConfig.description,
  },
};

const services = [
  {
    name: "Websites",
    description: "Marketing sites, portfolios and landing pages.",
  },
  {
    name: "Web Apps",
    description: "Custom applications and internal tools.",
  },
  {
    name: "E-commerce",
    description: "Online stores and checkout experiences.",
  },
  {
    name: "Care Plans",
    description: "Updates, maintenance and ongoing support.",
  },
];

const projects = [
  { title: "TODO: Project one", category: "TODO: Category" },
  { title: "TODO: Project two", category: "TODO: Category" },
  { title: "TODO: Project three", category: "TODO: Category" },
];

const steps = [
  {
    title: "Discover",
    description: "Understand the business, audience and goals.",
  },
  {
    title: "Define",
    description: "Agree the scope, structure and content.",
  },
  {
    title: "Design",
    description: "Design and build the site in the open.",
  },
  {
    title: "Deliver",
    description: "Launch, measure and keep improving.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.heroHeadlineRow}>
              <TextReveal
                as="h1"
                id="hero-title"
                text="Built to be noticed"
                delay={0.05}
                className={styles.heroTitle}
              />
              <p className={styles.heroLead}>
                Umba Labs designs and builds websites and web apps for
                businesses in Kenya and beyond.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Button
                href="/contact"
                theme="black"
                fill="filled"
                variant="icon-after"
                icon={<HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />}
              >
                Get Consultation
              </Button>
              <Button href="/work" theme="black" fill="outline">
                See our work
              </Button>
            </div>
          </div>

          <div className={styles.heroAside}>
            <div className={styles.heroStatement}>
              <p>
                Your next website should work as hard as your business does.
              </p>
            </div>

            <div className={styles.heroLabel}>
              <h2 id="overview-title" className={styles.overviewLabel}>
                Company overview
              </h2>
            </div>

            <div className={styles.heroOverview} aria-labelledby="overview-title">
              <dl className={styles.overviewList}>
                <div className={styles.overviewRow}>
                  <dt className={styles.overviewTerm}>Based</dt>
                  <dd className={styles.overviewDescription}>Nairobi, Kenya</dd>
                </div>
                <div className={styles.overviewRow}>
                  <dt className={styles.overviewTerm}>Services</dt>
                  <dd className={styles.overviewDescription}>
                    Websites, web apps, e-commerce, care plans
                  </dd>
                </div>
                <div className={styles.overviewRow}>
                  <dt className={styles.overviewTerm}>Contact</dt>
                  <dd className={styles.overviewDescription}>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.services} aria-labelledby="services-title">
        <div className="container">
          <TextReveal
            as="h2"
            id="services-title"
            text="What we do"
            className={styles.sectionTitle}
          />
          <ol className={styles.serviceList}>
            {services.map((service, index) => (
              <li key={service.name}>
                <Link href="/services" className={styles.serviceRow} prefetch={false}>
                  <span className={styles.serviceNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.serviceName}>{service.name}</h3>
                  <p className={styles.serviceDescription}>
                    {service.description}
                  </p>
                  <span className={styles.serviceArrow} aria-hidden="true">
                    <HugeiconsIcon icon={ArrowUpRight01Icon} size={24} />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.work} aria-labelledby="work-title">
        <div className="container">
          <div className={styles.sectionHead}>
            <TextReveal
              as="h2"
              id="work-title"
              text="Selected work"
              className={styles.sectionTitle}
            />
            <p className={styles.sectionNote}>
              TODO: replace these placeholders with real case studies.
            </p>
          </div>
          <ul className={styles.workGrid}>
            {projects.map((project) => (
              <li key={project.title} className={styles.project}>
                <div className={styles.projectThumb}>
                  <span className={styles.thumbLabel}>TODO: Image</span>
                </div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectCategory}>{project.category}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="process-title">
        <div className="container">
          <TextReveal
            as="h2"
            id="process-title"
            text="Process"
            className={styles.sectionTitle}
          />
          <ol className={styles.processGrid}>
            {steps.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={`container ${styles.ctaInner}`}>
          <TextReveal
            as="h2"
            id="cta-title"
            text="Have a project in mind?"
            className={styles.ctaTitle}
          />
          <Button
            href="/contact"
            theme="black"
            fill="filled"
            variant="icon-after"
            icon={<HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />}
            className={styles.ctaButton}
          >
            Get Consultation
          </Button>
        </div>
      </section>
    </>
  );
}
