import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.gridbg} aria-hidden="true"></div>

      <div className="container">
        <div className={styles.top}>
          <div className={styles.content} data-reveal>
            <h1 className={styles.name} aria-label="Tumello Phage">
              <span className={styles.line}>Tumello</span>
              <span className={`${styles.line} ${styles.ghost}`}>Phage</span>
            </h1>

            <p className={styles.role}>
              AI &amp; CYBERSECURITY ENGINEER
              <br />
              <span>RED TEAMER · OFFENSIVE SECURITY RESEARCHER</span>
            </p>

            <p className={styles.desc}>
              Computer Networking postgraduate at CUT Free State, ranked in the top 1% on TryHackMe and part of the team that placed third nationally at the 2025 SANReN Cyber Security Challenge. Available for graduate, internship and research roles.
            </p>

            <blockquote className={styles.quote}>
              &ldquo;Break to understand. Build to endure.&rdquo;
            </blockquote>

            <ul className={styles.meta}>
              <li>Johannesburg, ZA</li>
              <li>Open to relocation</li>
              <li>Postgrad @ CUT</li>
            </ul>

            <div className={styles.cta}>
              <a className="btn" href="#projects">View Projects</a>
              <a className="btn btnGhost" href="#contact">Get in Touch</a>
            </div>
          </div>

          <div className={styles.pic} data-reveal style={{ "--reveal-delay": "140ms" }}>
            <div className={styles.folder}>
              <img src="/assets/cytumi.jpg" alt="Portrait of Tumello Phage" />
            </div>
          </div>
        </div>
      </div>

      <span className={styles.hint} aria-hidden="true">SCROLL</span>
    </section>
  );
}