import SectionHead from "../SectionHead/SectionHead.jsx";
import styles from "./Experience.module.css";

const items = [
  {
    date: "NOV / DEC 2025",
    title: "3rd Place National, SANReN Cyber Security Challenge",
    desc: "Represented CUT on team N0T0R10S at the CHPC (CSIR) National Conference, Century City, Cape Town. Qualified from 850 students in 240 teams into the 10-team, four-day national final spanning CTF, physical lock-picking and technical scavenger hunts.",
  },
  {
    date: "SEP 2025",
    title: "Industry Forum Participation",
    desc: "Attended Orange Cyberdefense JUICE 2026 and joined Adapt IT Education’s #teda2025 session on AI and agentic AI.",
  },
  {
    date: "AUG 2026",
    title: "Winner, Huawei Connect South Africa 2026 Campaign",
    desc: "Recognized by Huawei Enterprise South Africa in the Connect 2026 event day social campaign (top 10). Attended and published technical takeaways from the Sandton event.",
  },
  {
    date: "ONGOING",
    title: "CHPC Student Cluster Competition",
    desc: "Listed competitor affiliation alongside CUT.",
  },
];

const certs = [
  "AZ-900 · Microsoft Azure Fundamentals",
  "CNSP · Certified Network Security Practitioner",
  "TRYHACKME · TOP 1% GLOBAL RANKING",
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead index="Experience" title="Experience & Achievements" />

        <div className={styles.grid}>
          <div className={styles.timeline}>
            {items.map((item) => (
              <div className={styles.item} key={item.title} data-reveal>
                <span className={styles.date}>{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <aside className={styles.certs} data-reveal style={{ "--reveal-delay": "140ms" }}>
            <h3>CERTIFICATIONS</h3>
            <ul>
              {certs.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
            <p className={styles.note}>All engagements conducted in authorized, legal environments.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}