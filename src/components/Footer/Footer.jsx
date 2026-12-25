import styles from "./Footer.module.css";

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>COMPILED 2026 · JOHANNESBURG, SOUTH AFRICA</span>
        <span>RED TEAM ACTIVITIES: AUTHORIZED &amp; LEGAL ONLY</span>
        <button className={styles.toTop} onClick={toTop}>
          RETURN TO TOP ↑
        </button>
      </div>
    </footer>
  );
}