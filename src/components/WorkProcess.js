import React from "react";
import { motion } from "framer-motion";

const process = [
  {
    number: "01",
    title: "DISCOVER",
    text: "Understanding the problem, audience and project goals."
  },
  {
    number: "02",
    title: "PLAN",
    text: "Creating the structure, user flow and development strategy."
  },
  {
    number: "03",
    title: "DESIGN",
    text: "Turning ideas into clean and engaging interfaces."
  },
  {
    number: "04",
    title: "DEVELOP",
    text: "Building responsive and interactive web applications."
  },
  {
    number: "05",
    title: "TEST",
    text: "Testing functionality, responsiveness and user experience."
  },
  {
    number: "06",
    title: "LAUNCH",
    text: "Deploying the final product and bringing the idea to life."
  }
];

function WorkProcess() {
  return (
    <section className="process section">

      <div className="section-number">
        03 / PROCESS
      </div>

      <div className="process-header">

        <p className="small-title">
          HOW I WORK
        </p>

        <h2>
          FROM IDEA
          <br />
          <span>TO REALITY.</span>
        </h2>

      </div>

      <div className="process-list">

        {process.map((item, index) => (

          <motion.div
            className="process-item"
            key={item.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.08
            }}
          >

            <span className="process-number">
              {item.number}
            </span>

            <h3>
              {item.title}
            </h3>

            <p>
              {item.text}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default WorkProcess;