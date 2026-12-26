import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { FocusEvent, ReactNode } from "react";
import { flushSync } from "react-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";
import ProjectDetail from "../pages/ProjectsDetail";

type Project = (typeof projects)[number];

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    finished: Promise<void>;
  };
};

// Membungkus kartu: scroll ke bawah menggerakkan kartu ke samping
function HorizontalScroll({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  const reduceMotion = useReducedMotion();
  const [isTall, setIsTall] = useState(
    () => window.matchMedia("(min-height: 600px)").matches
  );
  const pinned = isTall && !reduceMotion;

  useEffect(() => {
    const query = window.matchMedia("(min-height: 600px)");
    const update = () => setIsTall(query.matches);

    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () =>
      setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, (value) => -value * distance);

  // Pengguna keyboard: geser halaman sampai kartu yang difokus terlihat
  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    const wrapper = wrapperRef.current;
    const card = (event.target as HTMLElement).closest<HTMLElement>(
      ".project-card"
    );
    if (!pinned || !wrapper || !card) return;
    if (!(event.target as HTMLElement).matches(":focus-visible")) return;

    const start = wrapper.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: start + Math.min(card.offsetLeft, distance),
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={wrapperRef}
      className={pinned ? "projects-scroll" : "projects-scroll is-swipe"}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div ref={viewportRef} className="projects-viewport">
        <motion.div
          ref={trackRef}
          className="projects-track"
          style={{ x: pinned ? x : 0 }}
          onFocus={handleFocus}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const imageRefs = useRef<Map<string, HTMLImageElement>>(new Map());
  const savedScroll = useRef(0);

  const transitionTo = (callback: () => void, project: Project) => {
    const transitionDocument = document as ViewTransitionDocument;
    const image = imageRefs.current.get(project.slug);

    if (!transitionDocument.startViewTransition) {
      flushSync(callback);
      return;
    }

    if (image) image.style.viewTransitionName = "project-cover";

    const transition = transitionDocument.startViewTransition(() => {
      flushSync(callback);
    });

    transition.finished
      .catch(() => {})
      .finally(() => {
        const current = imageRefs.current.get(project.slug);
        if (image) image.style.viewTransitionName = "";
        if (current) current.style.viewTransitionName = "";
      });
  };

  const openProject = (project: Project) => {
    savedScroll.current = window.scrollY;
    transitionTo(() => setSelectedProject(project), project);
  };

  const closeProject = () => {
    if (!selectedProject) return;

    const project = selectedProject;

    transitionTo(() => {
      flushSync(() => setSelectedProject(null));
      // Kembali ke posisi scroll sebelum detail dibuka
      window.scrollTo({ top: savedScroll.current, behavior: "instant" });

      const image = imageRefs.current.get(project.slug);
      if (image) image.style.viewTransitionName = "project-cover";
    }, project);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const frame = requestAnimationFrame(() => {
      document
        .getElementById("project-detail-view")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    });

    return () => cancelAnimationFrame(frame);
  }, [selectedProject]);

  return (
    <section id="projects" className="projects section">
      {!selectedProject ? (
        <HorizontalScroll>
          {projects.map((project) => (
            <article className="project-card" key={project.slug}>
              <div
                className="project-preview"
                onClick={() => openProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openProject(project);
                  }
                }}
              >
                <div className="project-preview-label">
                  <span>PROJECT / {project.number}</span>
                  <ArrowUpRight size={18} />
                </div>

                <img
                  ref={(element) => {
                    if (element) {
                      imageRefs.current.set(project.slug, element);
                    } else {
                      imageRefs.current.delete(project.slug);
                    }
                  }}
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="project-image"
                />

                <div className="project-preview-overlay">
                  <span>EXPLORE PROJECT</span>
                  <ArrowUpRight size={20} />
                </div>
              </div>

              <div className="project-details">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>{project.number}</span>
                </div>

                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <ArrowUpRight size={22} />
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-card-footer">
                  <div className="project-stack">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <button
                      type="button"
                      className="case-study"
                      onClick={() => openProject(project)}
                    >
                      VIEW CASE STUDY
                      <ArrowUpRight size={16} />
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-github"
                      aria-label={`View ${project.name} source code`}
                    >
                      <FaGithub />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </HorizontalScroll>
      ) : (
        <div className="project-expanded" key={selectedProject.slug}>
          <ProjectDetail
            project={selectedProject}
            onBack={closeProject}
          />
        </div>
      )}
    </section>
  );
}