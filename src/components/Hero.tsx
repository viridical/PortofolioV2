import { ArrowUpRight, X } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useEffect, useState } from "react";

const roles = ["Full-Stack", "Backend", "Frontend"];

export default function Hero() {
  const isOpenToWork = true;

  const [showNotice, setShowNotice] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let delay = isDeleting ? 65 : 110;

    if (!isDeleting && displayedText === currentRole) {
      delay = 1400;
    } else if (isDeleting && displayedText === "") {
      delay = 300;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(
            currentRole.slice(0, displayedText.length + 1)
          );
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(
            displayedText.slice(0, -1)
          );
        } else {
          setIsDeleting(false);
          setRoleIndex((previous) => (previous + 1) % roles.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const handleWhatsApp = () => {
    if (isOpenToWork) {
      window.open(
        "https://wa.me/6285171201182?text=Halo%20Viridical!%20Saya%20tertarik%20untuk%20menghubungi%20Anda.",
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      setShowNotice(true);
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-greeting">Hello!</span>

          <span className="hero-typing-line">
            <span className="hero-im">I'm</span>
              <span className="hero-typing-word">
              {displayedText}
              <span className="hero-typing-cursor" aria-hidden="true" />
            </span>
          </span>
          <span className="hero-developer">Developer</span>
        </h1>

        <div className="hero-bottom">
          <div className="hero-info">
            <h2 className="hero-role">FULLSTACK DEVELOPER</h2>

            <p className="hero-description">
              I build modern, functional, and user-focused digital
              experiences through clean code and creative problem solving.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                Explore Projects
                <ArrowUpRight size={18} />
              </a>

              <button
                type="button"
                className={`hero-whatsapp ${
                  !isOpenToWork ? "working" : ""
                }`}
                onClick={handleWhatsApp}
                aria-label="Contact via WhatsApp"
              >
                <FaWhatsapp size={23} />
              </button>

              <a href="#contact" className="secondary-btn">
                Contact
              </a>
            </div>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/viridical"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={25} />
            </a>

            <a
              href="https://linkedin.com/in/viridical-iveniar-savantrich-darwanto"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={25} />
            </a>
          </div>
        </div>
      </div>

      {showNotice && (
        <div
          className="work-modal-overlay"
          onClick={() => setShowNotice(false)}
        >
          <div
            className="work-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="work-modal-close"
              onClick={() => setShowNotice(false)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <span className="work-modal-label">
              AVAILABILITY STATUS
            </span>

            <h3>
              CURRENTLY <span>WORKING.</span>
            </h3>

            <p>
              I'm currently working on a project. For further
              inquiries, please use the contact form.
            </p>

            <a
              href="#contact"
              className="work-modal-contact"
              onClick={() => setShowNotice(false)}
            >
              CONTACT ME <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
