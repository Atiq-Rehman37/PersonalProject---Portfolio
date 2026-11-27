import React from "react";
import {
  FaBootstrap,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiN8N,
  SiPostman,
  SiTailwindcss,
} from "react-icons/si";

import { motion } from "framer-motion";
import "./Techstack.css";
import { label } from "framer-motion/client";

const technologies = [
  // { Icon: FaHtml5, label: "HTML5" },
  // { Icon: FaCss3Alt, label: "CSS3" },
  { Icon: FaJs, label: "JavaScript" },
  { Icon: FaReact, label: "React.js" },
  { Icon: FaNodeJs, label: "Node.js" },
  { Icon: SiExpress, label: "Express.js" },
  { Icon: SiMongodb, label: "MongoDB" },
  { Icon: FaBootstrap, label: "Bootstrap" },
  { Icon: SiN8N, label: "n8n" },
  { Icon: FaPython, label: "Python" },
  { Icon: SiPostman, label: "Postman" },
  { Icon: FaGitAlt, label: "Git" },
  { Icon: FaGithub, label: "GitHub" },
  { Icon: SiTailwindcss, label: "Tailwind CSS" },
];

function TechStack() {
  return (
    <section className="tech-section" id="skills">
      <div className="container">
        {/* Heading */}
        <motion.div
          className="text-center tech-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="section-subtitle">MY EXPERTISE</p>

          <h2 className="section-title">
            TOOLS & <span>TECHNOLOGIES</span>
          </h2>

          <p className="tech-description">
            Technologies and tools I use to develop full-stack applications and
            build AI-powered automation solutions.
          </p>
        </motion.div>

        {/* Technology Grid */}
        <div className="row g-4">
          {technologies.map(({ Icon, label }, index) => (
            <div key={label} className="col-6 col-md-4 col-lg-3">
              <motion.div
                className="tech-card h-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.04,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -7 }}
              >
                <div className="tech-icon-wrapper">
                  <Icon className="tech-icon" />
                </div>

                <h6>{label}</h6>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
