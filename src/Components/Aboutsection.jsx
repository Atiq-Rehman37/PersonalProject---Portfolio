import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaGraduationCap,
  FaCode,
  FaRobot,
} from "react-icons/fa";
import "./Aboutsection.css";

const Aboutsection = () => {
  const skills = [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "REST APIs",
    "Bootstrap",
    "Git & GitHub",
    "n8n",
    "AI Integration",
    "OpenAI",
    "Postman",
    "MySQL",
    "HTML5",
    "CSS3",
  ];

  return (
    <section className="about-section" id="about">
      <div className="container">
        {/* Section Heading */}
        <motion.div
          className="text-center about-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="section-subtitle">ABOUT ME</p>

          <h2 className="section-title">
            GET TO KNOW <span>ME</span>
          </h2>

          <p className="about-intro">
            I build full-stack web applications and AI-powered automation
            solutions.
          </p>
        </motion.div>

        <div className="row align-items-center g-5">
          {/* Profile Image */}
          <motion.div
            className="col-lg-4 text-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="about-image-wrapper">
              <div className="about-image-glow"></div>

              <img
                src="/ProfileImage.png"
                alt="Atiq Rehman"
                className="img-fluid about-image"
              />

              <div className="about-image-tag">
                <FaCode />
                <span>Developer</span>
              </div>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            className="col-lg-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="about-label">
              <FaRobot /> FULL STACK & AI AUTOMATION
            </p>

            <h3 className="about-role">
              Hi, I'm <span>Atiq Rehman</span>
            </h3>

            <p className="about-description">
              I'm a Computer Science student and MERN Stack Developer with an
              interest in building modern, responsive, and scalable web
              applications. I work with React.js, Node.js, Express.js, and
              MongoDB to develop full-stack solutions.
            </p>

            <p className="about-description">
              I'm also learning AI automation with n8n and working on AI-powered
              solutions such as chatbots, voice agents, and workflow automation.
              I enjoy combining web development and AI to build practical
              solutions for real-world needs.
            </p>

            {/* Skills */}
            <div className="about-skills">
              <h5 className="skills-title">Technologies & Tools</h5>

              <div className="skills-wrapper">
                {skills.map((skill, index) => (
                  <span className="skill-badge" key={index}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Personal Information */}
            <div className="row mt-4">
              <div className="col-md-6 mb-3">
                <div className="about-info-card">
                  <div className="about-info-icon">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <h6>Location</h6>
                    <p>Rawalpindi, Pakistan</p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 mb-3">
                <div className="about-info-card">
                  <div className="about-info-icon">
                    <FaGraduationCap />
                  </div>

                  <div>
                    <h6>Education</h6>
                    <p>BS Computer Science</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Aboutsection;
