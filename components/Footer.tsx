import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="footer footer-mega">
      <div className="footer-mega-name" aria-hidden="true">
        {SITE_CONFIG.firstName} {SITE_CONFIG.lastName}
      </div>

      <div className="footer-inner">
        <a href="#home" className="logo">
          {SITE_CONFIG.brand}
          <span>.</span>
        </a>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#journey">Credentials</a>
          <a href="#contact">Contact</a>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span className="footer-copy">
            © 2026 {SITE_CONFIG.name}. All rights reserved.
          </span>
          <a href="#home" className="back-top-btn" aria-label="Back to top">
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
