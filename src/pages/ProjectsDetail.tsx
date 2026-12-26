import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  X,
} from "lucide-react";
import { projects } from "../data/projects";

type Project = (typeof projects)[number];

type ProjectDetailProps = {
  project: Project;
  onBack: () => void;
};

function ScreenshotGallery({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (image: string) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const reduceMotion = useReducedMotion();
  const isStatic = reduceMotion === true;

  useLayoutEffect(() => {
    if (isStatic) return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [isStatic, project.gallery.length]);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, (progress) => -progress * distance);

  return (
    <div
      ref={wrapperRef}
      className={`gallery-scroll${isStatic ? " is-static" : ""}`}
      style={!isStatic ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div ref={viewportRef} className="gallery-scroll-viewport">
        <motion.div
          ref={trackRef}
          className="gallery-scroll-track"
          style={!isStatic ? { x } : undefined}
        >
          {project.gallery.map((image, index) => (
            <article className="gallery-scroll-slide" key={`${project.slug}-${index}`}>
              <button
                type="button"
                className="gallery-card"
                onClick={() => onSelect(image)}
                onFocus={() => {
                  const wrapper = wrapperRef.current;
                  if (isStatic || !wrapper || project.gallery.length < 2) return;
                  const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
                  const progress = index / (project.gallery.length - 1);
                  window.scrollTo({
                    top: wrapperTop + progress * distance,
                    behavior: reduceMotion ? "instant" : "smooth",
                  });
                }}
                aria-label={`Enlarge ${project.name} screenshot ${index + 1}`}
              >
                <div className="gallery-card-top">
                  <span>{project.name.toUpperCase()}</span>
                  <span>
                    SCREEN {String(index + 1).padStart(2, "0")} /{" "}
                    {String(project.gallery.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="gallery-card-image">
                  <img
                    src={image}
                    alt={`${project.name} screenshot ${index + 1}`}
                    loading={index > 1 ? "lazy" : "eager"}
                  />
                </div>
                <div className="gallery-card-bottom">
                  <span>APPLICATION INTERFACE</span>
                  <span>CLICK TO EXPAND ↗</span>
                </div>
              </button>
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function ProjectDetail({
  project,
  onBack,
}: ProjectDetailProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <div className="project-detail" id="project-detail-view">
      <div className="detail-top">
        <button
          type="button"
          className="back-link"
          onClick={onBack}
        >
          <ArrowLeft size={17} />
          BACK TO PROJECTS
        </button>

        <span>
          {project.number} / {project.category}
        </span>
      </div>

      <header className="detail-header">
        <p className="eyebrow">PROJECT CASE STUDY</p>

        <h1>
          {project.name}
          <span>.</span>
        </h1>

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
        <img
          src={project.image}
          alt={`${project.name} preview`}
          style={{ viewTransitionName: "project-cover" }}
        />
      </div>

      {/* APPLICATION GALLERY */}

      <section className="detail-gallery">
        <div className="gallery-heading">
          <p className="eyebrow">05 / APPLICATION PREVIEW</p>

          <h2>
            INTERFACE <span>GALLERY.</span>
          </h2>

          <p className="gallery-description">
            Explore the application interface by scrolling through each screen.
          </p>

          <div className="gallery-count">
            <span>
              {String(project.gallery.length).padStart(2, "0")}
            </span>
            <span>SCREENS AVAILABLE</span>
          </div>
        </div>

        <ScreenshotGallery project={project} onSelect={setSelectedImage} />
      </section>

      {/* IMAGE LIGHTBOX */}

      {selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot preview"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            <X size={24} />
          </button>

          <img
            src={selectedImage}
            alt={`${project.name} enlarged screenshot`}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      {/* OVERVIEW */}

      <section className="detail-section">
        <div>
          <p className="eyebrow">01 / OVERVIEW</p>
          <h2>ABOUT THE PROJECT.</h2>
        </div>

        <p className="detail-overview">
          {project.overview}
        </p>
      </section>

      {/* ROLE */}

      <section className="detail-section">
        <div>
          <p className="eyebrow">02 / CONTRIBUTION</p>
          <h2>MY ROLE.</h2>
        </div>

        <div className="detail-content">
          <h3>{project.role}</h3>

          <p>
            Responsible for developing the application across frontend and
            backend, implementing its core features and integrating the
            database.
          </p>
        </div>
      </section>

      {/* FEATURES */}

      <section className="detail-section">
        <div>
          <p className="eyebrow">03 / FEATURES</p>
          <h2>KEY FEATURES.</h2>
        </div>

        <div className="detail-content">
          {project.features.map((feature, index) => (
            <div className="feature-item" key={feature}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK */}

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
        <button type="button" onClick={onBack}>
          <ArrowLeft size={17} />
          BACK TO ALL PROJECTS
        </button>
      </div>
    </div>
  );
}
