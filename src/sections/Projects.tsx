
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card reveal" key={project.number}>
            <div className={`project-preview ${project.slug}`}>
              <img
                src={project.image}
                alt={`${project.name} project preview`}
                className="project-image"
              />
            </div>

            <div className="project-details">
              <div className="project-meta">
                <span>{project.number} / {project.category}</span>
                <span>{project.role}</span>
              </div>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <Link
                  to={`/projects/${project.slug}`}
                  className="case-study"
                  onClick={() => {
                  window.scrollTo({
                  top: 0,
                  left: 0,
                  behavior: "instant",
                  });
                }}
                >
                  PROJECT CASE STUDY
                  <ArrowUpRight size={16} />
                </Link>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub ${project.name}`}
                >
                  <FaGithub size={19} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
