import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Skills from "./components/Skills";
import WorkProcess from "./components/WorkProcess";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import Decorations from "./components/Decorations";
import "./App.css";

function App() {
  return (
    <div className="portfolio">

      <CustomCursor />

      <Decorations />
      <Navbar />

      <main>
        <Hero />
        <Services />
        <About />
        <Skills />
        <WorkProcess />
        <Projects />
        <Contact />
      </main>

      <footer>
        <p>© 2026 Amrita Sonaiya</p>
        <p>Designed & Developed with React</p>
      </footer>

    </div>
  );
}

export default App;