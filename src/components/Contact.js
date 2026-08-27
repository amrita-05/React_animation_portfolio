import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";

function Contact() {
  return (
    <section className="contact section" id="contact">

      <div className="section-number">
        05 / CONTACT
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

        <a
          href="mailto:amritasonaiya05@example.com"
          className="contact-email"
        >
          amritasonaiya05@example.com
          <ArrowUpRight size={28} />
        </a>

        <div className="social-links">

          {/* GitHub */}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon">GH</span>
            GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon">IN</span>
            LinkedIn
          </a>

          {/* Email */}
          <a href="mailto:amritasonaiya05@example.com">
            <Mail size={20} />
            Email
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;