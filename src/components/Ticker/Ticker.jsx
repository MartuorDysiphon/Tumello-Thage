import styles from "./Ticker.module.css";

const items = [
  "RED TEAMING",
  "OFFENSIVE SECURITY",
  "NETWORK ARCHITECTURE",
  "APPLIED AI",
  "CTF COMPETITOR",
  "REVERSE ENGINEERING",
  "TRYHACKME TOP 1%",
  "SANReN FINALIST",
];

export default function Ticker() {
  return (
    <div className={styles.ticker} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div className={styles.group} key={copy}>
            {items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}