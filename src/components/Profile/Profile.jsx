import SectionHead from "../SectionHead/SectionHead.jsx";
import styles from "./Profile.module.css";

const facts = [
  { label: "ALIAS", value: "prxncessZA (CTF)" },
  { label: "HANDLE", value: "@saint_ree (X)" },
  { label: "STATUS", value: "ACTIVE, SEEKING ROLES" },
  { label: "BASE", value: "JOHANNESBURG, SOUTH AFRICA" },
];

export default function Profile() {
  return (
    <section className="section" id="profile">
      <div className="container">
        <SectionHead index="Profile " title="About Me" />

        <div className={styles.grid}>
          <div className={styles.copy} data-reveal>
            <p>
              Computer Networking postgraduate at the Central University of Technology, Free State, working where offensive security meets applied AI. Ranked in the top one percent globally on TryHackMe, and a member of CUT team N0T0R10S, third place nationally at the 2025 SANReN Cyber Security Challenge.
            </p>
            <p>
              Trained across adversarial testing and infrastructure engineering: enterprise routing, Linux administration, reverse engineering in Ghidra, and full stack development. Available for graduate, internship, research and full time roles.
            </p>
          </div>

          <aside className={styles.panel} data-reveal style={{ "--reveal-delay": "120ms" }}>
            {facts.map((fact) => (
              <p key={fact.label}>
                <span>{fact.label}</span>
                {fact.value}
              </p>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}