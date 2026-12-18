import React from "react";
import { useParams } from "react-router-dom";
import styles from "./Projects.module.css";
import projects from "./data";
import BannerHead from "../../utility/bannerHead";

const ProjectDetailsPage = () => {
  const { id } = useParams();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <h2>Project not found</h2>;
  }

  return (
    <div className={styles.detailsContainer}>
      <BannerHead
        mainClass={styles.cardBanner}
        innerClass={styles.innerBanner}
        text={project.title}
        backgroundImage={project.coverImage}
      />

      <div className={styles.imageGrid}>
        {project.images.map((img, index) => (
          <div><img key={index} src={img.img} alt="" /> <p className={styles.desP}>{img.des}</p></div>
        ))} 
      </div>
    </div>
  );
};
export default ProjectDetailsPage;
