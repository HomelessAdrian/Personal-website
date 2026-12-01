import Head from "next/head";
import styles from "@/styles/Home.module.scss";

import Hero from "@/components/Hero/Hero";
import Navigation from "@/components/Navigation/Navigation";
import Experience from "@/components/Experience/Experience";
import Skills from "@/components/Skills/Skills";
import Projects from "@/components/Projects/Projects";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Head>
        <title>Adrian Kaminskyi Portfolio</title>
        <meta
          name="description"
          content="Adrian Kaminskyi, Frontend Developer: React and TypeScript applications for fintech/iGaming, live sports streaming and industrial IoT/SaaS platforms."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <main className={styles.main}>
        <div className={styles.mainWrapper}>
          <Navigation />
          <Hero />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
        </div>
      </main>
    </>
  );
}
