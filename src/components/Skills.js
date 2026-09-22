import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
        <p className="small-title">
          WHAT I DO
        </p>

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
            initial={{
              opacity: 0,
              x: -60
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              amount: 0.2
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.06
            }}
            whileHover={{
              x: 10
            }}
          >

            <span className="skill-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3>
              {skill}
            </h3>

            <motion.span
              className="skill-arrow"
              whileHover={{
                rotate: 45,
                scale: 1.2
              }}
            >
              <ArrowUpRight size={24} />
            </motion.span>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Skills;