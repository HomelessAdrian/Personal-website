import { motion } from "motion/react";
import { useTilt } from "@/hooks/useTilt";
import style from "./style.module.scss";

const categories = [
  {
    title: "Languages & Frameworks",
    skills: [
      { name: "JavaScript (ES6+)", years: "5+ yrs" },
      { name: "TypeScript", years: "~5 yrs" },
      { name: "React.js", years: "~5 yrs" },
      { name: "Next.js", years: "~2 mo" },
      { name: "HTML5", years: "5+ yrs" },
      { name: "CSS3 / SCSS / SASS", years: "~2.5 yrs" },
    ],
  },
  {
    title: "State Management & Data",
    skills: [
      { name: "Redux", years: "~1.5 yrs" },
      { name: "Redux-Saga / Thunk", years: "~1.5 yrs" },
      { name: "MobX", years: "~3.5 yrs" },
      { name: "Zustand", years: "~1.5 yrs" },
      { name: "React Query", years: "~1.5 yrs" },
      { name: "REST API", years: "~3.5 yrs" },
    ],
  },
  {
    title: "Testing & Quality",
    skills: [
      { name: "Jest", years: "~3 yrs" },
      { name: "Enzyme", years: "~2 yrs" },
      { name: "Protractor", years: "~1.5 yrs" },
    ],
  },
  {
    title: "Enterprise & CMS",
    skills: [{ name: "AEM (Adobe Experience Manager)", years: "~1.5 yrs" }],
  },
  {
    title: "Tooling & Workflow",
    skills: [
      { name: "Vite", years: "5+ yrs" },
      { name: "Webpack", years: "5+ yrs" },
      { name: "Axios", years: "5+ yrs" },
      { name: "Git", years: "5+ yrs" },
      { name: "Figma", years: "5+ yrs" },
      { name: "React Hook Form", years: "5+ yrs" },
      { name: "React Router", years: "5+ yrs" },
      { name: "Vercel", years: "5+ yrs" },
    ],
  },
  {
    title: "Engineering Practices",
    skills: [
      { name: "SOLID", years: "5+ yrs" },
      { name: "GRASP", years: "5+ yrs" },
      { name: "DRY", years: "5+ yrs" },
      { name: "KISS", years: "5+ yrs" },
      { name: "YAGNI", years: "5+ yrs" },
      { name: "BEM", years: "5+ yrs" },
      { name: "Agile / Scrum", years: "5+ yrs" },
    ],
  },
];

const SkillCard = ({ category, index }) => {
  const tilt = useTilt(5);

  return (
    <motion.div
      className={style.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.05 }}
      style={tilt.style}
      {...tilt.handlers}
    >
      <h3 className={style.cardTitle}>{category.title}</h3>
      <div className={style.tags}>
        {category.skills.map(({ name, years }) => (
          <span
            className={style.tag}
            key={name}
            tabIndex={0}
            aria-label={`${name}, ${years} of experience`}
          >
            {name}
            <span className={style.tooltip} role="tooltip">
              {years}
              <span className={style.tooltipSuffix}> experience</span>
            </span>
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section className={style.skills} id="skills">
      <p className={style.eyebrow}>Skills</p>
      <h2 className={style.title}>Tools &amp; technologies</h2>

      <div className={style.grid}>
        {categories.map((category, index) => (
          <SkillCard category={category} index={index} key={category.title} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
