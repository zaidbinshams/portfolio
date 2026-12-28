import { links, name } from "../content";
import LightBulb from "./LightBulb";
import OutsideLinks from "./OutsideLinks";
import "./Header.css";

const headerLinks = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Instagram", href: links.instagram },
  { label: "Email", href: links.email },
];

export default function Header({ lightsOn, onToggleLights }) {
  return (
    <header className="header wrap arrive" id="top" tabIndex={-1}>
      <p className="header-name">{name}</p>

      <nav className="header-links" aria-label="Find me elsewhere">
        <OutsideLinks items={headerLinks} />
      </nav>

      <LightBulb lightsOn={lightsOn} onToggle={onToggleLights} />
    </header>
  );
}
