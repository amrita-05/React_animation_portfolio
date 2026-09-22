import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";

function Contact() {
  return (
    <section className="contact section" id="contact">

      <div className="section-number">
        06 / CONTACT
      </div>

      <div className="contact-content">

        <p className="small-title">
          HAVE A PROJECT?
        </p>

        <h2>
          LET'S
          <br />
          <span>CREATE.</span>
        </h2>

        <p className="contact-text">
          Have an idea, project or opportunity?
          Let's turn it into something amazing.
        </p>

        {/* Email */}
        <a
          href="mailto:amritasonaiya05@gmail.com"
          className="contact-email"
        >
          <span>amritasonaiya05@gmail.com</span>
          <ArrowUpRight size={28} />
        </a>

        {/* Social Links */}
        <div className="social-links">

          {/* GitHub */}
          <a
            href="https://github.com/amrita-05"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <span className="social-icon">GH</span>
            <span>GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/amrita-sonaiya-388ba4283/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <span className="social-icon">IN</span>
            <span>LinkedIn</span>
          </a>

          {/* Email */}
          <a
            href="mailto:amritasonaiya05@gmail.com"
            aria-label="Email"
          >
            <Mail size={20} />
            <span>Email</span>
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;