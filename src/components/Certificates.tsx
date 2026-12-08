import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiZoomIn } from "react-icons/hi";
import { certificates } from "../data/portfolioData";

const isPdf = (source: string) => source.toLowerCase().endsWith(".pdf");

const Certificates = () => {
  const [selected, setSelected] = useState<{
    title: string;
    image: string;
    description: string;
  } | null>(null);
  const [imageError, setImageError] = useState(false);

  return (
    <section id="certificates" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section-heading">
            My <span className="gradient-text font-display">Certificates</span>
          </h2>
          <p className="section-subtitle">
            Professional certifications & training I've completed
          </p>
        </motion.div>

        <div className="certificates-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.62,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`View ${cert.title} certificate`}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setImageError(false);
                  setSelected(cert);
                }
              }}
              whileHover={{ y: -6 }}
              className="certificate-card achievement-frame group cursor-pointer"
              onClick={() => {
                setImageError(false);
                setSelected(cert);
              }}
            >
              {/* Certificate Image */}
              <div className="certificate-media relative overflow-hidden">
                <span className="certificate-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {isPdf(cert.image) ? (
                  <iframe
                    src={cert.image}
                    title={`${cert.title} preview`}
                    className="certificate-image h-48 w-full pointer-events-none"
                    loading="lazy"
                  />
                ) : (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="certificate-image h-48 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="certificate-zoom flex h-11 w-11 items-center justify-center rounded-full">
                    <HiZoomIn className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Title + Description */}
              <div className="certificate-card-body p-5">
                <h3 className="text-sm font-bold leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal - Click to view full certificate */}
      {createPortal(
        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              onClick={() => setSelected(null)}
            >
              {/* Backdrop */}
              <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />

              {/* Modal Content */}
              <motion.div
                className="certificate-modal relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col items-center rounded-2xl bg-black/40 p-3 sm:p-5"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{
                  duration: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute -top-4 -right-4 z-20 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
                  aria-label="Close certificate preview"
                >
                  <HiX className="w-5 h-5" />
                </button>

                {/* Certificate Image */}
                <div className="certificate-viewer flex min-h-32 w-full flex-1 items-center justify-center overflow-auto rounded-xl bg-black/30">
                  <div className="certificate-photo-frame">
                    {imageError ? (
                      <p className="p-6 text-center text-white">
                        Certificate image could not be loaded.
                      </p>
                    ) : isPdf(selected.image) ? (
                      <iframe
                        src={selected.image}
                        title={selected.title}
                        className="certificate-modal-document"
                      />
                    ) : (
                      <img
                        src={selected.image}
                        alt={selected.title}
                        className="certificate-modal-image"
                        onError={() => setImageError(true)}
                      />
                    )}
                  </div>
                </div>

                {/* Title */}
                <p id="certificate-modal-title" className="text-center font-bold mt-4 text-xl gradient-text font-display">
                  {selected.title}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
};

export default Certificates;
