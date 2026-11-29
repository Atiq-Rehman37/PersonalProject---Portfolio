import React from "react";
import {
  FaLinkedinIn,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaGithub,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const socialLinks = [
    {
      href: "tel:+923427621056",
      Icon: FaPhoneAlt,
      label: "Call me",
    },
    {
      href: "https://github.com/Atiq-Rehman37",
      Icon: FaGithub,
      label: "GitHub",
      external: true,
    },
    {
      href: "https://www.linkedin.com/in/atiq-rehman-react-developer/",
      Icon: FaLinkedinIn,
      label: "LinkedIn",
      external: true,
    },
    {
      href: "https://wa.me/923427621056",
      Icon: FaWhatsapp,
      label: "WhatsApp",
      external: true,
    },
    {
      href: "mailto:atiq0046@gmail.com",
      Icon: FaEnvelope,
      label: "Email",
    },
  ];

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <h2 className="footer-logo">
            Atiq <span>Rehman</span>
          </h2>

          <p className="footer-text">
            MERN Stack Developer and AI Automation Developer building modern web
            applications, intelligent chatbots, voice agents, and workflow
            automation solutions.
          </p>

          <div className="social-links">
            {socialLinks.map(({ href, Icon, label, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="social-icon"
              >
                <Icon />
              </a>
            ))}
          </div>

          <div className="footer-divider"></div>

          <p className="copyright">
            © {new Date().getFullYear()} Atiq Rehman. All Rights Reserved.
          </p>

          <p className="footer-credit">
            Built with React.js, Bootstrap & Passion.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
