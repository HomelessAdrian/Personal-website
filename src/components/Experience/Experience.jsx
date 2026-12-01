import Image from "next/image";
import { motion } from "motion/react";
import { useTilt } from "@/hooks/useTilt";
import style from "./style.module.scss";

const jobs = [
  {
    id: "waites-full-service-dashboard",
    role: "Full Service Dashboard",
    company: "Waites Sensor Technologies",
    logo: "/logos/waites.svg",
    dates: "Mar 2025 – Jul 2026",
    context: "Industrial IoT / predictive-maintenance SaaS platform",
    bullets: [
      "Built a real-time equipment health monitoring tool inside Waites' predictive maintenance platform, enabling field technicians and condition monitoring analysts to collaborate directly on prioritized maintenance actions.",
      "Standardized state and data-fetching architecture across three Waites products using Zustand and React Query, reducing duplicated logic between applications.",
    ],
    tags: ["React", "TypeScript", "Zustand", "React Query"],
  },
  {
    id: "waites-csm-dashboard",
    role: "Customer Success Manager Dashboard",
    company: "Waites Sensor Technologies",
    logo: "/logos/waites.svg",
    dates: "Jun 2025 – Jul 2026",
    context: "Industrial IoT / predictive-maintenance SaaS platform",
    bullets: [
      "Developed an internal tool giving CSM teams visibility into customer site status, deployment progress, and prioritized actions across industrial facilities.",
    ],
    tags: ["React", "TypeScript", "Zustand", "React Query"],
  },
  {
    id: "waites-asset-builder",
    role: "Asset Builder",
    company: "Waites Sensor Technologies",
    logo: "/logos/waites.svg",
    dates: "Nov 2025 – Jul 2026",
    context: "Industrial IoT / predictive-maintenance SaaS platform",
    bullets: [
      "Contributed to an early-stage internal tool for structuring equipment and sensor-data relationships ahead of future monitoring dashboards, working closely with product on data modeling decisions.",
    ],
    tags: ["React", "TypeScript", "Zustand", "React Query"],
  },
  {
    id: "dazn",
    role: "Frontend Developer",
    company: "DAZN",
    logo: "/logos/dazn.png",
    dates: "Jun 2022 – Aug 2024",
    context: "Global sports streaming platform",
    bullets: [
      "Delivered React/TypeScript features for a high-traffic, latency-sensitive live sports streaming product used by a global audience.",
      "Used MobX to manage complex, real-time UI state — live scores, subscription and playback flows — with predictable, observable data flow.",
      "Partnered with design and backend teams to translate UI/UX specifications into performant, production-ready components, with Jest coverage for critical flows.",
    ],
    tags: ["React", "TypeScript", "MobX", "SCSS", "Jest"],
  },
  {
    id: "merkur",
    role: "Frontend Developer",
    company: "MERKUR Slots / MERKUR Casino",
    logo: "/logos/merkur.png",
    dates: "Jul 2021 – Mar 2023",
    context: "iGaming platform for European markets",
    bullets: [
      "Built and maintained a customer-facing gambling platform for European markets using React, TypeScript, Redux and Redux-Saga.",
      "Integrated Adobe Experience Manager (AEM) for content-managed marketing pages, bridging content and engineering workflows in a regulated, compliance-sensitive industry.",
      "Established automated test coverage with Jest and Protractor to reduce regression risk across frequent releases.",
    ],
    tags: ["React", "TypeScript", "Redux-Saga", "AEM", "Jest", "Protractor"],
  },
  {
    id: "iterius",
    role: "Frontend Developer",
    company: "Iterius (Customer: SMISS)",
    logo: "/logos/iterius.svg",
    dates: "Jun 2021 – Nov 2024",
    context: "Time-tracking & reporting application",
    bullets: [
      "Built a time-tracking application for monitoring hours spent on projects and tasks, with per-employee/per-user reporting.",
      "Designed reusable React components and integrated REST APIs with TypeScript for type-safe data flow throughout the app.",
      "Used MobX for predictable, observable state management across the application.",
    ],
    tags: ["React", "TypeScript", "MobX", "REST API"],
  },
];

const ExperienceCard = ({ job }) => {
  const tilt = useTilt(3);

  return (
    <motion.div className={style.card} style={tilt.style} {...tilt.handlers}>
      <div className={style.entryHeader}>
        <div className={style.titleGroup}>
          <div className={style.logoBadge}>
            <Image
              src={job.logo}
              alt={`${job.company} logo`}
              className={style.logoImg}
              width={84}
              height={34}
            />
          </div>
          <div>
            <h3 className={style.role}>{job.role}</h3>
            <span className={style.company}>@ {job.company}</span>
          </div>
        </div>
        <span className={style.dates}>{job.dates}</span>
      </div>

      <p className={style.context}>{job.context}</p>

      <ul className={style.bullets}>
        {job.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      <div className={style.tags}>
        {job.tags.map((tag) => (
          <span className={style.tag} key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section className={style.experience} id="experience">
      <p className={style.eyebrow}>Experience</p>
      <h2 className={style.title}>Where I&apos;ve worked</h2>

      <div className={style.timeline}>
        {jobs.map((job, index) => (
          <motion.div
            className={style.entry}
            key={job.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className={style.marker}>
              <span className={style.dot} />
              {index < jobs.length - 1 && <span className={style.line} />}
            </div>

            <div className={style.content}>
              <ExperienceCard job={job} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
