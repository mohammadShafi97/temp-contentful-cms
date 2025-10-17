import React from "react";
import useGetProjects from "./FetchProject";

export default function Projects() {
  const { loading, projects } = useGetProjects();
  console.log(loading, projects);

  return (
    <section className="projects">
      <div className="title">
        <h2>Projects</h2>
        <div className="title-underline"></div>
      </div>
      <div className="projects-center">
        {projects.map((item) => {
          const { title, id, url, img } = item;
          return (
            <a
              className="project"
              key={id}
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              <img src={img} alt={title} className="img" />
              <h5>{title}</h5>
            </a>
          );
        })}
      </div>
    </section>
  );
}
