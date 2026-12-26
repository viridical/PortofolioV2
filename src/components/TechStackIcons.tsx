import type { IconType } from "react-icons";
import {
  SiExpress,
  SiGooglegemini,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { Code2 } from "lucide-react";

const icons: Record<string, IconType> = {
  "next.js": SiNextdotjs,
  typescript: SiTypescript,
  prisma: SiPrisma,
  postgresql: SiPostgresql,
  react: SiReact,
  "express.js": SiExpress,
  "gemini ai": SiGooglegemini,
};

const colors: Record<string, string> = {
  "next.js": "#ffffff",
  typescript: "#3178c6",
  prisma: "#5a67d8",
  postgresql: "#4169e1",
  react: "#61dafb",
  "express.js": "#d1d5db",
  "gemini ai": "#8ab4f8",
};

type TechStackIconsProps = {
  stack: string[];
  className: string;
  iconSize?: number;
};

export default function TechStackIcons({
  stack,
  className,
  iconSize = 20,
}: TechStackIconsProps) {
  return (
    <div className={className}>
      {stack.map((tech) => {
        const key = tech.toLowerCase();
        const Icon = icons[key] ?? Code2;

        return (
          <span
            className="tech-icon"
            key={tech}
            role="img"
            aria-label={tech}
            title={tech}
            style={{ color: colors[key] ?? "currentColor" }}
          >
            <Icon size={iconSize} aria-hidden="true" />
          </span>
        );
      })}
    </div>
  );
}
