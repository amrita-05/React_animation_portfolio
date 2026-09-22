import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "KIMORA",
    category: "JEWELLERY E-COMMERCE",
    description:
      "A modern jewellery e-commerce experience with an elegant interface.",
    className: "project-one"
  },
  {
    number: "02",
    title: "STUDENT PORTAL",
    category: "WEB APPLICATION",
    description:
      "A student management and performance analytics platform.",
    className: "project-two"
  },
  {
    number: "03",
    title: "CYBER DEFENCE",
    category: "AI / CYBERSECURITY",
    description:
      "An intelligent cyber attack detection and monitoring concept.",
    className: "project-three"
  }
];

function Projects() {
  return (
    <section className="projects section" id="work">

      <div className="section-number">
        05 / SELECTED WORK
      </div>

      <div className="projects-heading">

        <p className="small-title">
          MY PROJECTS
        </p>

        <h2>
          SELECTED
          <br />
          <span>WORK.</span>
        </h2>

      </div>

      <div className="projects-container">

        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${project.className}`}
            key={project.number}
            initial={{
              opacity: 0,
              y: 80
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              amount: 0.15
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.1
            }}
            whileHover={{
              y: -8
            }}
          >

            <div className="project-top">
              <span>{project.number}</span>
              <span>{project.category}</span>
            </div>

            <div className="project-middle">

              <motion.div
                className="project-shape"
                whileHover={{
                  rotate: 8,
                  scale: 1.05
                }}
                transition={{
                  duration: 0.3
                }}
              >
                <span>{project.number}</span>
              </motion.div>

            </div>

            <div className="project-bottom">

              <div>
                <h3>{project.title}</h3>

                <p>
                  {project.description}
                </p>
              </div>

              <button
                className="project-button"
                type="button"
                aria-label={`View ${project.title} project`}
              >
                <ArrowUpRight size={28} />
              </button>

            </div>

          </motion.article>
        ))}

      </div>

    </section>
  );
}

export default Projects;