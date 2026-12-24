interface AtomLogoProps {
  size?: number;
}

export default function AtomLogo({ size = 45 }: AtomLogoProps) {
  return (
    <svg
      className="atom-logo"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        className="atom-orbit orbit-one"
        cx="50"
        cy="50"
        rx="42"
        ry="16"
      />

      <ellipse
        className="atom-orbit orbit-two"
        cx="50"
        cy="50"
        rx="42"
        ry="16"
      />

      <ellipse
        className="atom-orbit orbit-three"
        cx="50"
        cy="50"
        rx="42"
        ry="16"
      />

      <circle
        className="atom-nucleus"
        cx="50"
        cy="50"
        r="5"
      />
    </svg>
  );
}
