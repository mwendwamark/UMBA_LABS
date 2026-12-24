import type { Metadata } from "next";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/Button";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import { ProcessStack } from "@/components/ProcessStack";
import { ServicesScroll } from "@/components/ServicesScroll";
import { TextReveal } from "@/components/TextReveal/TextReveal";
import { WorkGrid } from "@/components/WorkGrid";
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
                text="Software Built to be noticed"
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
                href="#enquiry"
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
                    Websites, web apps, e-commerce, AI agents, care plans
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

      <ServicesScroll />

      <WorkGrid />

      <ProcessStack />

      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={`container ${styles.ctaInner}`}>
          <TextReveal
            as="h2"
            id="cta-title"
            text="Have a project in mind?"
            className={styles.ctaTitle}
          />
          <Button
            href="#enquiry"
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

      <FaqSection />
    </>
  );
}
