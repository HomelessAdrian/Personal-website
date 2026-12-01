import { motion } from "motion/react";
import style from "./style.module.scss";

const details = [
  { label: "Email", value: "adrian.kaminskyi@gmail.com", href: "mailto:adrian.kaminskyi@gmail.com" },
  { label: "Phone", value: "+380 66 497 3401", href: "tel:+380664973401" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/adrian-kaminskyi",
    href: "https://linkedin.com/in/adrian-kaminskyi",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/HomelessAdrian",
    href: "https://github.com/HomelessAdrian",
    external: true,
  },
  { label: "Location", value: "Kharkiv, Ukraine" },
];

const Contact = () => {
  return (
    <section className={style.contact} id="contact">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <p className={style.eyebrow}>Contact</p>
        <h2 className={style.title}>Let&apos;s work together</h2>
        <p className={style.description}>
          I&apos;m open to new opportunities and interesting projects. Reach
          out and let&apos;s talk.
        </p>

        <a className={style.mainLink} href="mailto:adrian.kaminskyi@gmail.com">
          adrian.kaminskyi@gmail.com
        </a>

        <div className={style.details}>
          {details.map(({ label, value, href, external }) => (
            <div className={style.detail} key={label}>
              <span className={style.detailLabel}>{label}</span>
              {href ? (
                <a
                  className={style.detailValue}
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {value}
                </a>
              ) : (
                <span className={style.detailValue}>{value}</span>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      <p className={style.footer}>
        © {new Date().getFullYear()} Adrian Kaminskyi. Built with Next.js.
      </p>
    </section>
  );
};

export default Contact;
