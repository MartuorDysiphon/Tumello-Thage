import { useEffect, useState } from "react";
import useScrollSpy from "../../hooks/useScrollSpy.js";
import styles from "./Header.module.css";

const links = [
  { id: "profile", label: "Profile" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [time, setTime] = useState("--:--:--");
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(links.map((link) => link.id));

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-ZA", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Africa/Johannesburg",
      }).format(new Date());

    setTime(format());
    const interval = setInterval(() => setTime(format()), 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.brand} href="#top" onClick={() => setOpen(false)}>
          Tumello Phage
        </a>

        <nav className={styles.nav} aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? styles.active : ""}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.right}>
          <span className={styles.clock}>
            JHB <b>{time}</b>
          </span>
          <button
            className={`${styles.burger} ${open ? styles.open : ""}`}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <nav className={`${styles.menu} ${open ? styles.open : ""}`} aria-label="Mobile">
        {links.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}