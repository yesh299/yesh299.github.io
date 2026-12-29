import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { personalInfo, profileImage } from "../data/portfolioData";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  useEffect(() => {
    let frameId: number | null = null;
    let sectionObserver: IntersectionObserver | null = null;
    const sectionIds = navLinks.map((link) => link.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    const activeSections = new Set<string>();

    const updateScrolled = () => {
      frameId = null;
      const nextScrolled = window.scrollY > 50;
      setScrolled((current) => current === nextScrolled ? current : nextScrolled);
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScrolled);
      }
    };

    const observeActiveSection = () => {
      sectionObserver?.disconnect();
      activeSections.clear();
      const activationLine = Math.min(100, window.innerHeight - 1);
      const bottomInset = Math.max(0, window.innerHeight - activationLine - 1);
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              activeSections.add(entry.target.id);
            } else {
              activeSections.delete(entry.target.id);
            }
          }

          const currentSection = sectionIds
            .filter((id) => activeSections.has(id))
            .pop();
          if (currentSection) {
            const nextActiveLink = `#${currentSection}`;
            setActiveLink((current) =>
              current === nextActiveLink ? current : nextActiveLink,
            );
          }
        },
        {
          rootMargin: `-${activationLine}px 0px -${bottomInset}px 0px`,
        },
      );
      sectionObserver = observer;
      sections.forEach((section) => observer.observe(section));
    };

    handleScroll();
    observeActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", observeActiveSection);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", observeActiveSection);
      sectionObserver?.disconnect();
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const handleClick = (href: string) => {
    const scrollToTarget = () => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (isOpen) {
      setIsOpen(false);
      window.setTimeout(scrollToTarget, 200);
      return;
    }

    scrollToTarget();
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-[9999] transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled ? "glass shadow-lg shadow-black/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleClick("#home");
            }}
            className="brand-mark flex items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={profileImage}
              alt={personalInfo.name}
              className="h-10 w-10 rounded-full border-2 border-indigo-400/40 object-cover shadow-md shadow-indigo-500/20"
              width={900}
              height={900}
              decoding="async"
            />
            <span className="brand-name">Yesh</span>
          </motion.a>

          {/* Desktop Menu */}
          <div className="nav-pill hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.href);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeLink === link.href
                    ? "text-white bg-white/10"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-white/10"
            style={{
              background: "rgba(255, 255, 255, 0.98)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleClick(link.href)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeLink === link.href
                      ? "text-white bg-white/10"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
