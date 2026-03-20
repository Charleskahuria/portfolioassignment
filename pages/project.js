import Head from "next/head";
import styles from "../styles/Projects.module.css";

// Project data — in a real app this could come from a CMS or API
const projects = [
  {
    id: 1,
    title: "Redux Todo App",
    description:
      "A todo application built with React and Redux Toolkit for global state management. Supports adding, editing, deleting, and filtering tasks.",
    tech: ["React", "Redux Toolkit", "Vite", "CSS"],
    category: "State Management",
  },
  {
    id: 2,
    title: "Weather Dashboard",
    description:
      "A weather app that fetches live data from the OpenWeather API using React Router v7 loaders. Displays temperature, wind speed, and conditions.",
    tech: ["React", "React Router v7", "OpenWeather API", "Tailwind"],
    category: "API Integration",
  },
  {
    id: 3,
    title: "Movie Web App",
    description:
      "Browse movies and TV series using the TMDB API. Built with React Router for page-based navigation between lists and detail views.",
    tech: ["React", "React Router", "TMDB API", "Tailwind"],
    category: "API Integration",
  },
  {
    id: 4,
    title: "User List App",
    description:
      "Consumes the JSONPlaceholder API using Axios inside a useEffect hook to fetch and display a list of users with clean card UI.",
    tech: ["React", "Axios", "CSS Modules", "create-react-app"],
    category: "API Integration",
  },
  {
    id: 5,
    title: "TypeScript Components",
    description:
      "Converted JavaScript React components to TypeScript — typed props with interfaces, typed state in class components, and annotated methods.",
    tech: ["React", "TypeScript", "TSX"],
    category: "TypeScript",
  },
  {
    id: 6,
    title: "Portfolio Website",
    description:
      "This portfolio — built with Next.js using file-based routing, CSS modules, server-side rendering, and the Next.js Image component.",
    tech: ["Next.js", "CSS Modules", "SSR"],
    category: "Next.js",
  },
];

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects — Charles</title>
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <p className={styles.tag}>My Work</p>
          <h1 className={styles.title}>Things I've built.</h1>
        </div>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={styles.card}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <span className={styles.category}>{project.category}</span>
              <h2 className={styles.projectTitle}>{project.title}</h2>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.tech}>
                {project.tech.map((t) => (
                  <span key={t} className={styles.techBadge}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
