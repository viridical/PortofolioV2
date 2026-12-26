
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

function ScrambleText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text);
  const [active, setActive] = useState(false);
  const elementRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setDisplayText(text);
      return;
    }

    let frame = 0;
    const totalFrames = 100;
    const duration = 1000;
    const interval = duration / totalFrames;

    const timer = window.setInterval(() => {
      frame++;

      const progress = frame / totalFrames;
      const revealed = Math.floor(progress * text.length);

      const scrambled = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < revealed) return char;

          return characters[
            Math.floor(Math.random() * characters.length)
          ];
        })
        .join("");

      setDisplayText(scrambled);

      if (frame >= totalFrames) {
        setDisplayText(text);
        window.clearInterval(timer);
      }
    }, interval);

    return () => window.clearInterval(timer);
  }, [active, text]);

  return (
    <span ref={elementRef} aria-label={text}>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="about-content">
        <div className="about-photo profile-card">
          <img src="/Viridical.jpeg" alt="Viridical" />
          <div className="profile-card-caption">
            <span className="profile-card-kicker">LLUXIESC</span>
          </div>
        </div>

        <div className="about-details">
          <div className="about-introduction">
            <div className="about-block">
              <h3>
                <ScrambleText text="Who am I?" />
              </h3>

              <p>
                I'm Viridical, a Fullstack Developer who enjoys turning ideas into functional digital products that solve real-world problems.
              </p>

              <p>
                I combine technology, creativity, and problem-solving to build applications that are practical and easy to use.
              </p>

              <p>
                I'm always looking to learn, improve my skills, and create better digital experiences through every project.
              </p>
            </div>

            <div className="about-block">
              <h3>
                <ScrambleText text="My Approach" />
              </h3>

              <p>
                I'm detail-oriented, especially when it comes to visual design. I pay attention to every element, from spacing and alignment to colors and consistency.
              </p>

              <p>
                I believe a good interface should look polished while remaining functional, intuitive, and responsive.
              </p>

              <p>
                I continuously review and refine my work to ensure every detail contributes to a better user experience
              </p>
            </div>
          </div>

          <div className="personal-details">
            <div className="personal-heading">
              <h3>
                <ScrambleText text="Personal Details" />
              </h3>
            </div>

            <div className="personal-grid">
              <div className="personal-column">
                <div className="personal-item">
                  <span>FULL NAME</span>
                  <p>Viridical Iveniar Savantrich Darwanto</p>
                </div>

                <div className="personal-item">
                  <span>PHONE</span>
                  <p>+62 851-7120-1182</p>
                </div>
              </div>

              <div className="personal-column">
                <div className="personal-item">
                  <span>EMAIL</span>
                  <p>viridicald@gmail.com / me@viridical.my.id</p>
                </div>

                <div className="personal-item">
                  <span>LOCATION</span>
                  <p>Kota Depok, Jawa Barat</p>
                </div>
              </div>
            </div>

            <a href="#projects" className="about-link">
              EXPLORE MY WORK
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
