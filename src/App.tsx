import { useRef } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import { useScrollProgress } from "./hooks/useScrollProgress";

const App = () => {
  const progressRef = useRef<HTMLDivElement>(null);
  useScrollProgress(progressRef);

  return (
    <MotionConfig
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      reducedMotion="user"
    >
      <>
      {/* Scroll Progress Bar */}
      <div ref={progressRef} className="scroll-progress" />

      {/* Animated Background */}
      <div className="animated-gradient">
        <div className="bg-orb-1" />
        <div className="bg-orb-2" />
        <div className="bg-orb-3" />
        <div className="bg-orb-4" />
        <div className="bg-orb-5" />
        <div className="bg-stars" />
      </div>

      {/* Main Content */}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
        <Footer />
      </main>

        <Chatbot />

      </>
    </MotionConfig>
  );
};

export default App;
