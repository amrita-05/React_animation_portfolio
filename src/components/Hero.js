import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* TOP */}
      <div className="hero-top">
        <span>PORTFOLIO</span>
        <span>2026</span>
      </div>

      {/* MAIN TITLE */}
      <div className="hero-content">

        <div className="hero-title">

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            CREATIVE
          </motion.h1>

          <motion.h1
            className="outline-text"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.12
            }}
          >
            DEVELOPER
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.24
            }}
          >
            <span className="ampersand">&</span> DESIGNER
          </motion.h1>

        </div>

        {/* DESCRIPTION */}
        <motion.div
          className="hero-description-new"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.5
          }}
        >
          <p>
            I build digital experiences
            <br />
            that blend creativity
            <br />
            with technology.
          </p>
        </motion.div>

      </div>


      {/* READ MORE CIRCLE */}
      <motion.a
        href="#about"
        className="read-more-circle"
        initial={{
          opacity: 0,
          scale: 0.85
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1,
          delay: 0.6
        }}
      >

        <svg
          className="circle-text"
          viewBox="0 0 200 200"
        >

          <defs>
            <path
              id="circlePath"
              d="
                M 100,100
                m -73,0
                a 73,73 0 1,1 146,0
                a 73,73 0 1,1 -146,0
              "
            />
          </defs>

          <text>
            <textPath href="#circlePath">
              SCROLL TO EXPLORE • SCROLL TO EXPLORE •
            </textPath>
          </text>

        </svg>

        <div className="read-more-center">
          <span>READ MORE</span>
          <ArrowUpRight size={28} />
        </div>

      </motion.a>


      {/* LEFT SCROLL */}
      <div className="scroll-indicator">

        <span className="scroll-dot"></span>

        <div className="scroll-line"></div>

        <span className="scroll-text">
          SCROLL
        </span>

        <ArrowDown size={20} />

      </div>

    </section>
  );
}

export default Hero;