import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Button,
  type ButtonFill,
  type ButtonTheme,
  type ButtonVariant,
} from "@/components/Button";
import styles from "./styleguide.module.css";

export const metadata: Metadata = {
  title: "Button styleguide",
  robots: {
    index: false,
    follow: false,
  },
};

const variants: Array<{ value: ButtonVariant; label: string }> = [
  { value: "icon-before", label: "Icon before" },
  { value: "icon-after", label: "Icon after" },
  { value: "plain", label: "Plain" },
];

const themes: Array<{ value: ButtonTheme; label: string }> = [
  { value: "black", label: "Black" },
  { value: "white", label: "White" },
  { value: "orange", label: "Orange" },
];

const fills: Array<{ value: ButtonFill; label: string }> = [
  { value: "filled", label: "Filled" },
  { value: "outline", label: "Outline" },
];

const icons: Record<Exclude<ButtonVariant, "plain">, ReactNode> = {
  "icon-before": <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />,
  "icon-after": <HugeiconsIcon icon={ArrowRight01Icon} size={16} />,
};

function ButtonGrid({
  variant,
  surface,
}: {
  variant: ButtonVariant;
  surface: "light" | "dark";
}) {
  return (
    <div
      className={`${styles.panel} ${
        surface === "light" ? styles.panelLight : styles.panelDark
      }`}
    >
      <p className={styles.panelLabel}>
        On {surface} background
      </p>
      <ul className={styles.grid}>
        {themes.map((theme) =>
          fills.map((fill) => (
            <li key={`${theme.value}-${fill.value}`} className={styles.cell}>
              <Button
                variant={variant}
                theme={theme.value}
                fill={fill.value}
                icon={variant === "plain" ? undefined : icons[variant]}
              >
                Get Consultation
              </Button>
              <span className={styles.caption}>
                {theme.label} / {fill.label}
              </span>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Temporary route</p>
        <h1 className={styles.title}>Button styleguide</h1>
        <p className={styles.lead}>
          Every combination of 3 variants, 3 themes and 2 fills, shown on light
          and dark backgrounds. 36 buttons in total. Remove this route before
          launch.
        </p>
        <p className={styles.note}>
          Rule: outline orange is only for dark backgrounds.
        </p>
      </header>

      {variants.map((variant) => (
        <section
          key={variant.value}
          className={styles.section}
          aria-labelledby={`variant-${variant.value}`}
        >
          <h2 id={`variant-${variant.value}`} className={styles.sectionTitle}>
            {variant.label}
          </h2>
          <div className={styles.panels}>
            <ButtonGrid variant={variant.value} surface="light" />
            <ButtonGrid variant={variant.value} surface="dark" />
          </div>
        </section>
      ))}
    </div>
  );
}
