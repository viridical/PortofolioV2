
import { useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { VscVscode } from "react-icons/vsc";

import {
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaGlobe,
  FaPaperPlane,
  FaChevronLeft,
  FaExternalLinkAlt,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiPrisma,
  SiSupabase,
  SiExpress,
} from "react-icons/si";

type Skill = {
  name: string;
  icon: IconType;
  description: string;
  usage: string;
};

type SkillCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: IconType;
  skills: Skill[];
};

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    number: "01",
    title: "FRONTEND",
    description: "Building responsive and interactive user interfaces.",
    icon: FaCode,
    skills: [
      {
        name: "HTML",
        icon: FaHtml5,
        description: "The foundation for structuring web content.",
        usage: "I use HTML to build semantic and accessible page structures.",
      },
      {
        name: "CSS",
        icon: FaCss3Alt,
        description: "Styling and layout for modern web interfaces.",
        usage:
          "I use CSS to create responsive layouts, animations, and consistent visual designs.",
      },
      {
        name: "JavaScript",
        icon: FaJs,
        description: "Programming language for interactive web applications.",
        usage:
          "I use JavaScript to handle application logic, events, and dynamic user interactions.",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        description: "JavaScript with static type checking.",
        usage:
          "I use TypeScript to make code more predictable, readable, and easier to maintain.",
      },
      {
        name: "React",
        icon: FaReact,
        description: "A library for building component-based interfaces.",
        usage:
          "I use React to build reusable components and manage interactive application interfaces.",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        description: "Utility-first CSS framework.",
        usage:
          "I use Tailwind CSS to develop responsive interfaces efficiently and consistently.",
      },
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "BACKEND",
    description: "Developing application logic and server-side functionality.",
    icon: FaServer,
    skills: [
      {
        name: "Node.js",
        icon: FaNodeJs,
        description: "JavaScript runtime for server-side development.",
        usage:
          "I use Node.js to build server-side applications and handle backend processes.",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        description: "Minimal framework for building web servers and APIs.",
        usage:
          "I use Express.js to create REST APIs, routing, middleware, and request handling.",
      },
      {
        name: "REST API",
        icon: FaGlobe,
        description:
          "An architectural style for communication between applications.",
        usage:
          "I use REST APIs to connect frontend interfaces with backend services through HTTP requests.",
      },
    ],
  },
  {
    id: "database",
    number: "03",
    title: "DATABASE",
    description: "Managing, organizing, and accessing application data.",
    icon: FaDatabase,
    skills: [
      {
        name: "PostgreSQL",
        icon: FaDatabase,
        description: "Relational database management system.",
        usage:
          "I use PostgreSQL to store structured application data and manage relational databases.",
      },
      {
        name: "Prisma ORM",
        icon: SiPrisma,
        description: "Type-safe database toolkit and ORM.",
        usage:
          "I use Prisma to define data models, manage database queries, and handle relationships.",
      },
      {
        name: "Supabase",
        icon: SiSupabase,
        description: "Backend platform built around PostgreSQL.",
        usage:
          "I use Supabase for database services and backend infrastructure.",
      },
    ],
  },
  {
    id: "tools",
    number: "04",
    title: "TOOLS",
    description: "Tools that support development and collaboration.",
    icon: FaTools,
    skills: [
      {
        name: "Git",
        icon: FaGitAlt,
        description: "Version control system for tracking code changes.",
        usage:
          "I use Git to track changes, manage branches, and maintain project history.",
      },
      {
        name: "GitHub",
        icon: FaGithub,
        description: "Platform for hosting and collaborating on code.",
        usage:
          "I use GitHub to store repositories, manage project versions, and collaborate.",
      },
      {
        name: "VS Code",
        icon: VscVscode,
        description: "Code editor for software development.",
        usage:
          "I use VS Code as my primary editor for writing, debugging, and organizing code.",
      },
      {
        name: "Postman",
        icon: FaPaperPlane,
        description: "Platform for testing and documenting APIs.",
        usage:
          "I use Postman to test API endpoints, inspect responses, and debug backend services.",
      },
    ],
  },
];

