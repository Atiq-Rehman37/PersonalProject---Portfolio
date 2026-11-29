import { TypeAnimation } from "react-type-animation";
import { FaCircle, FaDownload, FaArrowRight, FaCode } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Herosection.css";

const Herosection = () => {
  const stats = [
    { num: "10+", label: "Projects Built" },
    { num: "12+", label: "Technologies" },
    { num: "1+", label: "Years Learning" },
    { num: "AI", label: "Automation Focus" },
  ];

  return (
    <section
      className="herosection text-white"
      style={{ backgroundImage: "url('/hero-bg.png')" }}
    >
      <div className="hero-overlay"></div>

      <div className="container position-relative hero-container">
        <div className="row align-items-center g-4">
          {/* LEFT CONTENT */}
          <motion.div
            className="col-lg-7 hero-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-kicker">
              <FaCircle />
              <span>WELCOME TO MY PORTFOLIO</span>
            </div>

            <p className="hero-intro">Hello, I'm</p>

            <h1 className="hero-title">
              Atiq <span>Rehman.</span>
            </h1>

            <div className="hero-role-wrapper">
              <FaCode className="hero-code-icon" />
              <h2 className="hero-role">
                <TypeAnimation
                  sequence={[
                    "MERN Stack Developer",
                    2000,
                    "AI Automation Developer",
                    2000,
                    "Full Stack Developer",
                    2000,
                    "AI Solutions Developer",
                    2000,
                  ]}
                  speed={50}
                  repeat={Infinity}
                />
              </h2>
            </div>

            <p className="hero-description" style={{ textAlign: "justify" }}>
              I build full-stack web applications and AI-powered automation
              solutions using the MERN Stack, n8n, and modern AI technologies.
              From scalable web platforms to intelligent chatbots and voice
              agents, I turn ideas into practical digital solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary-custom">
                Explore My Work
                <FaArrowRight />
              </a>

              <a
                href="/Atiq_Rehman MERN Stack Developer.pdf"
                className="btn-outline-custom hero-cv-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaDownload />
                Download CV
              </a>
            </div>

            {/* STATS */}
            <motion.div
              className="stats-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              <div className="row g-0">
                {stats.map((item, index) => (
                  <motion.div
                    key={index}
                    className="col-6 col-md-3 stat-item"
                    whileHover={{ y: -4 }}
                  >
                    <h3>{item.num}</h3>
                    <p>{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT PORTRAIT */}
          <motion.div
            className="col-lg-5 hero-right"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-image-wrapper">
              <div className="hero-image-glow"></div>

              <div className="hero-image-ring"></div>

              <div className="hero-image-frame">
                <img
                  src="/atiq-portrait.webp"
                  alt="Atiq Rehman - MERN Stack and AI Automation Developer"
                  className="hero-profile-img"
                />
              </div>

              <div className="hero-image-tag">
                <span className="hero-tag-dot"></span>
                MERN STACK <span>·</span> AI AUTOMATION
              </div>

              <div className="hero-image-corner"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Herosection;
