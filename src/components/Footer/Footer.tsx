import Link from "next/link";
import { siteConfig } from "@/config/site";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.contact}>
          <p className={styles.label}>Start a project</p>
          <a className={styles.email} href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.navList}>
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navLink}
                  prefetch={false}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.wordmarkWrap}>
        <Link href="/" className={styles.wordmark} aria-label="Umba Labs home">
          Umba Labs
        </Link>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {year} Umba Labs</p>
        <p>Nairobi, Kenya</p>
      </div>
    </footer>
  );
}
