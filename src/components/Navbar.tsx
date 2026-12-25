import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  Download,
  Star,
  Sun,
  Moon,
} from "lucide-react";

const links = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

type Theme = "dark" | "light";

type ViewTransitionDocument = Document & {
  startViewTransition?: (
    callback: () => void
  ) => {
    finished: Promise<void>;
  };
};

type IndicatorPosition = {
  left: number;
  width: number;
  top: number;
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinksRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const previousPosition = useRef<IndicatorPosition | null>(null);
  const animationRef = useRef<Animation | null>(null);
  const activeRef = useRef(active);

  activeRef.current = active;

  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  // THEME
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // THEME TRANSITION
  const toggleTheme = () => {
    const nextTheme: Theme =
      theme === "dark" ? "light" : "dark";

    const button = document.querySelector(".theme-toggle");
    const rect = button?.getBoundingClientRect();

    const x = rect
      ? rect.left + rect.width / 2
      : window.innerWidth / 2;

    const y = rect
      ? rect.top + rect.height / 2
      : window.innerHeight / 2;

    document.documentElement.style.setProperty(
      "--theme-x",
      `${x}px`
    );

    document.documentElement.style.setProperty(
      "--theme-y",
      `${y}px`
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const doc = document as ViewTransitionDocument;

    if (reducedMotion || !doc.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    doc.startViewTransition(() => {
      setTheme(nextTheme);
    });
  };

  // SCROLL PROGRESS
  useEffect(() => {
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        scrollable > 0
          ? (window.scrollY / scrollable) * 100
          : 0;

      setScrollProgress(progress);
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ACTIVE SECTION OBSERVER
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(
        (section): section is HTMLElement => section !== null
      );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // STRETCHY SLIDING UNDERLINE
  useEffect(() => {
    const container = navLinksRef.current;
    const indicator = indicatorRef.current;

    if (!container || !indicator || !active) return;

    const activeLink = container.querySelector(
      `[data-id="${active}"]`
    ) as HTMLElement | null;

    if (!activeLink) return;

    const containerRect = container.getBoundingClientRect();
    const targetRect = activeLink.getBoundingClientRect();

    const target: IndicatorPosition = {
      left: targetRect.left - containerRect.left,
      width: targetRect.width,
      top: targetRect.bottom - containerRect.top + 5,
    };

    // Ambil posisi visual underline sebelum animasi lama dibatalkan
    const currentRect = indicator.getBoundingClientRect();

    const hasPreviousPosition =
      previousPosition.current !== null &&
      currentRect.width > 0;

    const start: IndicatorPosition = hasPreviousPosition
      ? {
          left: currentRect.left - containerRect.left,
          width: currentRect.width,
          top: currentRect.top - containerRect.top,
        }
      : target;

    animationRef.current?.cancel();
    animationRef.current = null;

    indicator.style.opacity = "1";

    // Posisi awal
    indicator.style.left = `${start.left}px`;
    indicator.style.width = `${start.width}px`;
    indicator.style.top = `${start.top}px`;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const distance = target.left - start.left;

    // Posisi pertama atau reduced motion
    if (!hasPreviousPosition || reducedMotion) {
      indicator.style.left = `${target.left}px`;
      indicator.style.width = `${target.width}px`;
      indicator.style.top = `${target.top}px`;

      previousPosition.current = target;
      return;
    }

    // Tidak perlu animasi kalau posisinya sama
    if (
      Math.abs(distance) < 1 &&
      Math.abs(start.width - target.width) < 1
    ) {
      indicator.style.left = `${target.left}px`;
      indicator.style.width = `${target.width}px`;
      indicator.style.top = `${target.top}px`;

      previousPosition.current = target;
      return;
    }

    // Hitung area peregangan
    const movingRight = distance > 0;

    const stretchLeft = movingRight
      ? start.left
      : target.left;

    const stretchWidth = movingRight
      ? target.left + target.width - start.left
      : start.left + start.width - target.left;

    indicator.style.top = `${target.top}px`;

    const animation = indicator.animate(
      [
        {
          left: `${start.left}px`,
          width: `${start.width}px`,
          offset: 0,
        },
        {
          left: `${stretchLeft}px`,
          width: `${Math.max(stretchWidth, start.width, target.width)}px`,
          offset: 0.65,
        },
        {
          left: `${target.left}px`,
          width: `${target.width}px`,
          offset: 1,
        },
      ],
      {
        duration: 650,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );

    animationRef.current = animation;
    previousPosition.current = target;

    animation.onfinish = () => {
      // Simpan posisi akhir ke inline style
      indicator.style.left = `${target.left}px`;
      indicator.style.width = `${target.width}px`;
      indicator.style.top = `${target.top}px`;

      animation.cancel();

      if (animationRef.current === animation) {
        animationRef.current = null;
      }
    };
  }, [active]);

  // HANDLE RESIZE
  useEffect(() => {
    const handleResize = () => {
      const container = navLinksRef.current;
      const indicator = indicatorRef.current;
      const currentActive = activeRef.current;

      if (!container || !indicator || !currentActive) return;

      const activeLink = container.querySelector(
        `[data-id="${currentActive}"]`
      ) as HTMLElement | null;

      if (!activeLink) return;

      animationRef.current?.cancel();
      animationRef.current = null;

      const containerRect = container.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();

      const position: IndicatorPosition = {
        left: linkRect.left - containerRect.left,
        width: linkRect.width,
        top: linkRect.bottom - containerRect.top + 5,
      };

      indicator.style.left = `${position.left}px`;
      indicator.style.width = `${position.width}px`;
      indicator.style.top = `${position.top}px`;
      indicator.style.opacity = "1";

      previousPosition.current = position;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      animationRef.current?.cancel();
    };
  }, []);

  // CLOSE MOBILE MENU
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // SECTION NAVIGATION
  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();

    setActive(id);
    closeMenu();

    const target = document.getElementById(id);
    if (!target) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion) {
      target.classList.remove("section-reveal");

      void target.offsetWidth;

      target.classList.add("section-reveal");

      target.addEventListener(
        "animationend",
        () => {
          target.classList.remove("section-reveal");
        },
        { once: true }
      );
    }

    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      className={`navbar galaxy-navbar ${
        scrolled ? "navbar-scrolled" : ""
      } ${menuOpen ? "navbar-menu-open" : ""}`}
    >
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <a href="/" className="navbar-brand" aria-label="Home">
        <Star
          className="navbar-star"
          size={25}
          fill="currentColor"
        />
      </a>

      <div
        ref={navLinksRef}
        className={`nav-links ${menuOpen ? "open" : ""}`}
      >
        <span
          ref={indicatorRef}
          className="nav-active-indicator"
        />

        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            data-id={link.id}
            className={active === link.id ? "active" : ""}
            onClick={(e) => handleNavigation(e, link.id)}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="navbar-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={
            theme === "dark"
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
          title={theme === "dark" ? "Light Mode" : "Dark Mode"}
        >
          {theme === "dark" ? (
            <Sun size={17} />
          ) : (
            <Moon size={17} />
          )}
        </button>

        <a
          href="/CV-Viridical.pdf"
          download="CV-Viridical.pdf"
          className="navbar-download"
        >
          <Download size={14} />
          <span>CV</span>
        </a>

        <a
          href="#contact"
          className={`contact-link ${
            active === "contact" ? "active" : ""
          }`}
          onClick={(e) => handleNavigation(e, "contact")}
        >
          Let's Talk <ArrowUpRight size={15} />
        </a>
      </div>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </nav>
  );
}