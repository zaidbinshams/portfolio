import { links, name } from "../content";
import LightBulb from "./LightBulb";
import "./Header.css";

const headerLinks = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Instagram", href: links.instagram },
  { label: "Email", href: links.email },
];

export default function Header({ lightsOn, onToggleLights }) {
  return (
    <header className="header wrap arrive">
      <p className="header-name">{name}</p>

      <nav className="header-links" aria-label="Find me elsewhere">
        {headerLinks.map(({ label, href }) => {
          const opensNewTab = !href.startsWith("mailto:");

          return (
            <a
              key={label}
              href={href}
              target={opensNewTab ? "_blank" : undefined}
              rel={opensNewTab ? "noreferrer" : undefined}
            >
              {label}
            </a>
          );
        })}
      </nav>

      <LightBulb lightsOn={lightsOn} onToggle={onToggleLights} />
    </header>
  );
}
