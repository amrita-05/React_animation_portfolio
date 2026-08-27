import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <section className="about section" id="about">

      <div className="section-number">
        01 / ABOUT
      </div>

      <div className="about-grid">

        <div>
          <p className="small-title">
            WHO AM I?
          </p>
        </div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <h2>
            I’m a developer who
            <span> loves turning ideas </span>
            into digital experiences.
          </h2>

          <p>
            Hello! I'm Amrita, a passionate web developer and
            creative problem solver. I enjoy building modern,
            interactive and user-friendly websites.
          </p>

          <p>
            My work combines frontend development, UI design,
            animations and backend technologies to create
            complete digital experiences.
          </p>

          <button className="text-button">
            MORE ABOUT ME →
          </button>

        </motion.div>

      </div>

    </section>
  );
}

export default About;