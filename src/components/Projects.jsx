import { Fragment } from "react";
import { moreProjects, projects, titles } from "../content";
import SectionTitle from "./SectionTitle";
import "./Projects.css";

const groups = [
  { title: titles.projects, items: projects },
  { title: titles.moreProjects, items: moreProjects },
];

function Projects() {
  const openGitHub = (project) => {
    window.open(project.github, "_blank", "noopener,noreferrer");
  };

  const handleCardKeyDown = (event, project) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openGitHub(project);
    }
  };

  return (
    <section className="projects" id="projects">
      <div className="projects-content">
        {groups.map((group) => (
          <Fragment key={group.title.text}>
            <SectionTitle title={group.title} />

            <div className="projects-grid">
              {group.items.map((project) => (
                <article
                  className="project-card"
                  key={project.id}
                  role="link"
                  tabIndex={0}
                  aria-label={`Open ${project.title} on GitHub`}
                  onClick={() => openGitHub(project)}
                  onKeyDown={(event) =>
                    handleCardKeyDown(event, project)
                  }
                >
                  <div className="project-card-top">
                    <h3>{project.title}</h3>

                    <div
                      className="project-links"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        GitHub
                      </a>

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          onClick={(event) => event.stopPropagation()}
                        >
                          Live
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="project-description">
                    {project.description}
                  </p>

                  {project.technologies && (
                    <div className="project-technologies">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export default Projects;
