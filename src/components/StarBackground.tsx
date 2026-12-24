import "./StarBackground.css";

const stars = Array.from({ length: 85 }, (_, i) => ({
  id: i,
  top: `${(i * 37 + 13) % 100}%`,
  left: `${(i * 61 + 7) % 100}%`,
  size: `${((i * 13) % 3) + 1}px`,
  duration: `${3 + ((i * 7) % 5)}s`,
  delay: `${-((i * 11) % 8)}s`,
  opacity: 0.25 + ((i * 17) % 70) / 100,
}));

export default function StarBackground() {
  return (
    <div className="star-background" aria-hidden="true">
      <div className="space-glow space-glow-red" />
      <div className="space-glow space-glow-blue" />

      <div className="star-field">
        {stars.map((star) => (
          <span
            key={star.id}
            className="star"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="shooting-stars">
        <span className="shooting-star shooting-star-one" />
        <span className="shooting-star shooting-star-two" />
        <span className="shooting-star shooting-star-three" />
        <span className="shooting-star shooting-star-four" />
      </div>
    </div>
  );
}
