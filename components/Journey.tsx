"use client";

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Trophy,
} from "lucide-react";
import {
  ACTIVITIES,
  CERTIFICATES,
  EDUCATION,
  TRAINING,
} from "@/data/portfolio";
import TiltCard3D from "@/components/TiltCard3D";

export default function Journey() {
  return (
    <section id="journey" className="section-padding">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">04 / Credentials</span>
          <h2 className="section-heading">
            Education, Training &amp;{" "}
            <span className="red-text">Achievements</span>.
          </h2>
        </motion.div>

        {/* Education Timeline */}
        <div style={{ marginTop: 48 }}>
          <h3 className="cv-subsection-title">
            <GraduationCap size={19} /> Education
          </h3>
          <div className="timeline" style={{ marginTop: 12 }}>
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.institution}
                className="timeline-item"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-top">
                  <span className="timeline-period">{edu.period}</span>
                  <span className="timeline-org">{edu.location}</span>
                </div>
                <h4 className="timeline-role">{edu.institution}</h4>
                <p className="timeline-summary" style={{ marginBottom: 4 }}>
                  {edu.degree}
                </p>
                <span className="cv-score">{edu.score}</span>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Training */}
        <div style={{ marginTop: 52 }}>
          <h3 className="cv-subsection-title">
            <BookOpen size={19} /> Training
          </h3>
          {TRAINING.map((item) => (
            <motion.article
              key={item.title}
              className="cv-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
            >
              <span className="cv-date">{item.period}</span>
              <h4 className="cv-card-title" style={{ marginBottom: 14 }}>
                {item.title}
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      color: "var(--muted)",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      color="#e51b35"
                      style={{ flexShrink: 0, marginTop: 4 }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Certificates */}
        <div style={{ marginTop: 52 }}>
          <h3 className="cv-subsection-title">
            <Award size={19} /> Certificates
          </h3>
          <div className="cv-grid-3">
            {CERTIFICATES.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard3D maxTilt={6} className="cv-card cv-card-fill">
                  <span className="cv-date">{cert.date}</span>
                  <h4 className="cv-card-title">{cert.title}</h4>
                  <p className="cv-card-sub">{cert.issuer}</p>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Extracurricular Activities */}
        <div style={{ marginTop: 52 }}>
          <h3 className="cv-subsection-title">
            <Trophy size={19} /> Extracurricular Activities
          </h3>
          <div className="cv-grid-2">
            {ACTIVITIES.map((activity, idx) => (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard3D
                  maxTilt={6}
                  className={`cv-card cv-card-fill${activity.highlight ? " highlight" : ""}`}
                >
                  <span className="cv-date">{activity.date}</span>
                  <h4 className="cv-card-title">{activity.title}</h4>
                  <p className="cv-card-sub">{activity.detail}</p>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
