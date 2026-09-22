import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import WorkProcess from "./components/WorkProcess";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import Decorations from "./components/Decorations";
import Services from "./components/Services";
import AIChatbox from "./components/AIChatbox";

import "./App.css";

function App() {
  return (
    <div className="portfolio">

      <CustomCursor />

      <Decorations />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <WorkProcess />
        <Projects />
        <Contact />
        <AIChatbox />
      </main>

      <footer className="footer">

        <div className="footer-left">
          <p>© 2026 Amrita Sonaiya</p>
        </div>

        <div className="footer-right">
          <p>Designed & Developed with React</p>
        </div>

      </footer>

    </div>
  );
}

export default App;