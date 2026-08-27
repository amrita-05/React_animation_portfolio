import React from "react";
import { motion } from "framer-motion";

const skills = [
  "React.js",
  "JavaScript",
  "HTML",
  "CSS",
  "Bootstrap",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Git",
  "REST API"
];

function Skills() {
  return (
    <section className="skills section" id="skills">

      <div className="section-number">
        02 / SKILLS
      </div>

      <div className="skills-heading">
        <p className="small-title">WHAT I DO</p>

        <h2>
          MY
          <span> SKILLS</span>
        </h2>
      </div>

      <div className="skills-list">

        {skills.map((skill, index) => (

          <motion.div
            className="skill-item"
            key={skill}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.05
            }}
          >

            <span>
              0{index + 1}
            </span>

            <h3>
              {skill}
            </h3>

            <span className="skill-arrow">
              ↗
            </span>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Skills;