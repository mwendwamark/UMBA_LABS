"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type TransitionEvent,
} from "react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/Button";
import { TextReveal } from "@/components/TextReveal/TextReveal";
import { projects, type Project, type ProjectPanel } from "@/content/projects";
import styles from "./WorkGrid.module.css";

const REVEAL_QUERY = "(prefers-reduced-motion: no-preference)";

const panelClass: Record<ProjectPanel, string> = {
  orange: styles.panelOrange,
  graphite: styles.panelGraphite,
  stone: styles.panelStone,
};

function hasTodo(project: Project) {
  return project.category.includes("TODO") || project.summary.includes("TODO");
}

function getLiveUrl(project: Project) {
  return project.url && !project.url.startsWith("TODO")
    ? project.url
    : undefined;
}

function ProjectMedia({
  project,
  variant,
  number,
}: {
  project: Project;
  variant: "featured" | "standard";
  number: string;
}) {
  const [failed, setFailed] = useState(false);
  const images = project.images;

  if (!images || failed) {
    return (
      <div className={styles.placeholder}>
        <span>TODO: add screenshots</span>
      </div>
    );
  }

  const isFeatured = variant === "featured";

  return (
    <>
      <span className={styles.mediaNumber} aria-hidden="true">
        {number}
      </span>
      <div className={`${styles.device} ${styles.laptop}`}>
        <div className={styles.deviceFloat}>
          <Image
            src={images.desktop.src}
            alt={`${project.name} ${project.category} website shown on a laptop`}
            width={images.desktop.width}
            height={images.desktop.height}
            sizes={
              isFeatured
                ? "(min-width: 1024px) 52vw, 84vw"
                : "(min-width: 1024px) 30vw, 86vw"
            }
            quality={85}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        </div>
      </div>
      <div className={`${styles.device} ${styles.phone}`}>
        <div className={styles.deviceFloat}>
          <Image
            src={images.mobile.src}
            alt={`${project.name} ${project.category} website shown on a phone`}
            width={images.mobile.width}
            height={images.mobile.height}
            sizes={
              isFeatured
                ? "(min-width: 1024px) 220px, 26vw"
                : "(min-width: 1024px) 100px, 26vw"
            }
            quality={85}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        </div>
      </div>
    </>
  );
}
function CardLink({
  project,
  theme,
}: {
  project: Project;
  theme: "black" | "white";
}) {
  const liveUrl = getLiveUrl(project);

  if (!liveUrl) {
    return null;
  }

  return (
    <Button
      href={liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${project.name} live site, opens in a new tab`}
      theme={theme}
      fill="filled"
      variant="icon-after"
      className={styles.cardLink}
      icon={
        <HugeiconsIcon
          icon={ArrowUpRight01Icon}
          size={16}
          className={styles.arrow}
        />
      }
    >
      View live site
    </Button>
  );
}

export function WorkGrid() {
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [revealing, setRevealing] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const query = window.matchMedia(REVEAL_QUERY);

    if (!query.matches) {
      return;
    }

    const cards = Object.values(cardRefs.current).filter(
      (card): card is HTMLElement => card !== null,
    );

    if (cards.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const slugs = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => (entry.target as HTMLElement).dataset.slug)
          .filter((slug): slug is string => Boolean(slug));

        if (slugs.length === 0) {
          return;
        }

        setRevealed((current) => {
          let next = current;

          for (const slug of slugs) {
            if (!next[slug]) {
              if (next === current) {
                next = { ...current };
              }

              next[slug] = true;
            }
          }

          return next;
        });

        setRevealing((current) => {
          let next = current;

          for (const slug of slugs) {
            if (!next[slug]) {
              if (next === current) {
                next = { ...current };
              }

              next[slug] = true;
            }
          }

          return next;
        });

        for (const slug of slugs) {
          const card = cardRefs.current[slug];

          if (card) {
            observer.unobserve(card);
          }
        }
      },
      { threshold: 0.2 },
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const finishReveal = (slug: string, event: TransitionEvent<HTMLElement>) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    setRevealing((current) =>
      current[slug] ? { ...current, [slug]: false } : current,
    );
  };

  return (
    <section className={styles.section} aria-labelledby="work-title">
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <TextReveal
            as="h2"
            id="work-title"
            text="Selected work"
            className={styles.title}
          />
          <p className={styles.note}>Recent projects</p>
        </header>

        <div className={styles.grid}>
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");
            const isFeatured = index === 0;
            const isDevelopment = project.status === "in-development";
            const linked = Boolean(getLiveUrl(project));
            const titleId = `work-${project.slug}-title`;
            const cardClasses = [
              styles.card,
              isDevelopment ? styles.development : panelClass[project.panel],
              isFeatured ? styles.featured : "",
              linked ? styles.linked : "",
              revealed[project.slug] ? styles.revealed : "",
              revealing[project.slug] ? styles.revealing : "",
            ]
              .filter(Boolean)
              .join(" ");
            const revealStyle = { "--i": index } as CSSProperties;
            const cardRef = (node: HTMLElement | null) => {
              cardRefs.current[project.slug] = node;
            };
            const onTransitionEnd = (event: TransitionEvent<HTMLElement>) =>
              finishReveal(project.slug, event);

            if (isDevelopment) {
              return (
                <article
                  key={project.slug}
                  ref={cardRef}
                  className={cardClasses}
                  style={revealStyle}
                  data-reveal-card
                  data-slug={project.slug}
                  aria-labelledby={titleId}
                  onTransitionEnd={onTransitionEnd}
                >
                  <span className={styles.developmentNumber}>{number}</span>
                  <div className={styles.developmentBody}>
                    <h3 id={titleId} className={styles.developmentTitle}>
                      {project.name}
                    </h3>
                    <p className={styles.developmentSummary}>
                      {project.summary}
                    </p>
                  </div>
                  <p className={styles.statusLabel}>
                    <span className={styles.statusMarker} aria-hidden="true" />
                    In development
                  </p>
                </article>
              );
            }

            if (isFeatured) {
              return (
                <article
                  key={project.slug}
                  ref={cardRef}
                  className={cardClasses}
                  style={revealStyle}
                  data-reveal-card
                  data-slug={project.slug}
                  aria-labelledby={titleId}
                  onTransitionEnd={onTransitionEnd}
                >
                  <div className={styles.featuredMedia}>
                    <ProjectMedia
                      project={project}
                      variant="featured"
                      number={number}
                    />
                  </div>

                  <div className={styles.featuredInfo}>
                    <div
                      className={styles.metaRow}
                      style={{ "--i": 0 } as CSSProperties}
                    >
                      <span className={styles.number}>{number}</span>
                      <span className={styles.category}>
                        {project.category}
                      </span>
                      {hasTodo(project) ? (
                        <span className={styles.todoLabel}>TODO</span>
                      ) : null}
                    </div>

                    <h3
                      id={titleId}
                      className={styles.featuredTitle}
                      style={{ "--i": 1 } as CSSProperties}
                    >
                      {project.name}
                    </h3>

                    <p
                      className={styles.featuredSummary}
                      style={{ "--i": 2 } as CSSProperties}
                    >
                      {project.summary}
                    </p>

                    {project.highlights?.length ? (
                      <ul
                        className={styles.highlights}
                        style={{ "--i": 3 } as CSSProperties}
                      >
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className={styles.highlight}>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {project.tags?.length ? (
                      <ul
                        className={styles.tags}
                        aria-label={`${project.name} technologies`}
                        style={{ "--i": 4 } as CSSProperties}
                      >
                        {project.tags.map((tag) => (
                          <li key={tag} className={styles.tag}>
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {project.year !== undefined || project.role ? (
                      <dl
                        className={styles.metaList}
                        style={{ "--i": 5 } as CSSProperties}
                      >
                        {project.year !== undefined ? (
                          <div className={styles.metaItem}>
                            <dt className={styles.metaTerm}>Year</dt>
                            <dd className={styles.metaDescription}>
                              {project.year}
                            </dd>
                          </div>
                        ) : null}
                        {project.role ? (
                          <div className={styles.metaItem}>
                            <dt className={styles.metaTerm}>Role</dt>
                            <dd className={styles.metaDescription}>
                              {project.role}
                            </dd>
                          </div>
                        ) : null}
                      </dl>
                    ) : null}

                    {linked ? (
                      <div
                        className={styles.action}
                        style={{ "--i": 6 } as CSSProperties}
                      >
                        <CardLink project={project} theme="black" />
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.slug}
                ref={cardRef}
                className={cardClasses}
                style={revealStyle}
                data-reveal-card
                data-slug={project.slug}
                aria-labelledby={titleId}
                onTransitionEnd={onTransitionEnd}
              >
                <div className={styles.standardMedia}>
                  <ProjectMedia
                    project={project}
                    variant="standard"
                    number={number}
                  />{" "}
                </div>

                <div className={styles.standardInfo}>
                  <div className={styles.metaRow}>
                    <span className={styles.number}>{number}</span>
                    <span className={styles.category}>{project.category}</span>
                    {hasTodo(project) ? (
                      <span className={styles.todoLabel}>TODO</span>
                    ) : null}
                  </div>

                  <h3 id={titleId} className={styles.standardTitle}>
                    {project.name}
                  </h3>
                  <p className={styles.standardSummary}>{project.summary}</p>

                  {project.tags?.length ? (
                    <ul
                      className={styles.tags}
                      aria-label={`${project.name} technologies`}
                    >
                      {project.tags.map((tag) => (
                        <li key={tag} className={styles.tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {linked ? (
                    <div className={styles.action}>
                      <CardLink
                        project={project}
                        theme={project.panel === "graphite" ? "white" : "black"}
                      />
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
