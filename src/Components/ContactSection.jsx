import React, { useState } from "react";
import { FaEnvelope, FaWhatsapp, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import "./ContactSection.css";

const ContactSection = () => {
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      Swal.fire({
        icon: "success",
        title: "Message Sent Successfully!",
        text: "Thank you for reaching out. I'll get back to you soon.",
        background: "#111111",
        color: "#ffffff",
        confirmButtonColor: "#e63946",
      });

      e.target.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      Swal.fire({
        icon: "error",
        title: "Failed to Send",
        text: "Something went wrong. Please try again later.",
        background: "#111111",
        color: "#ffffff",
        confirmButtonColor: "#e63946",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section py-5" id="contact">
      <div className="container">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="section-subtitle">— GET IN TOUCH</p>

          <h2 className="section-title text-white">
            LET'S START A <span>CONVERSATION</span>
          </h2>

          <p className="contact-intro">
            Have a project in mind or looking for a developer to bring your
            ideas to life? Feel free to reach out. I'd love to hear from you.
          </p>
        </motion.div>

        <div className="row g-4">
          {/* Contact Information */}
          <div className="col-lg-5">
            <motion.div
              className="contact-card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h4 className="mb-4">Let's Connect</h4>

              <a href="mailto:atiq0046@gmail.com" className="contact-item">
                <FaEnvelope />
                <span>atiq0046@gmail.com</span>
              </a>

              <a
                href="https://wa.me/923427621056"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <FaWhatsapp />
                <span>+92 342 7621056</span>
              </a>

              <div className="contact-item">
                <FaLocationDot />
                <span>Rawalpindi, Punjab, Pakistan</span>
              </div>

              <a
                href="https://www.linkedin.com/in/atiq-rehman/"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <FaLinkedinIn />
                <span>Atiq Rehman</span>
              </a>

              <a
                href="https://github.com/Atiq-Rehman37"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <FaGithub />
                <span>Atiq-Rehman37</span>
              </a>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <motion.form
              className="contact-form"
              onSubmit={sendEmail}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="row">
                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    name="from_name"
                    placeholder="Your Name"
                    className="form-control custom-input"
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <input
                    type="email"
                    name="from_email"
                    placeholder="Your Email"
                    className="form-control custom-input"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  name="subject"
                  placeholder="Project Subject"
                  className="form-control custom-input"
                  required
                />
              </div>

              <div className="mb-4">
                <textarea
                  rows="6"
                  name="message"
                  placeholder="Tell me about your project..."
                  className="form-control custom-input"
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-btn" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
