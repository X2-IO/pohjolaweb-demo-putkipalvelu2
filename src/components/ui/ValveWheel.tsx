/*
 * Venttiilin käsipyörä (SVG). Pyörii hoverissa CSS-transitionilla
 * (transform → suorituskykyinen). Liike vain motion-safe-tilassa,
 * joten prefers-reduced-motion ei pyöräytä sitä. Koristeellinen.
 */
export default function ValveWheel({
  className = "",
}: {
  className?: string;
}) {
  const spokes = [0, 45, 90, 135];
  return (
    <svg
      viewBox="0 0 48 48"
      className={`transition-transform duration-700 ease-out motion-safe:group-hover:rotate-[150deg] ${className}`}
      aria-hidden
    >
      <circle
        cx="24"
        cy="24"
        r="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <circle
        cx="24"
        cy="24"
        r="11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
      {spokes.map((deg) => (
        <line
          key={deg}
          x1="24"
          y1="6"
          x2="24"
          y2="42"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="3.5" fill="currentColor" />
    </svg>
  );
}
