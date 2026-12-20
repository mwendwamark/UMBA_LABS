"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/Button";
import { TextReveal } from "@/components/TextReveal/TextReveal";
import { services } from "@/content/services";
import styles from "./ServicesScroll.module.css";

const PINNED_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export function ServicesScroll() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinned, setIsPinned] = useState(false);
  const [revealed, setRevealed] = useState<boolean[]>(() =>
    services.map(() => false),
  );
  const activeIndexRef = useRef(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(PINNED_QUERY);
    const updatePinned = () => setIsPinned(mediaQuery.matches);

    updatePinned();
    mediaQuery.addEventListener("change", updatePinned);

    return () => mediaQuery.removeEventListener("change", updatePinned);
  }, []);

  useEffect(() => {
    if (!isPinned) {
      return;
    }

    const steps = stepRefs.current.filter(
      (step): step is HTMLDivElement => step !== null,
    );

    if (steps.length === 0) {
      return;
    }

    const intersecting = new Map<Element, { index: number; ratio: number }>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            intersecting.set(entry.target, {
              index,
              ratio: entry.intersectionRatio,
            });
          } else {
            intersecting.delete(entry.target);
          }
        }

        let next = activeIndexRef.current;
        let bestRatio = -1;

        for (const { index, ratio } of intersecting.values()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            next = index;
          }
        }

        if (bestRatio >= 0 && next !== activeIndexRef.current) {
          activeIndexRef.current = next;
          setActiveIndex(next);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    steps.forEach((step) => observer.observe(step));

    return () => observer.disconnect();
  }, [isPinned]);

  useEffect(() => {
    const panels = panelRefs.current.filter(
      (panel): panel is HTMLElement => panel !== null,
    );

    if (panels.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          const index = Number((entry.target as HTMLElement).dataset.index);
          currentObserver.unobserve(entry.target);
          setRevealed((current) => {
            if (current[index]) {
              return current;
            }

            const next = [...current];
            next[index] = true;
            return next;
          });
        }
      },
      { threshold: 0.15 },
    );

    panels.forEach((panel) => observer.observe(panel));

    return () => observer.disconnect();
  }, []);

  const scrollToStep = (index: number) => {
    const step = stepRefs.current[index];

    if (!step) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    step.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section className={styles.section} aria-labelledby="services-title">
      <div className={styles.track}>
        <div className={styles.steps} aria-hidden="true">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
              className={styles.step}
              data-index={index}
            />
          ))}
        </div>

        <div className={styles.stage}>
          <div className={styles.stageLayout}>
            <div className={styles.titleCol}>
              <TextReveal
                as="h2"
                id="services-title"
                text="What we do"
                className={styles.sectionTitle}
              />
              <div className={styles.titles}>
                {services.map((service, index) => {
                  const active = index === activeIndex;

                  return (
                    <button
                      key={service.id}
                      type="button"
                      className={`${styles.titleButton} ${
                        active ? styles.titleActive : ""
                      }`}
                      aria-label={`${service.number} ${service.title}`}
                      aria-controls={`service-panel-${service.id}`}
                      aria-current={active ? "true" : undefined}
                      onClick={() => scrollToStep(index)}
                    >
                      <span className={styles.titleNumber}>
                        {service.number}
                      </span>
                      <span>{service.title}</span>
                    </button>
                  );
                })}
              </div>
              <div
                className={styles.progress}
                aria-hidden="true"
                style={
                  {
                    "--progress-scale": (activeIndex + 1) / services.length,
                  } as CSSProperties
                }
              >
                <span className={styles.progressBar} />
              </div>
            </div>

            <div className={styles.panels}>
              {services.map((service, index) => {
                const active = index === activeIndex;

                return (
                  <article
                    key={service.id}
                    id={`service-panel-${service.id}`}
                    ref={(node) => {
                      panelRefs.current[index] = node;
                    }}
                    className={[
                      styles.panel,
                      active ? styles.panelActive : "",
                      revealed[index] ? styles.panelRevealed : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    data-index={index}
                    aria-labelledby={`service-title-${service.id}`}
                    aria-hidden={isPinned && !active ? true : undefined}
                  >
                    <div className={styles.panelHead}>
                      <span className={styles.panelNumber}>
                        {service.number}
                      </span>
                      <h3
                        id={`service-title-${service.id}`}
                        className={styles.panelTitle}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <p className={styles.panelSummary}>{service.summary}</p>
                    <ul className={styles.includes}>
                      {service.includes.map((item) => (
                        <li key={item} className={styles.includeItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Button
                      href={service.href}
                      theme="white"
                      fill="outline"
                      variant="icon-after"
                      icon={
                        <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />
                      }
                      className={styles.learnMore}
                      tabIndex={isPinned && !active ? -1 : undefined}
                    >
                      Learn more
                      <span className={styles.srOnly}>
                        {" "}
                        about {service.title}
                      </span>
                    </Button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
