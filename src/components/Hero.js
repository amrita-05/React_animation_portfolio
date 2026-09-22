import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-top">
        <span>PORTFOLIO</span>
        <span>2026</span>
      </div>

      <div className="hero-title">

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          CREATIVE
        </motion.h1>

        <motion.h1
          className="outline-text"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.15
          }}
        >
          DEVELOPER
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.3
          }}
        >
          & DESIGNER
        </motion.h1>

      </div>

      <div className="hero-bottom">

        <motion.div
          className="hero-description"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.45
          }}
        >
          <p>
            I create digital experiences that combine
            <strong> creativity, technology and design.</strong>
          </p>

          <a
            href="/Amrita_Sonaiya_Resume.pdf"
            download="Amrita_Sonaiya_Resume.pdf"
            className="resume-button"
          >
            <span>DOWNLOAD RESUME</span>
            <Download size={17} />
          </a>
        </motion.div>

        <motion.div
          className="hero-avatar"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.55
          }}
        >
          <div className="avatar-circle">
            <span>AS</span>
          </div>

          <div className="avatar-label">
            <span>SCROLL</span>
            <ArrowDown size={18} />
          </div>
        </motion.div>

        <motion.a
          href="#work"
          className="hero-arrow"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.65
          }}
          aria-label="View selected work"
        >
          <ArrowUpRight size={30} />
        </motion.a>

      </div>

    </section>
  );
}

export default Hero;