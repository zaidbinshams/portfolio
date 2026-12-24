import "./LightBulb.css";

// The light/dark switch, drawn as a bulb hanging from the top of the page.
export default function LightBulb({ lightsOn, onToggle }) {
  const label = lightsOn ? "Turn the lights off" : "Turn the lights on";

  return (
    <button
      type="button"
      className={`light-bulb ${lightsOn ? "light-bulb-on" : ""}`}
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 56 160" aria-hidden="true">
        {/* cord and socket: the cord starts above the page so it can be pulled */}
        <path d="M28 -30C27 20 30 60 28 96M22 97h12l-1 11H23z" />

        <path
          className="light-bulb-glass"
          d="M23 108c-1 6-9 9-9 19a14 14 0 0 0 28 0c0-10-8-13-9-19z"
        />

        <path
          className="light-bulb-rays"
          d="M6 128H1M50 128h5M11 143l-4 4M45 143l4 4M28 148v6"
        />
      </svg>
    </button>
  );
}
