import SectionHead from "../SectionHead/SectionHead.jsx";
import styles from "./Contact.module.css";

const channels = [
  { label: "GITHUB", handle: "prxncessZA", href: "https://github.com/tumellop" },
  { label: "LINKEDIN", handle: "Tumello Phage", href: "https://www.linkedin.com/in/tumellophage/" },
  { label: "X", handle: "@saint_ree", href: "https://x.com/saint_ree" },
];

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead index="Contact" title="Get in Touch" />

        <p className={styles.lede} data-reveal>
          Open to full time, graduate, internship and research roles across South Africa. Willing to relocate. Reach out through any channel below.
        </p>

        <div className={styles.links}>
          {channels.map((channel, i) => (
            <a
              className={styles.btn}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              key={channel.label}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` }}
            >
              {channel.label}
              <span>{channel.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}