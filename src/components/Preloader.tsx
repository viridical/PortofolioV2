import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    let hideTimer: number;
    let removeTimer: number;

    const finishLoading = () => {
      const remaining = Math.max(
        0,
        1800 - (Date.now() - startTime)
      );

      hideTimer = window.setTimeout(() => {
        setLeaving(true);

        removeTimer = window.setTimeout(() => {
          setVisible(false);
        }, 650);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, {
        once: true,
      });
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader ${leaving ? "preloader-hide" : ""}`}>
      <div className="preloader-content">

        <div className="galaxy-loader">
          <div className="star-orbit star-orbit-one" />
          <div className="star-orbit star-orbit-two" />
          <div className="star-orbit star-orbit-three" />

          <div className="loader-star">
            <span />
          </div>

          <div className="loader-glow" />
        </div>

        <div className="preloader-label">
          <p className="preloader-text">LOADING PORTFOLIO</p>
          <span className="preloader-subtext">
            VIRIDICAL / 2026
          </span>
        </div>

      </div>
    </div>
  );
}
