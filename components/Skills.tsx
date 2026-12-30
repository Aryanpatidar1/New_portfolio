"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Users,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

function GroupIcon({ type }: { type: SkillGroup["icon"] }) {
  switch (type) {
    case "code":
      return <Code2 size={20} />;
    case "layers":
      return <Layers size={20} />;
    case "database":
      return <Database size={20} />;
    case "wrench":
      return <Wrench size={20} />;
    case "cpu":
      return <Cpu size={20} />;
    case "users":
      return <Users size={20} />;
  }
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">03 / Skills</span>
          <h2 className="section-heading">
            Technical &amp; <span className="red-text">Core Stack</span>.
          </h2>
          <p className="section-lead" style={{ marginTop: 14 }}>
            Languages, frameworks, databases, developer tools, CS fundamentals,
            and soft skills from my engineering toolkit.
          </p>
        </motion.div>

        <div className="skills-grid skills-grid-three">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              className="skill-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: groupIdx * 0.06 }}
            >
              <div className="skill-card-head">
                <div className="skill-icon-wrap">
                  <GroupIcon type={group.icon} />
                </div>
                <div>
                  <h3 className="skill-card-title">{group.title}</h3>
                  <p className="skill-card-sub">{group.subtitle}</p>
                </div>
              </div>

              <div className="skill-chip-grid">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
