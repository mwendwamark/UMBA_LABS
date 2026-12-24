import type { CSSProperties } from "react";
import {
  PenTool01Icon,
  Rocket01Icon,
  Search01Icon,
  Target01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { TextReveal } from "@/components/TextReveal/TextReveal";
import { processSteps } from "@/content/process";
import styles from "./ProcessStack.module.css";

const stepIcons: Record<string, IconSvgElement> = {
  discover: Search01Icon,
  define: Target01Icon,
  design: PenTool01Icon,
  deliver: Rocket01Icon,
};

const panelClasses = [
  styles.panelInk,
  styles.panelGraphite,
  styles.panelStone,
  styles.panelOrange,
];

export function ProcessStack() {
  return (
    <section className={styles.section} aria-labelledby="process-title">
      <div className="container">
        <header className={styles.header}>
          <TextReveal
            as="h2"
            id="process-title"
            text="Process"
            className={styles.sectionTitle}
          />
          <p className={styles.intro}>
            From first call to launch in four steps. Every step ends with
            something you can see, check and approve.
          </p>
        </header>

        <ol className={styles.stack}>
          {processSteps.map((step, index) => {
            const titleId = `process-${step.id}-title`;

            return (
              <li
                key={step.id}
                className={`${styles.card} ${panelClasses[index]}`}
                style={{ "--i": index } as CSSProperties}
                aria-labelledby={titleId}
              >
                <div className={styles.surface}>
                  <div className={styles.icon} aria-hidden="true">
                    <HugeiconsIcon
                      icon={stepIcons[step.id]}
                      size={480}
                      strokeWidth={1}
                    />
                  </div>

                  <div className={styles.content}>
                    <div className={styles.heading}>
                      <span className={styles.number}>{step.number}</span>
                      <h3 id={titleId} className={styles.stepTitle}>
                        {step.title}
                      </h3>
                    </div>

                    <div className={styles.details}>
                      <p className={styles.summary}>{step.summary}</p>

                      <div className={styles.does}>
                        <p className={styles.label}>What we do</p>
                        <ul className={styles.list}>
                          {step.does.map((item) => (
                            <li key={item} className={styles.listItem}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className={styles.youGet}>
                      <p className={styles.youGetLabel}>You get</p>
                      <p className={styles.youGetText}>{step.youGet}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
