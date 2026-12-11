"use client";

import {
  Fragment,
  useCallback,
  useRef,
  type CSSProperties,
} from "react";
import { useInView } from "motion/react";
import styles from "./TextReveal.module.css";

export type TextRevealProps = {
  as: "h1" | "h2" | "p";
  text: string;
  /** Base delay in seconds before the first word reveals. */
  delay?: number;
  id?: string;
  className?: string;
};

/**
 * Splits text into real words and reveals them with transform and opacity only.
 * The full sentence stays in the DOM as text, in reading order, with spaces.
 *
 * Motion's useInView triggers the reveal once; the stagger and transitions live
 * in CSS so the word spans are plain server-rendered text with no JS per word.
 */
export function TextReveal({
  as: Tag,
  text,
  delay = 0,
  id,
  className,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const words = text.split(/\s+/).filter(Boolean);
  const rootClassName = [styles.root, isInView ? styles.visible : null, className]
    .filter(Boolean)
    .join(" ");
  const rootStyle = { "--reveal-delay": `${delay}s` } as CSSProperties;
  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);

  const content = words.map((word, index) => (
    <Fragment key={`${index}-${word}`}>
      <span className={styles.word}>
        <span
          className={styles.wordInner}
          style={{ "--word-index": index } as CSSProperties}
        >
          {word}
        </span>
      </span>
      {index < words.length - 1 ? " " : null}
    </Fragment>
  ));

  if (Tag === "h1") {
    return (
      <h1
        ref={setRef}
        id={id}
        className={rootClassName}
        style={rootStyle}
      >
        {content}
      </h1>
    );
  }

  if (Tag === "h2") {
    return (
      <h2
        ref={setRef}
        id={id}
        className={rootClassName}
        style={rootStyle}
      >
        {content}
      </h2>
    );
  }

  return (
    <p ref={setRef} id={id} className={rootClassName} style={rootStyle}>
      {content}
    </p>
  );
}
