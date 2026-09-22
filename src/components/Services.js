import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "WEB DESIGN",
    description:
      "Modern, responsive and visually engaging websites designed to give your brand a strong digital presence.",
  },
  {
    number: "02",
    title: "DEVELOPMENT",
    description:
      "Fast and functional websites built with clean, scalable and user-friendly technology.",
  },
  {
    number: "03",
    title: "DIGITAL MARKETING",
    description:
      "Creative digital strategies that help businesses reach the right audience and grow online.",
  },
  {
    number: "04",
    title: "GRAPHIC DESIGN",
    description:
      "Eye-catching visual designs for social media, campaigns, presentations and brand communication.",
  },
  {
    number: "05",
    title: "LOGO & BRANDING",
    description:
      "Unique logos and complete visual identities that make your business memorable.",
  },
  {
    number: "06",
    title: "VIDEO EDITING",
    description:
      "Engaging and polished video content created for brands, social media and promotional campaigns.",
  },
];

function Services() {
  return (
    <section className="services section" id="services">

      {/* SECTION NUMBER */}
      <div className="section-number">
        03 / SERVICES
      </div>

      {/* HEADING */}
      <div className="services-heading">
        <p className="small-title">
          WHAT I DO
        </p>

        <h2>
          MY
          <span> SERVICES</span>
        </h2>
      </div>

      {/* SERVICES LIST */}
      <div className="services-list">

        {services.map((service, index) => (
          <motion.article
            className="service-item"
            key={service.number}
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
            }}
            whileHover={{
              x: 10,
            }}
          >

            {/* NUMBER */}
            <span className="service-number">
              {service.number}
            </span>

            {/* CONTENT */}
            <div className="service-main">
              <h3>{service.title}</h3>

              <p>
                {service.description}
              </p>
            </div>

            {/* ARROW */}
            <motion.div
              className="service-arrow"
              whileHover={{
                rotate: 45,
                scale: 1.15,
              }}
            >
              <ArrowUpRight size={30} />
            </motion.div>

          </motion.article>
        ))}

      </div>

    </section>
  );
}

export default Services;