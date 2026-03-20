import Head from "next/head";
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Charles — Portfolio</title>
        <meta name="description" content="Frontend Developer Portfolio" />
      </Head>

      <main className={styles.main}>
        <div className={styles.hero}>
          <p className={styles.tag}>Frontend Developer</p>
          <h1 className={styles.title}>
            Hi, I'm <span>Charles</span>.<br />
            I build things
            <br />
            for the web.
          </h1>
          <p className={styles.subtitle}>
            I craft clean, fast, and user-friendly web experiences using React,
            Next.js, and modern tooling.
          </p>
          <div className={styles.cta}>
            <Link href="/projects" className={styles.btnPrimary}>
              View Projects
            </Link>
            <Link href="/contact" className={styles.btnSecondary}>
              Get in Touch
            </Link>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>10+</span>
            <span className={styles.statLabel}>Projects Built</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>3+</span>
            <span className={styles.statLabel}>Years Learning</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>5+</span>
            <span className={styles.statLabel}>Technologies</span>
          </div>
        </div>
      </main>
    </>
  );
}
