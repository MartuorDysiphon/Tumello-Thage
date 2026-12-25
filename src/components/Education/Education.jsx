import SectionHead from "../SectionHead/SectionHead.jsx";
import styles from "./Education.module.css";

const qualifications = [
  {
    tag: "CURRENT",
    title: "Postgraduate Diploma in Computer Networking",
    desc: "Central University of Technology, Free State. Current enrolment, specialising in offensive security and applied AI.",
  },
  {
    tag: "COMPLETE",
    title: "Advanced Diploma in Computer Networking",
    desc: "Central University of Technology, Free State. Advanced network design, routing and security architecture.",
  },
  {
    tag: "COMPLETE",
    title: "Diploma in Computer Networking",
    desc: "Central University of Technology, Free State. Foundational networking, systems administration and infrastructure.",
  },
];

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHead index="Education" title="Formal Qualifications" />

        <div className={styles.grid}>
          {qualifications.map((qual) => (
            <article className={styles.item} key={qual.title} data-reveal>
              <span className={styles.tag}>{qual.tag}</span>
              <h3>{qual.title}</h3>
              <p>{qual.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}