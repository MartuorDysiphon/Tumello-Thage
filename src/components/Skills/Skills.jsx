import SectionHead from "../SectionHead/SectionHead.jsx";
import styles from "./Skills.module.css";

const groups = [
  {
    index: "01",
    title: "OFFENSIVE SECURITY",
    items: ["Red teaming", "Offensive security research", "CTF scenario analysis", "Vulnerability reproduction", "Binary analysis (Ghidra)"],
  },
  {
    index: "02",
    title: "NETWORK & INFRA",
    items: ["EVE-NG simulation", "BGP · OSPF · EIGRP", "High availability design", "Cisco technologies", "Linux · Docker"],
  },
  {
    index: "03",
    title: "LANGUAGES",
    items: ["Python · Bash · PowerShell", "C · C++ · C#", "JavaScript · TypeScript", "Assembly", "Oracle SQL"],
  },
  {
    index: "04",
    title: "PLATFORMS",
    items: ["ASP.NET Core MVC", "Razor Pages", "Git", "Visual Studio · VS Code", "Android Studio"],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead index="Skills " title="Core Skills" />

        <div className={styles.grid}>
          {groups.map((group) => (
            <article className={styles.group} key={group.index} data-reveal>
              <h3>
                <span>{group.index} / </span>
                {group.title}
              </h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}