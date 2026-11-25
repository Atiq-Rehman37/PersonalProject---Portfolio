import { FaCode, FaRobot, FaMicrophone, FaPlug } from "react-icons/fa";

import { motion } from "framer-motion";
import "./Servicescard.css";

const services = [
  {
    icon: <FaCode size={35} />,
    title: "Full Stack Web Development",
    text: "Building modern, responsive, and scalable web applications using React.js, Node.js, Express.js, and MongoDB with seamless frontend and backend integration.",
  },
  {
    icon: <FaRobot size={35} />,
    title: "AI Automation & Chatbots",
    text: "Creating intelligent AI chatbots and automated workflows using n8n, connecting AI models, WhatsApp, Telegram, and business tools to automate daily tasks.",
  },
  {
    icon: <FaMicrophone size={35} />,
    title: "AI Voice Agents",
    text: "Developing AI-powered voice assistants using ElevenLabs to handle customer inquiries, automate conversations, and streamline appointment booking.",
  },
  {
    icon: <FaPlug size={35} />,
    title: "API Development & Integration",
    text: "Developing secure REST APIs and integrating third-party services, AI models, databases, and external platforms to build connected applications.",
  },
];

const Servicescard = () => {
  return (
    <section className="services-section py-5" id="services">
      <div className="container">
        {/* Section Heading */}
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
            Building full-stack applications and intelligent AI automation
            solutions to help businesses work smarter.
          </p>
        </motion.div>

        {/* Services Cards */}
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
