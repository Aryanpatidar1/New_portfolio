"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import TiltCard3D from "@/components/TiltCard3D";
import {
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "E-Commerce", "Real-Time"];

function ProjectArtwork({ project }: { project: Project }) {
  if (project.pattern === "bars") {
    const heights = [46, 78, 62, 108, 86, 134, 96, 148];
    return (
      <svg viewBox="0 0 400 220" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id={`bg-${project.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e51b35" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#e51b35" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <g opacity="0.12" stroke="#ffffff" strokeWidth="1">
          <line x1="36" y1="60" x2="364" y2="60" />
          <line x1="36" y1="105" x2="364" y2="105" />
          <line x1="36" y1="150" x2="364" y2="150" />
          <line x1="36" y1="190" x2="364" y2="190" />
        </g>
        {heights.map((h, i) => (
          <rect
            key={i}
            x={58 + i * 38}
            y={190 - h}
            width="20"
            height={h}
            rx="5"
            fill={
              i === heights.length - 1
                ? `url(#bg-${project.id})`
                : "rgba(255,255,255,0.12)"
            }
          />
        ))}
        <polyline
          points="68,144 106,112 144,128 182,82 220,104 258,56 296,94 334,42"
          fill="none"
          stroke="#ff3352"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 220" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id={`gr-${project.id}`} cx="70%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#e51b35" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0d0d0f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#gr-${project.id})`} />
      <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
        {[40, 100, 160, 220, 280, 340].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="220" />
        ))}
        {[44, 88, 132, 176].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} />
        ))}
      </g>
      <rect
        x="82"
        y="54"
        width="108"
        height="112"
        rx="14"
        fill="rgba(20,20,24,0.9)"
        stroke="rgba(255,255,255,0.16)"
      />
      <rect x="96" y="72" width="46" height="8" rx="4" fill="#e51b35" />
      <rect
        x="96"
        y="92"
        width="76"
        height="6"
        rx="3"
        fill="rgba(255,255,255,0.22)"
      />
      <rect
        x="96"
        y="108"
        width="60"
        height="6"
        rx="3"
        fill="rgba(255,255,255,0.12)"
      />
      <rect
        x="96"
        y="132"
        width="78"
        height="20"
        rx="6"
        fill="rgba(229,27,53,0.25)"
        stroke="#e51b35"
        strokeWidth="1"
      />
      <rect
        x="210"
        y="74"
        width="112"
        height="92"
        rx="14"
        fill="rgba(229,27,53,0.18)"
        stroke="rgba(229,27,53,0.55)"
      />
      <circle cx="266" cy="120" r="22" fill="#e51b35" opacity="0.85" />
    </svg>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="section-padding">
      <div className="section-inner">
        <div className="projects-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <span className="section-eyebrow">02 / Selected Work</span>
            <h2 className="section-heading">
              Featured <span className="red-text">Projects</span>.
            </h2>
          </motion.div>

          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Project categories"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-tab${activeCategory === category ? " active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <TiltCard3D maxTilt={7} className="project-card-tilt-wrap">
                  <article
                    className="project-card"
                    onClick={() => setSelected(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected(project);
                      }
                    }}
                  >
                    <div className="project-visual">
                      <div className="project-meta-overlay">
                        <span className="project-number">{project.index}</span>
                        <span className="project-year">{project.period}</span>
                      </div>
                      <ProjectArtwork project={project} />
                    </div>

                    <div className="project-body">
                      <div className="project-cat">{project.category}</div>
                      <h3 className="project-title">
                        <span>{project.title}</span>
                        <span className="project-arrow" aria-hidden="true">
                          <ArrowUpRight size={17} />
                        </span>
                      </h3>
                      <p className="project-tagline">{project.tagline}</p>

                      <div className="tech-chips">
                        {project.tech.map((t) => (
                          <span className="tech-chip" key={t}>
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="project-card-links">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-inline-link primary"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Live Site <ArrowUpRight size={14} />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-inline-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <GitHubIcon size={14} /> GitHub
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
              >
                <X size={18} />
              </button>

              <div className="project-cat" style={{ marginBottom: 10 }}>
                {selected.index} · {selected.category} · {selected.period}
              </div>

              <h3
                id="project-modal-title"
                className="font-display"
                style={{ fontSize: "2rem", fontWeight: 700, marginBottom: 12 }}
              >
                {selected.title}
              </h3>

              <p
                style={{
                  color: "var(--muted)",
                  lineHeight: 1.75,
                  marginBottom: 24,
                }}
              >
                {selected.description}
              </p>

              <div style={{ marginBottom: 24 }}>
                <div
                  style={{
                    fontSize: "0.78rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--foreground)",
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  Key Highlights
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                        color: "rgba(245,245,245,0.86)",
                        fontSize: "0.95rem",
                        lineHeight: 1.55,
                      }}
                    >
                      <CheckCircle2
                        size={17}
                        color="#e51b35"
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tech-chips" style={{ marginBottom: 28 }}>
                {selected.tech.map((t) => (
                  <span className="tech-chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Live Preview <ArrowUpRight size={16} />
                </a>
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <GitHubIcon size={16} /> GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
