import SectionHead from "../SectionHead/SectionHead.jsx";
import styles from "./Projects.module.css";

const projects = [
  {
    index: "PROJECT 01",
    title: "Enterprise Network Design & Implementation",
    desc: "Full enterprise topology simulated in EVE-NG. Multi-protocol dynamic routing across BGP, OSPF and EIGRP, layered with security frameworks and high availability mechanisms.",
    tags: ["EVE-NG", "BGP", "OSPF", "EIGRP", "HA"],
    href: "https://github.com/tumellop/advanced-network-design-implementation",
  },
  {
    index: "PROJECT 02",
    title: "Student Management System",
    desc: "C# web application on ASP.NET Core MVC and Razor Pages, structured around Onion Architecture. Identity-based authentication, Web API endpoints and dynamic database generation.",
    tags: ["C#", "ASP.NET Core", "Onion Architecture", "Identity"],
    href: "https://github.com/tumellop/Student-Management-System",
  },
  {
    index: "PROJECT 03",
    title: "Vulnerability Research & Reference Repos",
    desc: "Maintained a proof-of-concept fork for CVE-2023-22515, Atlassian Confluence broken access control, for defensive and offensive study. Curated developer reference material via free-programming-books.",
    tags: ["CVE-2023-22515", "Python", "Research"],
    href: "https://github.com/tumellop/CVE-2023-22515",
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead index="Portfolio" title="Selected Projects" />

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <a
              className={styles.card}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              key={project.index}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` }}
            >
              <span className={styles.index}>{project.index}</span>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <ul className={styles.tags}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span className={styles.link}>VIEW REPOSITORY</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}