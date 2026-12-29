import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiBriefcase, HiAcademicCap, HiX, HiZoomIn } from "react-icons/hi";
import { experience, education } from "../data/portfolioData";

const Experience = () => {
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <>
      <section id="experience" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="section-heading">
              My <span className="gradient-text">Experience</span>
            </h2>
            <p className="section-subtitle">My professional journey</p>
          </motion.div>

          <div className="experience-grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="glass-card journey-panel experience-panel p-6 md:p-8">
                <div className="journey-panel-heading flex items-center gap-4 mb-6">
                  <div className="journey-icon experience-icon w-12 h-12 rounded-xl flex items-center justify-center">
                    <HiBriefcase className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Experience</h3>
                    <p className="text-gray-400 text-sm">
                      Professional Journey
                    </p>
                  </div>
                </div>

                <div className="experience-highlight relative grid gap-8 pl-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] lg:items-center">
                  <div className="experience-content">
                    <span className="experience-status">
                      Internship completed
                    </span>
                    <h4 className="text-lg font-medium mb-2">
                      {experience.title}
                    </h4>
                    <p className="text-primary text-sm font-medium mb-2">
                      {experience.company}
                    </p>
                    <p className="experience-duration text-green-300 text-xs mb-3">
                      {experience.duration}
                    </p>
                    <p className="text-green-300 text-sm leading-relaxed">
                      {experience.content}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCertificate(true)}
                    className="certificate-preview experience-certificate-frame group relative block w-full overflow-hidden rounded-2xl p-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label="View internship certificate full size"
                  >
                    <img
                      src={experience.image}
                      alt="Internship certificate from Tekshapers Software Solutions"
                      className="certificate-preview-image h-64 w-full rounded-xl object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="experience-certificate-action flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
                        <HiZoomIn aria-hidden="true" />
                        View certificate
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="education" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="section-heading">
              My <span className="gradient-text">Education</span>
            </h2>
            <p className="section-subtitle">My academic background</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass-card journey-panel education-panel p-6 md:p-8">
              <div className="journey-panel-heading flex items-center gap-4 mb-6">
                <div className="journey-icon education-icon w-12 h-12 rounded-xl flex items-center justify-center">
                  <HiAcademicCap className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Education</h3>
                  <p className="text-gray-400 text-sm">Academic Background</p>
                </div>
              </div>

              <div className="education-grid grid gap-5 md:grid-cols-3 md:gap-6">
                {[
                  {
                    label: "10th Standard",
                    sub: education.schooling[0].year,
                    badge: education.schooling[0].percentage,
                  },
                  {
                    label: "12th Standard",
                    sub: education.schooling[1].year,
                    badge: education.schooling[1].percentage,
                  },
                  {
                    label: education.degree,
                    sub: `${education.institution} · 2025–28`,
                    badge: `CGPA: ${education.cgpa}`,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`education-item flex items-start gap-4 ${
                      i === 2 ? "education-degree-card" : ""
                    }`}
                  >
                    <div className="education-marker flex items-center pt-1">
                      <div
                        className="education-dot education-dot-animated w-3 h-3 rounded-full shrink-0"
                        style={{ animationDelay: `${i * 0.25}s` }}
                      />
                    </div>
                    <div className="education-content">
                      <span className="education-index">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h4 className="text-sm font-semibold">{item.label}</h4>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <p className="text-gray-400 text-xs">{item.sub}</p>
                        <span className="education-badge px-2.5 py-0.5 rounded-full text-xs font-bold">
                          {item.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {createPortal(
        <AnimatePresence>
          {showCertificate && (
            <motion.div
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-label="Internship certificate preview"
              onClick={() => setShowCertificate(false)}
            >
              <motion.div
                className="relative flex max-h-[94vh] w-full max-w-5xl items-center justify-center rounded-2xl bg-black/50 p-3 sm:p-5"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setShowCertificate(false)}
                  className="absolute -right-3 -top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-lg"
                  aria-label="Close full-size certificate"
                >
                  <HiX aria-hidden="true" />
                </button>
                <img
                  src={experience.image}
                  alt="Full-size internship certificate from Tekshapers Software Solutions"
                  className="max-h-[88vh] max-w-full rounded-xl bg-white object-contain shadow-2xl"
                  width={1128}
                  height={1600}
                  decoding="async"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default Experience;
