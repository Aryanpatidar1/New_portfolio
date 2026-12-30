"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Maximize2,
  Trophy,
  X,
} from "lucide-react";

export interface PortraitItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
}

const PORTRAITS: PortraitItem[] = [
  {
    id: "lpu",
    src: "/images/aryan-lpu.jpg",
    alt: "Aryan Patidar at Lovely Professional University, Punjab",
    label: "Campus · LPU Punjab",
    caption: "B.Tech CSE at Lovely Professional University",
  },
  {
    id: "formal",
    src: "/images/aryan-formal.jpg",
    alt: "Aryan Patidar in navy blazer formal portrait",
    label: "Formal · Ready to Build",
    caption: "Full Stack Developer · Open to Roles",
  },
  {
    id: "casual",
    src: "/images/aryan-casual.jpg",
    alt: "Aryan Patidar casual portrait with glasses",
    label: "Everyday · Problem Solver",
    caption: "Turning complex ideas into clean web products",
  },
];

export default function PhotoShowcase3D({
  heroMode = false,
}: {
  heroMode?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState<PortraitItem | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const tiltY = useSpring(useTransform(pointerX, [0, 1], [-12, 12]), {
    stiffness: 220,
    damping: 22,
  });
  const tiltX = useSpring(useTransform(pointerY, [0, 1], [10, -10]), {
    stiffness: 220,
    damping: 22,
  });

  const [shine, setShine] = useState({ x: 50, y: 35 });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    pointerX.set(x);
    pointerY.set(y);
    setShine({ x: x * 100, y: y * 100 });
  };

  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const prev = () =>
    setActiveIndex((i) => (i - 1 + PORTRAITS.length) % PORTRAITS.length);
  const next = () => setActiveIndex((i) => (i + 1) % PORTRAITS.length);

  const getOffset = (idx: number) => {
    const total = PORTRAITS.length;
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const activePhoto = PORTRAITS[activeIndex];

  return (
    <div className={`photo-showcase${heroMode ? " is-hero" : ""}`}>
      <div
        ref={stageRef}
        className={`photo-deck-stage${heroMode ? " is-hero" : ""}`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="photo-deck-glow" aria-hidden="true" />

        {/* Subtle 3D architectural orbital rings behind portrait */}
        <div className="portrait-orbit portrait-orbit-1" aria-hidden="true" />
        <div className="portrait-orbit portrait-orbit-2" aria-hidden="true" />

        <motion.div
          className={`photo-deck-tilt${heroMode ? " is-hero" : ""}`}
          style={{
            rotateX: tiltX,
            rotateY: tiltY,
            transformStyle: "preserve-3d",
          }}
        >
          {PORTRAITS.map((item, idx) => {
            const offset = getOffset(idx);
            const isActive = offset === 0;
            const translateX = offset * (heroMode ? 78 : 58);
            const translateZ = isActive ? 50 : -80;
            const rotateCardY = offset * -18;
            const rotateCardZ = offset * 6;
            const scale = isActive ? 1 : 0.82;

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={
                  isActive ? `Enlarge ${item.label}` : `Show ${item.label}`
                }
                className={`photo-card-3d${heroMode ? " is-hero" : ""}${
                  isActive ? " is-active" : ""
                }`}
                initial={false}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY: rotateCardY,
                  rotateZ: rotateCardZ,
                  scale,
                  opacity: isActive ? 1 : 0.52,
                }}
                transition={{
                  type: "spring",
                  stiffness: 210,
                  damping: 22,
                }}
                style={{
                  zIndex: isActive ? 30 : 10,
                  transformStyle: "preserve-3d",
                }}
                onClick={() => {
                  if (isActive) {
                    setLightbox(item);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
              >
                <div className="photo-card-img-wrap">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 280px, 380px"
                    className="photo-card-img"
                    priority={idx === 0}
                  />
                  <div className="photo-card-vignette" aria-hidden="true" />
                  {isActive && (
                    <div
                      className="photo-card-shine"
                      aria-hidden="true"
                      style={{
                        background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255,255,255,0.22), transparent 56%)`,
                      }}
                    />
                  )}
                </div>

                {isActive && (
                  <>
                    <span className="photo-expand-badge" aria-hidden="true">
                      <Maximize2 size={14} />
                    </span>
                    <div className="photo-card-meta">
                      <span className="photo-card-label">{item.label}</span>
                      <span className="photo-card-caption">{item.caption}</span>
                    </div>
                  </>
                )}
              </motion.button>
            );
          })}

          {heroMode && (
            <>
              <div className="portrait-float-chip chip-top-right" aria-hidden="true">
                <span className="chip-icon">
                  <Trophy size={14} />
                </span>
                <div>
                  <div className="chip-title">Top 3 Rank</div>
                  <div className="chip-sub">Binary Blitz Hackathon</div>
                </div>
              </div>

              <div className="portrait-float-chip chip-bottom-left" aria-hidden="true">
                <span className="chip-icon">
                  <Code2 size={14} />
                </span>
                <div>
                  <div className="chip-title">React · Node.js</div>
                  <div className="chip-sub">Full Stack &amp; Socket.io</div>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Controls & thumbnail strip */}
      <div className="photo-deck-controls">
        <button
          type="button"
          className="photo-nav-btn"
          onClick={prev}
          aria-label="Previous photo"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          className="photo-thumb-strip"
          role="tablist"
          aria-label="Portrait selector"
        >
          {PORTRAITS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={item.label}
              className={`photo-thumb${idx === activeIndex ? " active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes="54px"
                className="photo-thumb-img"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="photo-nav-btn"
          onClick={next}
          aria-label="Next photo"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <p className="photo-deck-hint">
        Hover for 3D tilt · Click photos to flip ·{" "}
        <span style={{ color: "var(--red)" }}>{activePhoto.label}</span>
      </p>

      {/* Lightbox modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="lightbox-panel"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.alt}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close photo preview"
                onClick={() => setLightbox(null)}
              >
                <X size={18} />
              </button>

              <div className="lightbox-img-wrap">
                <Image
                  src={lightbox.src}
                  alt={lightbox.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 560px"
                  className="lightbox-img"
                />
              </div>

              <div className="lightbox-caption">
                <span className="photo-card-label">{lightbox.label}</span>
                <p style={{ color: "var(--muted)", marginTop: 4 }}>
                  {lightbox.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
