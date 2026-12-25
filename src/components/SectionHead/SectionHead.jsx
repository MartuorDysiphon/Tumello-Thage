import styles from "./SectionHead.module.css";

export default function SectionHead({ index, title }) {
  return (
    <header className={styles.head} data-reveal>
      <span className={styles.index}>[ {index} ]</span>
      <h2 className={styles.title}>{title}</h2>
    </header>
  );
}