import Head from "next/head";
import styles from "../styles/About.module.css";

// getServerSideProps runs on the server on every request (Server-Side Rendering)
export async function getServerSideProps() {
  const skills = [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    { category: "State Management", items: ["Redux Toolkit", "Context API"] },
    { category: "Tools", items: ["Git", "Vite", "VS Code", "Figma"] },
    { category: "APIs", items: ["REST APIs", "Axios", "React Router"] },
  ];

  return {
    props: { skills },
  };
}

export default function About({ skills }) {
  return (
    <>
      <Head>
        <title>About — Charles</title>
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <p className={styles.tag}>About Me</p>
          <h1 className={styles.title}>
            The person
            <br />
            behind the code.
          </h1>
        </div>

        <div className={styles.grid}>
          <div className={styles.bio}>
            <p>
              I'm Charles, a frontend developer based in Nairobi, Kenya. I'm
              passionate about building clean, fast web interfaces and learning
              new technologies.
            </p>
            <p>
              I started my journey learning React and have since worked with
              Redux, Next.js, TypeScript, and various REST APIs. I enjoy turning
              ideas into real, working products.
            </p>
            <p>
              When I'm not coding, I'm exploring new frameworks, working on
              personal projects, or sharpening my skills through checkpoints
              like this one.
            </p>
          </div>

          <div className={styles.skills}>
            <h2 className={styles.skillsTitle}>Skills</h2>
            {skills.map((group) => (
              <div key={group.category} className={styles.skillGroup}>
                <span className={styles.skillCategory}>{group.category}</span>
                <div className={styles.skillItems}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.skillBadge}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
