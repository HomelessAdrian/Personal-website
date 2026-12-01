import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { useTilt } from "@/hooks/useTilt";
import style from "./style.module.scss";

const SurfaceScene = dynamic(() => import("./SurfaceScene"), { ssr: false });

const projects = [
  {
    name: "Attorney Business-Card Website",
    type: "Commercial Project",
    dates: "Jun 2026 – Jul 2026",
    context:
      "Profile website for a Kharkiv-based lawyer, covering bio & practice areas",
    bullets: [
      "Designed and built a business-card website for a lawyer/attorney client in Kharkiv end to end, using Next.js and SCSS.",
      "Built a companion Telegram bot to collect and manage incoming inquiries and client reviews in real time.",
      "Handled on-page SEO to improve the site's organic visibility for local search terms.",
    ],
    tags: ["Next.js", "SCSS", "Telegram Bot API"],
    link: "https://advocate-kaminskaya.com.ua/",
    linkLabel: "Visit website",
  },
  {
    name: "3D Data Visualization",
    type: "Personal Project",
    dates: "Dec 2026",
    context:
      "Interactive 3D charts fed by JSON files, a simulated stream or live weather data",
    bullets: [
      "Built bar, scatter, surface, line-series and network charts, with D3.js for data, scales and layouts and Three.js for rendering.",
      "Made data sources interchangeable: JSON files, a simulated stream and the Open-Meteo weather API.",
      "Covered data transforms, sources, the polling pipeline and settings with Vitest tests.",
    ],
    tags: ["JavaScript", "Three.js", "D3.js", "Vite", "Vitest"],
    link: "https://github.com/HomelessAdrian/3D-graphices",
    linkLabel: "View on GitHub",
    hasPreview: true,
  },
  {
    name: "Trello Clone",
    type: "Personal Project",
    dates: "Nov 2026",
    context: "Collaborative task-management web app inspired by Trello",
    bullets: [
      "Built boards, lists and cards with drag-and-drop in React and TypeScript.",
      "Synchronized changes between users in real time with Firebase, with anonymous sign-in, invite links and Firestore security rules.",
      "Added card descriptions, comments, member assignment, search and filtering in a responsive layout.",
    ],
    tags: ["React", "TypeScript", "Firebase", "React Query", "Styled Components"],
    link: "https://github.com/HomelessAdrian/Trello-clone",
    linkLabel: "View on GitHub",
  },
];

const ProjectCard = ({ project }) => {
  const tilt = useTilt(2);

  return (
    <motion.div
      className={style.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={tilt.style}
      {...tilt.handlers}
    >
      <div className={style.cardHeader}>
        <div>
          <span className={style.type}>{project.type}</span>
          <h3 className={style.name}>{project.name}</h3>
        </div>
        <span className={style.dates}>{project.dates}</span>
      </div>

      <p className={style.context}>{project.context}</p>

      {project.hasPreview && <SurfaceScene className={style.preview} />}

      <ul className={style.bullets}>
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      <div className={style.tags}>
        {project.tags.map((tag) => (
          <span className={style.tag} key={tag}>
            {tag}
          </span>
        ))}
      </div>

      {project.link && (
        <a
          className={style.link}
          href={project.link}
          data-cursor="view"
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.linkLabel} &rarr;
        </a>
      )}
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section className={style.projects} id="projects">
      <p className={style.eyebrow}>Projects</p>
      <h2 className={style.title}>Things I&apos;ve built</h2>

      <div className={style.grid}>
        {projects.map((project) => (
          <ProjectCard project={project} key={project.name} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
