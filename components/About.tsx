"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import TiltCard3D from "@/components/TiltCard3D";
import { ABOUT_PILLARS, SITE_CONFIG } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">01 / About Me</span>
          <h2 className="section-heading">
            Background &amp; <span className="red-text">Approach</span>.
          </h2>
        </motion.div>

        <div className="about-grid about-editorial">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <TiltCard3D maxTilt={7} className="about-photo-frame">
              <div className="about-photo-wrap">
                <Image
                  src="/images/aryan-lpu.jpg"
                  alt="Aryan Patidar at Lovely Professional University"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="about-photo-img"
                />
                <div className="about-photo-overlay" aria-hidden="true" />
                <div className="about-photo-badge">
                  <span className="about-badge-kicker">Campus · Punjab</span>
                  <span className="about-badge-title">
                    Lovely Professional University
                  </span>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="about-copy"
          >
            <p className="about-statement">
              I&apos;m <strong>{SITE_CONFIG.name}</strong>, pursuing a{" "}
              <strong>B.Tech in Computer Science &amp; Engineering</strong> at{" "}
              <span className="red-highlight">Lovely Professional University</span>.
              Originally from <strong>Khandwa, Madhya Pradesh</strong>, I build{" "}
              <span className="red-highlight">end-to-end full-stack apps</span>{" "}
              that solve real problems with clean architecture.
            </p>
            <p>
              From verified Razorpay checkout flows and JWT auth to real-time{" "}
              <strong>Socket.io</strong> live updates, I enjoy shipping software
              that feels crisp, fast, and dependable. Secured a{" "}
              <strong>Top 3 rank</strong> in the{" "}
              <strong>Binary Blitz Web Hackathon</strong>.
            </p>

            <div className="about-kv-list">
              <div className="about-kv">
                <span>Studying</span>
                <strong>B.Tech CSE · LPU (CGPA 7.09)</strong>
              </div>
              <div className="about-kv">
                <span>Hometown</span>
                <strong>Khandwa, Madhya Pradesh</strong>
              </div>
              <div className="about-kv">
                <span>Focus</span>
                <strong>Full Stack, Real-Time Web &amp; APIs</strong>
              </div>
              <div className="about-kv">
                <span>Open To</span>
                <strong>Internships &amp; SDE Roles</strong>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pillars-grid-row">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard3D maxTilt={7} className="pillar-card pillar-card-full">
                <div className="pillar-head">
                  <span className="pillar-index">{pillar.index}</span>
                  <h3 className="pillar-title">{pillar.title}</h3>
                </div>
                <p>{pillar.description}</p>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
