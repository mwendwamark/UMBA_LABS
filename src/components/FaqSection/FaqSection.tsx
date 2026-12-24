import { Add01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { TextReveal } from "@/components/TextReveal/TextReveal";
import { EnquiryForm } from "@/components/EnquiryForm/EnquiryForm";
import { faqGroups } from "@/content/faqs";
import styles from "./FaqSection.module.css";

export function FaqSection() {
  return (
    <section
      id="faq"
      className={styles.section}
      aria-labelledby="faq-title"
    >
      <div className="container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>FAQ</p>
          <TextReveal
            as="h2"
            id="faq-title"
            text="Questions, answered."
            className={styles.title}
          />
        </header>

        <div className={styles.layout}>
          <div className={styles.faqCol}>
            {faqGroups.map((group, groupIndex) => (
              <div key={group.id} className={styles.group}>
                <h3 className={styles.groupLabel}>{group.label}</h3>
                <div className={styles.list}>
                  {group.items.map((item, itemIndex) => {
                    const isFirst = groupIndex === 0 && itemIndex === 0;

                    return (
                      <details
                        key={item.id}
                        name={`faq-${group.id}`}
                        className={styles.item}
                        open={isFirst ? true : undefined}
                      >
                        <summary className={styles.question}>
                          <span className={styles.questionText}>
                            {item.question}
                          </span>
                          <span className={styles.toggle} aria-hidden="true">
                            <HugeiconsIcon icon={Add01Icon} size={20} />
                          </span>
                        </summary>
                        <p className={styles.answer}>{item.answer}</p>
                      </details>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div id="enquiry" className={styles.enquiryCol}>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
