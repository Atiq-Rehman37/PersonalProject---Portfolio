import { FaCode, FaRobot, FaMicrophone, FaPlug } from "react-icons/fa";

import { motion } from "framer-motion";
import "./Servicescard.css";

const services = [
  {
    icon: <FaCode size={35} />,
    title: "Full Stack Web Development",
    text: "Building responsive, user-friendly, and scalable web applications using React.js, Node.js, Express.js, and MongoDB, with seamless frontend and backend integration.",
  },
  {
    icon: <FaRobot size={35} />,
    title: "AI Automation & Chatbots",
    text: "Automating business workflows and building intelligent chatbots using n8n, AI models, WhatsApp, Telegram, and third-party business tools.",
  },
  {
    icon: <FaMicrophone size={35} />,
    title: "AI Voice Agents",
    text: "Creating AI-powered voice agents using ElevenLabs to handle customer inquiries, manage conversations, and automate appointment booking.",
  },
  {
    icon: <FaPlug size={35} />,
    title: "API Development & Integration",
    text: "Developing REST APIs and integrating third-party services, AI models, databases, and external platforms to connect applications and automate processes.",
  },
];

const Servicescard = () => {
  return (
    <section className="services-section py-5" id="services">
      <div className="container">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-subtitle">— WHAT I DO</p>

          <h2 className="section-title text-white">
            MY <span>SERVICES</span>
          </h2>

          <p className="text-secondary-custom">
            I build modern web applications and AI-powered automation solutions
            that help businesses improve efficiency and grow.
          </p>
        </motion.div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <motion.div
                className="service-card h-100"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <div className="service-icon">{service.icon}</div>

                <h5>{service.title}</h5>

                <p className="service-text">{service.text}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicescard;
