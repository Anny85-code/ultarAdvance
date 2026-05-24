import React from "react";
import { useParams } from "react-router-dom";
import styles from "./Projects.module.css";
import projects from "./data";

const ProjectDetailsPage = () => {
  const { id } = useParams();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <h2>Project not found</h2>;
  }

  return (
    <div className={styles.detailsContainer}>
      <h1>{project.title}</h1>
      <p>{project.location}</p>
      <p>{project.description}</p>

      <div className={styles.imageGrid}>
        {project.images.map((img, index) => (
          <img key={index} src={img} alt="" />
        ))}
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
