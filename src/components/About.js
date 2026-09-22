import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";

function About() {
  const [showMore, setShowMore] = useState(false);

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

          {/* Additional Content */}
          <motion.div
            initial={false}
            animate={{
              height: showMore ? "auto" : 0,
              opacity: showMore ? 1 : 0
            }}
            style={{ overflow: "hidden" }}
          >
            <div className="about-more-content">

              <p>
                I focus on creating responsive interfaces that
                are visually engaging while remaining simple and
                intuitive to use.
              </p>

              <p>
                I enjoy exploring new technologies, experimenting
                with creative ideas and turning concepts into
                functional digital products.
              </p>

            </div>
          </motion.div>

          <button
            className="text-button"
            onClick={() => setShowMore((prev) => !prev)}
          >
            {showMore ? (
              <>
                SHOW LESS <ArrowUp size={18} />
              </>
            ) : (
              <>
                MORE ABOUT ME <ArrowDown size={18} />
              </>
            )}
          </button>

        </motion.div>

      </div>
    </section>
  );
}

export default About;