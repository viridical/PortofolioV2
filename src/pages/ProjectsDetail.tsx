
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { useState } from "react";
import { X } from "lucide-react";

export default function ProjectDetail() {
  
  const { slug } = useParams();

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const project = projects.find((item) => item.slug === slug);

  const currentIndex = projects.findIndex(
  (item) => item.slug === slug
  );

  const previousProject = projects[currentIndex - 1];
  const nextProject = projects[currentIndex + 1];

  if (!project) {
    return (
      <main className="project-not-found">
        <h1>PROJECT NOT FOUND.</h1>
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  return (
    <main className="project-detail">
      <div className="detail-top">
        <Link to="/#projects" className="back-link">
          <ArrowLeft size={17} />
          BACK TO PROJECTS
        </Link>

        <span>{project.number} / {project.category}</span>
      </div>

      <header className="detail-header">
        <p className="eyebrow">PROJECT CASE STUDY</p>
        <h1>{project.name}<span>.</span></h1>
        <p>{project.description}</p>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="detail-github"
        >
          VIEW SOURCE CODE
          <ArrowUpRight size={17} />
        </a>
      </header>

      <div className="detail-image">
        <img src={project.image} alt={`${project.name} preview`} />
      </div>

      <section className="detail-gallery">
        <div className="gallery-heading">
          <p className="eyebrow">05 / APPLICATION PREVIEW</p>
          <h2>INTERFACE <span>GALLERY.</span></h2>
        </div>

        <div className="gallery-grid">
          {project.gallery.map((image, index) => (
            <button className="gallery-item" key={image} onClick={() => setSelectedImage(image)} >
              <img
                src={image}
                alt={`${project.name} screenshot ${index + 1}`}
              />
              <span>SCREEN 0{index + 1}</span>
            </button>
          ))}
        </div>
      </section>

      {selectedImage && (
      <div
          className="lightbox"
          onClick={() => setSelectedImage(null)} >
        <button
          className="lightbox-close"
          onClick={() => setSelectedImage(null)} >
          <X size={24} />
        </button>

        <img
          src={selectedImage}
          alt="Project screenshot preview"
          onClick={(event) => event.stopPropagation()}
        />
      </div>
      )}


      <section className="detail-section">
        <div>
          <p className="eyebrow">01 / OVERVIEW</p>
          <h2>ABOUT THE PROJECT.</h2>
        </div>

        <p className="detail-overview">{project.overview}</p>
      </section>

      <section className="detail-section">
        <div>
          <p className="eyebrow">02 / CONTRIBUTION</p>
          <h2>MY ROLE.</h2>
        </div>

        <div className="detail-content">
          <h3>{project.role}</h3>
          <p>
            Responsible for developing the application across
            frontend and backend, implementing its core features
            and integrating the database.
          </p>
        </div>
      </section>

      <section className="detail-section">
        <div>
          <p className="eyebrow">03 / FEATURES</p>
          <h2>KEY FEATURES.</h2>
        </div>

        <div className="detail-content">
          {project.features.map((feature, index) => (
            <div className="feature-item" key={feature}>
              <span>0{index + 1}</span>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <div>
          <p className="eyebrow">04 / TECHNOLOGY</p>
          <h2>TECH STACK.</h2>
        </div>

        <div className="detail-stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      
    <div className="detail-footer">
      <Link to="/#projects">
        <ArrowLeft size={17} />
        BACK TO ALL PROJECTS
      </Link>

      <div className="project-navigation">
        {previousProject ? (
          <Link to={`/projects/${previousProject.slug}`}>
            <ChevronLeft size={17} />
            PREVIOUS PROJECT
          </Link>
        ) : <span />}

        {nextProject && (
          <Link to={`/projects/${nextProject.slug}`}>
            NEXT PROJECT
            <ChevronRight size={17} />
          </Link>
        )}
      </div>
    </div>

    </main>
  );
}
