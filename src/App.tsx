import { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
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
  const [loading, setLoading] = useState(true);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      reducedMotion="user"
    >
      <>
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="loading-screen"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              <div className="loader mx-auto mb-4" />
              <motion.p
                className="text-gray-400 text-sm"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Loading...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Animated Background */}
      <div className="animated-gradient">
        <div className="bg-orb-1" />
        <div className="bg-orb-2" />
        <div className="bg-orb-3" />
        <div className="bg-orb-4" />
        <div className="bg-orb-5" />
        <div className="bg-stars" />
      </div>

      {/* Custom Cursor */}
      <div className="custom-cursor" id="cursor" />
      <div className="custom-cursor-dot" id="cursorDot" />

      {/* Main Content */}
      <Navbar />
      <div
        className={`transition-opacity duration-500 ${loading ? "opacity-0" : "opacity-100 page-enter"}`}
      >
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
        <Footer />
      </div>

        <Chatbot />

      </>
    </MotionConfig>
  );
};

export default App;
