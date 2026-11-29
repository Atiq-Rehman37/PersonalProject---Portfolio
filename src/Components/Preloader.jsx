import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./Preloader.css";

const Preloader = ({ onFinish }) => {
  const [text, setText] = useState("");

  const fullText = "Initializing Portfolio...";

  useEffect(() => {
    let i = 0;

    const typing = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 65);

    const timer = setTimeout(() => {
      onFinish?.();
    }, 2500);

    return () => {
      clearInterval(typing);
      clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="terminal">
        <div className="terminal-header">
          <div className="terminal-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span className="terminal-label">portfolio.exe</span>
        </div>

        <div className="terminal-body">
          <h1 className="logo">
            &lt;Atiq <span>Rehman</span> /&gt;
          </h1>

          <p className="terminal-text">
            <span className="terminal-symbol">$</span> {text}
            <span className="cursor">|</span>
          </p>

          <div className="loading-bar">
            <motion.div
              className="loading-progress"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "linear" }}
            />
          </div>

          <div className="status">
            <span className="status-dot"></span>
            Loading Projects • Skills • Experience
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;
