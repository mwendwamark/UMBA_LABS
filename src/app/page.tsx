import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>Umba Labs</h1>
      <p className={styles.todo}>
        TODO: home page to be designed and built in a later phase.
      </p>
    </div>
  );
}
