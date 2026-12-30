"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const HERO_LETTERS = "PORTFOLIO".split("");

const HERO_PHOTOS = [
  {
    id: "formal",
    src: "/images/aryan-formal.jpg",
    alt: "Aryan Patidar formal portrait in navy blazer",
    tag: "01",
    label: "Formal",
  },
  {
    id: "lpu",
    src: "/images/aryan-lpu.jpg",
    alt: "Aryan Patidar at Lovely Professional University, Punjab",
    tag: "02",
    label: "LPU Campus",
  },
  {
    id: "casual",
    src: "/images/aryan-casual.jpg",
    alt: "Aryan Patidar portrait with glasses",
    tag: "03",
    label: "Casual",
  },
];

export default function Hero() {
  const [photoIdx, setPhotoIdx] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const textShiftX = useSpring(useTransform(mouseX, [0, 1], [14, -14]), {
    stiffness: 120,
    damping: 24,
  });
  const textShiftY = useSpring(useTransform(mouseY, [0, 1], [6, -6]), {
    stiffness: 120,
    damping: 24,
  });
  const photoRotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), {
    stiffness: 180,
    damping: 24,
  });
  const photoRotateX = useSpring(useTransform(mouseY, [0, 1], [4, -4]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const activePhoto = HERO_PHOTOS[photoIdx];

  return (
    <section
      id="home"
      ref={heroRef}
      className="poster-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="poster-vignette" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="poster-red-aura" aria-hidden="true" />

      {/* Top micro metadata bar matching editorial poster aesthetic */}
      <div className="poster-top-meta">
        <div className="poster-meta-left">
          <span className="poster-meta-strong">FULL STACK DEVELOPER</span>
          <span className="poster-meta-dim">B.TECH CSE · LPU PUNJAB</span>
        </div>
        <div className="poster-meta-right">
          <span className="status-dot" />
          <span>OPEN TO INTERNSHIPS &amp; ROLES</span>
        </div>
      </div>

      {/* Massive full-bleed crimson PORTFOLIO wordmark */}
      <motion.div
        className="poster-wordmark-wrap"
        style={{ x: textShiftX, y: textShiftY }}
        aria-hidden="true"
      >
        <div className="poster-wordmark">
          {HERO_LETTERS.map((letter, idx) => (
            <motion.span
              key={idx}
              className="poster-letter"
              initial={{ opacity: 0, y: 80, scaleY: 0.85 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              transition={{
                duration: 0.72,
                delay: idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Center elevated 3D portrait in front of giant PORTFOLIO text */}
      <div className="poster-portrait-stage">
        <motion.div
          className="poster-portrait-card"
          initial={{ opacity: 0, y: 56, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{
            rotateY: photoRotateY,
            rotateX: photoRotateX,
            transformStyle: "preserve-3d",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhoto.id}
              className="poster-portrait-inner"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.38 }}
            >
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                priority
                sizes="(max-width: 768px) 300px, 460px"
                className="poster-portrait-img"
              />
            </motion.div>
          </AnimatePresence>
          <div className="poster-portrait-fade" aria-hidden="true" />
        </motion.div>
      </div>

      {/* Lower-left editorial introduction overlay */}
      <motion.div
        className="poster-intro"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.42 }}
      >
        <div className="poster-script">Hello, I&apos;m</div>
        <h1 className="poster-name">
          {SITE_CONFIG.firstName}
          <br />
          {SITE_CONFIG.lastName}
        </h1>
        <div className="poster-role-pill">FULL STACK DEVELOPER</div>
        <p className="poster-bio">
          Building scalable React, Node.js, real-time Socket.io apps, and
          clean modern interfaces.
        </p>
        <div className="poster-cta-row">
          <a href="#projects" className="btn-primary poster-btn">
            View Work <ArrowUpRight size={15} />
          </a>
          <a href="#contact" className="poster-link-btn">
            Get in Touch
          </a>
        </div>
      </motion.div>

      {/* Lower-right stacked crimson metric callouts */}
      <motion.div
        className="poster-stats"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.48 }}
      >
        <div className="poster-stat-item">
          <span className="poster-stat-num">2</span>
          <span className="poster-stat-label">Live Full-Stack Apps</span>
        </div>
        <div className="poster-stat-item">
          <span className="poster-stat-num">6</span>
          <span className="poster-stat-label">Programming Languages</span>
        </div>
        <div className="poster-stat-item">
          <span className="poster-stat-num">Top 3</span>
          <span className="poster-stat-label">Binary Blitz Hackathon</span>
        </div>
      </motion.div>

      {/* Bottom photo selector dots (switch seamlessly between all 3 uploaded photos) */}
      <div className="poster-photo-switcher" role="tablist" aria-label="Switch hero photo">
        {HERO_PHOTOS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={idx === photoIdx}
            className={`poster-switch-btn${idx === photoIdx ? " active" : ""}`}
            onClick={() => setPhotoIdx(idx)}
          >
            <span>{p.tag}</span> {p.label}
          </button>
        ))}
      </div>
    </section>
  );
}
