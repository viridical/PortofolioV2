import { GraduationCap, BriefcaseBusiness } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    number: "01",
    type: "EDUCATION",
    title: "Creative Advertising",
    organization: "Universitas Indonesia",
    period: "2025 — 2026",
    description:
      "Studying creative communication, advertising concepts, and visual communication.",
    icon: GraduationCap,
  },
  {
    number: "02",
    type: "TRAINING",
    title: "Fullstack Web Development",
    organization: "DumbWays Bootcamp",
    period: "BOOTCAMP EXPERIENCE",
    description:
      "Learning fullstack development through practical projects involving frontend, backend, databases, and API integration.",
    icon: GraduationCap,
  },
  {
    number: "03",
    type: "ORGANIZATION",
    title: "OSIS Sport & Art Events",
    organization: "High School",
    period: "SCHOOL EXPERIENCE",
    description:
      "Participated in school event activities, supporting event organization and documentation.",
    icon: BriefcaseBusiness,
  },
  {
    number: "04",
    type: "CREATIVE EXPERIENCE",
    title: "Event Photographer & Video Editor",
    organization: "Independent Projects",
    period: "PROJECT EXPERIENCE",
    description:
      "Worked on event photography and cinematic video editing using creative editing tools.",
    icon: BriefcaseBusiness,
  },
  {
    number: "05",
    type: "EDUCATION",
    title: "English Course - Pre-Intermediate",
    organization: "LIA (Lembaga Bahasa LIA)",
    period: "2024",
    description:
      "Completed the Pre-Intermediate English course to develop foundational English communication skills.",
    icon: GraduationCap,
  },
  {
    number: "06",
    type: "EDUCATION",
    title: "English Course - Intermediate",
    organization: "LIA (Lembaga Bahasa LIA)",
    period: "2025",
    description:
      "Completed English language learning at the Intermediate level to improve communication and language proficiency.",
    icon: GraduationCap,
  },
];

export default function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 72%", "end 70%"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.8,
  });

  return (
    <section id="experience" className="experience section">
      <div className="experience-list" ref={listRef}>
        <motion.div
          className="experience-timeline-line"
          aria-hidden="true"
          style={{ scaleY: shouldReduceMotion ? 1 : lineProgress }}
        />
        {experiences.map((item, index) => {
          const Icon = item.icon;
          const side = index % 2 === 0 ? "is-left" : "is-right";

          return (
            <article className={`experience-item ${side}`} key={item.number}>
              <div className="experience-number">
                {item.number}
              </div>

              <div className="experience-main">
                <div className="experience-meta">
                  <span className="experience-type">
                    <Icon className="experience-icon" size={15} strokeWidth={1.5} />
                    {item.type}
                  </span>
                  <span>{item.period}</span>
                </div>

                <h3>{item.title}</h3>
                <h4>{item.organization}</h4>
                <p>{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
