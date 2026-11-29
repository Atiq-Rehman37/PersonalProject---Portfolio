import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import "./HireSection.css";

const HireSection = () => {
  return (
    <section className="hire-section py-5" id="hireme">
      <div className="container">
        <motion.div
          className="hire-card text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="section-subtitle mb-3">— LET'S WORK TOGETHER</p>

          <h2 className="hire-title">
            Have an Idea?
            <span> Let's Build It Together.</span>
          </h2>

          <p className="hire-text">
            Need a modern web application, business dashboard, e-commerce
            platform, AI chatbot, or voice automation solution? Let's discuss
            your project and turn your idea into a practical digital solution.
          </p>

          <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">
            <a href="#contact" className="btn-primary-custom">
              Start a Project
              <FaArrowRight className="ms-2" />
            </a>

            <a
              href="https://wa.me/923427621056"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-custom text-decoration-none text-white d-flex align-items-center"
            >
              <FaWhatsapp className="me-2" size={20} />
              WhatsApp Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HireSection;
