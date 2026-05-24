import React from "react";
import styles from "./Projects.module.css";
import { Link } from "react-router-dom";
import projects from "./data";
import BannerHead from "../../utility/bannerHead";

const ProjectListPage = () => {
  return (
    <div className={styles.container}>
      <BannerHead
        mainClass={styles.mainBanner}
        innerClass={styles.innerBanner}
        text="WE TAKE PRIDE IN OUR PROJECTS"
      />
      <div className={styles.title}>
        <h1>Projects</h1>
        <p>
          Delivering projects that fulfill and exceed the owners expectations is
          a process that starts during the conceptual stage with a collaborative
          team from design through construction. This integrated team approach
          puts the focus of all team members specifically towards the
          culmination of the completed project. Check out our projects by
          clicking on the categories below.
        </p>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <Link
            to={`/projects/${project.id}`}
            key={project.id}
            className={styles.card}
          >
            {/* <img
              src={project.coverImage}
              alt={project.title}
              className={styles.image}
            />

            <div className={styles.content}>
              <h2>{project.title}</h2>
              <p>{project.location}</p>
              <span className={styles.status}>{project.status}</span>
            </div> */}
            <BannerHead
              mainClass={styles.cardBanner}
              innerClass={styles.cardInnerBanner}
              text={project.title}
              backgroundImage={project.coverImage}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectListPage;
