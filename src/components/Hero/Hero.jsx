import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import style from "./style.module.scss";

const OrbitScene = dynamic(() => import("./OrbitScene"), { ssr: false });

const stats = [
  { number: "5+", label: "Years of Experience" },
  { number: "4", label: "Companies" },
  { number: "3", label: "Industries" },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={style.hero} id="home">
      <motion.div
        className={style.heroWrapper}
        variants={shouldReduceMotion ? undefined : container}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate={shouldReduceMotion ? undefined : "show"}
      >
        <motion.div className={style.stats} variants={item}>
          {stats.map(({ number, label }) => (
            <div className={style.stat} key={label}>
              <span className={style.statNumber}>{number}</span>
              <span className={style.statLabel}>{label}</span>
            </div>
          ))}
        </motion.div>

        <div className={style.content}>
          <motion.p className={style.greeting} variants={item}>
            Hi, I&apos;m
          </motion.p>
          <motion.h1 className={style.name} variants={item}>
            Adrian Kaminskyi
          </motion.h1>
          <motion.h2 className={style.role} variants={item}>
            Frontend Developer <span className={style.accent}>|</span> React
            &amp; TypeScript
          </motion.h2>
          <motion.p className={style.description} variants={item}>
            I build production-grade React and TypeScript applications
            across fintech/iGaming, live sports streaming, and industrial
            IoT/SaaS platforms &mdash; from architecting scalable UI systems
            to shipping high-performance interfaces for high-traffic,
            latency-sensitive products.
          </motion.p>

          <motion.div className={style.actions} variants={item}>
            <motion.a
              className={style.primaryButton}
              href="#experience"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              View my work
            </motion.a>
            <motion.a
              className={style.secondaryButton}
              href="mailto:adrian.kaminskyi@gmail.com"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              Contact me
            </motion.a>
          </motion.div>

          <motion.div className={style.socials} variants={item}>
            <a
              className={style.socialLink}
              href="mailto:adrian.kaminskyi@gmail.com"
            >
              Email
            </a>
            <a
              className={style.socialLink}
              href="https://linkedin.com/in/adrian-kaminskyi"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className={style.socialLink}
              href="https://github.com/HomelessAdrian"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </motion.div>
        </div>

        <motion.div className={style.photoWrap} variants={item}>
          <div className={style.orbit}>
            <Image
              className={style.photo}
              src="/photo.png"
              alt="Adrian Kaminskyi"
              width={240}
              height={240}
              preload
            />
            <OrbitScene className={style.orbitScene} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
