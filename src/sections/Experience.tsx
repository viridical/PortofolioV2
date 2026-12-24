import { GraduationCap, BriefcaseBusiness } from "lucide-react";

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
  return (
    <section id="experience" className="experience section">
      <div className="experience-list">
        {experiences.map((item) => {
          const Icon = item.icon;

          return (
            <article className="experience-item reveal" key={item.number}>
              <div className="experience-number">
                {item.number}
              </div>

              <div className="experience-main">
                <div className="experience-meta">
                  <span>{item.type}</span>
                  <span>{item.period}</span>
                </div>

                <h3>{item.title}</h3>
                <h4>{item.organization}</h4>
                <p>{item.description}</p>
              </div>

              <div className="experience-icon">
                <Icon size={22} strokeWidth={1.4} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
