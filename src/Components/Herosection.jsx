import { TypeAnimation } from "react-type-animation";
import { FaCircle, FaDownload, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Herosection.css";

const Herosection = () => {
  const stats = [
    { num: "10+", label: "Projects Completed" },
    { num: "12+", label: "Technologies" },
    { num: "1+", label: "Years Learning" },
    { num: "AI", label: "Automation" },
  ];

  return (
    <section
      className="herosection text-white"
      style={{ backgroundImage: "url('/hero-bg.png')" }}
    >
      <div className="hero-overlay"></div>

      <div className="container position-relative hero-container">
        <div className="row align-items-center g-5">
          {/* LEFT SIDE - ALL DETAILS */}
          <motion.div
            className="col-lg-7 hero-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <motion.h5
              className="text-uppercase text-white-50 mb-4 d-flex align-items-center gap-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <FaCircle size={10} color="#ff004f" />
              Hello, Welcome To My Portfolio
            </motion.h5>

            <h1 className="hero-title fw-bold mb-3">
              I'm Atiq <span>Rehman</span>
            </h1>

            <h2 className="hero-role mb-4">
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

            <p className="hero-description text-white-50 mb-4">
              I build modern, scalable web applications and intelligent
              automation solutions. Working with the MERN Stack, AI
              integrations, and n8n to create full-stack applications, AI
              chatbots, voice agents, and automated workflows.
            </p>

            {/* BUTTONS */}
            <div className="d-flex gap-3 flex-wrap mb-5">
              <a href="#projects" className="btn btn-danger px-4 py-3">
                View My Projects <FaArrowRight className="ms-2" />
              </a>

              <a
                href="/Atiq_Rehman MERN Stack Developer.pdf"
                className="btn btn-outline-light px-4 py-3"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaDownload className="me-2" />
                Download CV
              </a>
            </div>

            {/* STATISTICS */}
            <motion.div
              className="stats-section py-4 px-3 rounded-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <div className="row g-3">
                {stats.map((item, index) => (
                  <motion.div
                    key={index}
                    className="col-6 col-md-3"
                    whileHover={{ y: -5 }}
                  >
                    <h3 className="fw-bold text-danger">{item.num}</h3>
                    <p className="mb-0 text-white-50 small">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - YOUR IMAGE */}

          {/* RIGHT SIDE - PROFILE IMAGE */}
          <motion.div
            className="col-lg-5 hero-right"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-image-wrapper">
              <div className="hero-image-glow"></div>

              <img
                src="/atiq-portrait.webp"
                alt="Atiq Rehman - MERN Stack & AI Automation Developer"
                className="hero-profile-img"
              />

              <div className="hero-image-decoration"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Herosection;
