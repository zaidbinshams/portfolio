import { ArrowUpRight } from "lucide-react";
import { links } from "../content";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <a
        className="portfolio-source-link"
        href={`${links.github}/portfolio`}
        target="_blank"
        rel="noreferrer"
      >
        <span>See how I built this portfolio</span>
        <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </footer>
  );
}
