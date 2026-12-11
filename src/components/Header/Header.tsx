"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight01Icon, Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/Button";
import { siteConfig } from "@/config/site";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.wordmark} aria-label="Umba Labs home">
          Umba Labs
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navLink}
                  prefetch={false}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button
            href="/contact"
            theme="black"
            fill="filled"
            variant="icon-after"
            icon={<HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />}
          >
            Get Consultation
          </Button>
        </div>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <HugeiconsIcon icon={isOpen ? Cancel01Icon : Menu01Icon} size={22} />
        </button>
      </div>

      {isOpen ? (
        <div id="mobile-menu" className={styles.panel}>
          <nav aria-label="Mobile">
            <ul className={styles.panelList}>
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.panelLink}
                    prefetch={false}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            href="/contact"
            theme="black"
            fill="filled"
            variant="icon-after"
            icon={<HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />}
            onClick={closeMenu}
            className={styles.panelButton}
          >
            Get Consultation
          </Button>
        </div>
      ) : null}
    </header>
  );
}