const springTransition = {
  type: "spring" as const,
  stiffness: 260,
  damping: 30,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleCategories = activeCategory
    ? skillCategories.filter((category) => category.id === activeCategory)
    : skillCategories;

  const handleCategoryClick = (id: string) => {
    setSelectedSkill(null);
    setActiveCategory((current) => (current === id ? null : id));
  };

  const handleBack = () => {
    setActiveCategory(null);
    setSelectedSkill(null);
  };

  return (
    <section className="skills section" id="skills">
      <LayoutGroup>
        <motion.div
          layout
          className={`skills-grid ${activeCategory ? "is-expanded" : ""}`}
          transition={shouldReduceMotion ? { duration: 0 } : springTransition}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCategories.map((category) => {
              const CategoryIcon = category.icon;
              const isActive = activeCategory === category.id;

              return (
                <motion.article
                  key={category.id}
                  layout
                  layoutId={`skill-card-${category.id}`}
                  className={`skill-card ${isActive ? "is-active" : ""}`}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, scale: 0.94 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.94 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : springTransition
                  }
                >
                  <motion.button
                    layout="position"
                    type="button"
                    className="skill-card-header"
                    onClick={() => handleCategoryClick(category.id)}
                    aria-expanded={isActive}
                    aria-controls={`skill-content-${category.id}`}
                  >
                    <div className="skill-card-top">
                      <span>{category.number}</span>
                      <CategoryIcon className="skill-category-icon" />
                    </div>

                    <div className="skill-card-title">
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </div>

                    <motion.span
                      className="skill-card-action"
                      animate={{
                        rotate: isActive ? 180 : 0,
                      }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.3 }
                      }
                    >
                      {isActive ? <FaChevronLeft /> : <FaExternalLinkAlt />}
                    </motion.span>
                  </motion.button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`skill-content-${category.id}`}
                        key="skill-content"
                        className="skill-content"
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, height: 0, y: 12 }
                        }
                        animate={{
                          opacity: 1,
                          height: "auto",
                          y: 0,
                        }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0, y: 8 }
                        }
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : {
                                height: {
                                  type: "spring",
                                  stiffness: 240,
                                  damping: 28,
                                },
                                opacity: { duration: 0.2 },
                                y: { duration: 0.25 },
                              }
                        }
                      >
                        <div className="skill-content-heading">
                          <div>
                            <span className="section-label">
                              TECHNOLOGY STACK
                            </span>
                            <h4>What I use.</h4>
                          </div>

                          <button
                            type="button"
                            className="skill-back-button"
                            onClick={handleBack}
                          >
                            <FaChevronLeft />
                            <span>All Skills</span>
                          </button>
                        </div>

                        <div className="skill-items">
                          {category.skills.map((skill, index) => {
                            const SkillIcon = skill.icon;
                            const isSelected = selectedSkill === skill.name;

                            return (
                              <motion.button
                                layout
                                type="button"
                                key={skill.name}
                                className={`skill-item ${
                                  isSelected ? "is-selected" : ""
                                }`}
                                style={
                                  {
                                    "--skill-index": index,
                                  } as CSSProperties
                                }
                                onClick={() =>
                                  setSelectedSkill((current) =>
                                    current === skill.name ? null : skill.name
                                  )
                                }
                                aria-pressed={isSelected}
                                initial={
                                  shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 12 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                transition={
                                  shouldReduceMotion
                                    ? { duration: 0 }
                                    : {
                                        delay: index * 0.045,
                                        duration: 0.3,
                                      }
                                }
                              >
                                <SkillIcon className="skill-logo" />
                                <span className="skill-name">
                                  {skill.name}
                                </span>
                              </motion.button>
                            );
                          })}
                        </div>

                        <AnimatePresence mode="wait" initial={false}>
                          {selectedSkill &&
                            (() => {
                              const skill = category.skills.find(
                                (item) => item.name === selectedSkill
                              );

                              if (!skill) return null;

                              const DetailIcon = skill.icon;

                              return (
                                <motion.div
                                  key={skill.name}
                                  className="skill-detail"
                                  initial={
                                    shouldReduceMotion
                                      ? { opacity: 0 }
                                      : { opacity: 0, y: 12, scale: 0.98 }
                                  }
                                  animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                  }}
                                  exit={
                                    shouldReduceMotion
                                      ? { opacity: 0 }
                                      : { opacity: 0, y: -8, scale: 0.98 }
                                  }
                                  transition={
                                    shouldReduceMotion
                                      ? { duration: 0 }
                                      : { duration: 0.25 }
                                  }
                                >
                                  <div className="skill-detail-content">
                                    <div className="skill-detail-heading">
                                      <DetailIcon className="skill-detail-icon" />

                                      <div>
                                        <span className="section-label">
                                          SELECTED TECHNOLOGY
                                        </span>
                                        <h4>{skill.name}</h4>
                                      </div>
                                    </div>

                                    <p>{skill.description}</p>

                                    <div className="skill-detail-usage">
                                      <span>HOW I USE IT</span>
                                      <p>{skill.usage}</p>
                                    </div>
                                  </div>
                                </motion.div>
                              );
                            })()}
                        </AnimatePresence>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  );
}
