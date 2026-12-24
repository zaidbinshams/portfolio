import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedinIn,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useLights } from "../hooks/useLights";
import "./Sidebar.css";

const navLinks = [
  { label: "About", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/zaidbinshams",
    icon: faGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zaid-bin-shams/",
    icon: faLinkedinIn,
  },
  {
    label: "Email",
    href: "mailto:zaidbinshams@gmail.com",
    icon: faEnvelope,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/zaid.bin.shams/",
    icon: faInstagram,
  },
];

function SocialLinks({ className = "" }) {
  return (
    <div className={`social-links ${className}`}>
      {socialLinks.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target={social.href.startsWith("mailto:") ? undefined : "_blank"}
          rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
          aria-label={social.label}
        >
          <FontAwesomeIcon icon={social.icon} />
        </a>
      ))}
    </div>
  );
}

function ThemeToggle({ lightsOn, onToggle, mobile = false }) {
  return (
    <button
      type="button"
      className={`theme-toggle ${mobile ? "mobile-theme-toggle" : "desktop-theme-toggle"}`}
      onClick={onToggle}
      aria-label={lightsOn ? "Switch to dark mode" : "Switch to light mode"}
    >
      {lightsOn ? <Moon size={16} /> : <Sun size={16} />}

      {!mobile && (
        <span>{lightsOn ? "Dark mode" : "Light mode"}</span>
      )}
    </button>
  );
}

export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lightsOn, toggleLights } = useLights();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <aside className={`sidebar ${menuOpen ? "menu-open" : ""}`}>
      <div className="sidebar-header">
        <a href="#top" className="sidebar-name" onClick={closeMenu}>
          Zaid Bin Shams
        </a>

        <div className="mobile-header-actions">
          <ThemeToggle lightsOn={lightsOn} onToggle={toggleLights} mobile />

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="sidebar-navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      <div className="sidebar-content" id="sidebar-navigation">
        <div className="sidebar-navigation-area">
          <nav className="sidebar-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>

          <a
            className="resume-link"
            href="/zaidbinshams-resume.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Resume
          </a>

          <ThemeToggle lightsOn={lightsOn} onToggle={toggleLights} />
        </div>

        <div className="sidebar-bottom">
          <p className="hand">Currently sleeping</p>
          <SocialLinks className="desktop-socials" />
        </div>
      </div>

      <SocialLinks className="mobile-socials" />
    </aside>
  );
}