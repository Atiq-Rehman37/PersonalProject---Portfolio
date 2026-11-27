import React, { useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaRobot,
  FaCode,
  FaWhatsapp,
  FaTelegram,
  FaPhoneAlt,
  FaTooth,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "./Projectsection.css";

const projects = [
  // WEB APPLICATIONS
  {
    category: "Web Applications",
    type: "MERN STACK + AI",
    title: "AI Virtual Assistant",
    description:
      "An intelligent voice-based assistant that helps users interact with AI and perform useful tasks.",
    features: [
      "Voice-based interaction",
      "Task assistance and automation",
      "Web search integration",
    ],
    tech: ["React", "Node.js", "MongoDB", "Speech Recognition"],
    github: "https://github.com/Atiq-Rehman37/AI-Voice-Assistant",
    icon: FaRobot,
  },
  {
    category: "Web Applications",
    type: "AI DEVELOPMENT TOOL",
    title: "AI Powered Code Reviewer",
    description:
      "An AI-powered tool that reviews code, identifies potential issues, and provides useful explanations.",
    features: [
      "Code quality analysis",
      "Bug detection suggestions",
      "AI code explanations",
    ],
    tech: ["React", "OpenRouter", "Monaco Editor"],
    github: "https://github.com/Atiq-Rehman37/AI-Powered-Code-Reviewer",
    icon: FaCode,
  },
  {
    category: "Web Applications",
    type: "MEDIA SEARCH APP",
    title: "MediaVault",
    description:
      "A media discovery application for searching and exploring high-quality images.",
    features: [
      "High-quality media search",
      "Real-time API results",
      "Category-based browsing",
    ],
    tech: ["React", "Redux Toolkit", "Pexels API", "Unsplash API"],
    github: "https://github.com/Atiq-Rehman37/MediaVault-MediaSearch-",
    icon: FaCode,
  },
  {
    category: "Web Applications",
    type: "FULL STACK APPLICATION",
    title: "E-Commerce Store",
    description:
      "A full-stack shopping application with product browsing, cart functionality, and authentication.",
    features: [
      "Product listing system",
      "Shopping cart functionality",
      "User authentication",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Atiq-Rehman37/WebProject-Full-Stack",
    icon: FaCode,
  },
  {
    category: "Web Applications",
    type: "BUSINESS WEB APPLICATION",
    title: "Pure Aqua Plus",
    description:
      "A business website for water services, featuring product information and customer booking.",
    features: ["Water service booking", "Product catalog", "Order management"],
    tech: ["React", "Bootstrap 5", "EmailJS"],
    live: "https://pureaquaplus.net/",
    github: "https://github.com/Atiq-Rehman37/Pure-Aqua-Plus",
    icon: FaCode,
  },
  {
    category: "Web Applications",
    type: "PERSONAL WEBSITE",
    title: "Personal Portfolio",
    description:
      "A responsive portfolio website showcasing my development skills, projects, and services.",
    features: [
      "Responsive modern UI",
      "Projects showcase",
      "Contact form integration",
    ],
    tech: ["React", "Bootstrap 5", "Framer Motion"],
    live: "https://atiqdev.netlify.app/",
    github: "https://github.com/Atiq-Rehman37/PersonalProject",
    icon: FaCode,
  },

  // AI AUTOMATION
  {
    category: "AI Automation",
    type: "WHATSAPP AI CHATBOT",
    title: "WhatsApp Chatbot with Meta",
    description:
      "An AI-powered WhatsApp chatbot built to automate customer conversations and respond to user queries.",
    features: [
      "WhatsApp integration with Meta",
      "AI-powered automated replies",
      "Workflow automation using n8n",
    ],
    tech: ["n8n", "Meta WhatsApp API", "AI Agent"],
    icon: FaWhatsapp,
  },
  {
    category: "AI Automation",
    type: "TELEGRAM AUTOMATION",
    title: "Telegram Bots",
    description:
      "Automated Telegram bots designed to interact with users and handle messaging workflows.",
    features: [
      "Automated message handling",
      "AI-powered responses",
      "Workflow integration",
    ],
    tech: ["n8n", "Telegram Bot API", "AI"],
    icon: FaTelegram,
  },
  {
    category: "AI Automation",
    type: "AI VOICE AGENT",
    title: "AI Calling Agent",
    description:
      "An AI voice agent built with ElevenLabs to handle natural voice conversations and automate calls.",
    features: [
      "AI-powered voice conversations",
      "Automated call handling",
      "Natural language interaction",
    ],
    tech: ["ElevenLabs", "AI Voice Agent", "n8n"],
    icon: FaPhoneAlt,
  },
  {
    category: "AI Automation",
    type: "DENTAL CLINIC AUTOMATION",
    title: "SmileDesk Dental Clinic",
    description:
      "An AI receptionist concept designed for a dental clinic to assist patients and automate appointment-related interactions.",
    features: [
      "AI dental receptionist",
      "Appointment booking workflow",
      "Patient inquiry handling",
    ],
    tech: ["ElevenLabs", "n8n", "AI Voice Agent"],
    icon: FaTooth,
  },
];

const filters = ["All Projects", "Web Applications", "AI Automation"];

const ProjectSection = () => {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section className="project-section" id="projects">
      <div className="container">
        {/* Section Heading */}
        <motion.div
          className="text-center project-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="section-subtitle">MY WORK</p>

          <h2 className="section-title">
            FEATURED <span>PROJECTS</span>
          </h2>

          <p className="project-intro">
            Explore my web development projects and AI-powered automation
            solutions.
          </p>
        </motion.div>

        {/* Project Filter Tabs */}
        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`project-filter-btn ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="row g-4">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => {
              const Icon = project.icon;

              return (
                <div className="col-lg-4 col-md-6" key={project.title}>
                  <motion.div
                    className="portfolio-card h-100"
                    layout
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="project-content">
                      {/* Project Icon and Category */}
                      <div className="project-card-top">
                        <div className="project-icon">
                          <Icon />
                        </div>

                        <span className="project-category">{project.type}</span>
                      </div>

                      {/* Project Information */}
                      <h5 className="project-title">{project.title}</h5>

                      <p className="project-description">
                        {project.description}
                      </p>

                      {/* Features */}
                      <ul className="project-features">
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="project-tech">
                        {project.tech.map((item) => (
                          <span className="tech-badge" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Project Links */}
                      <div className="project-actions">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-btn"
                          >
                            Live Demo <FaExternalLinkAlt />
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-btn-outline"
                          >
                            <FaGithub /> Source Code
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
