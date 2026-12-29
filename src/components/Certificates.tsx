import { memo, useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiZoomIn } from "react-icons/hi";
import { certificates } from "../data/portfolioData";

const isPdf = (source: string) => source.toLowerCase().endsWith(".pdf");

type Certificate = (typeof certificates)[number];

const CertificateCard = memo(
  ({
    certificate,
    index,
    onSelect,
  }: {
    certificate: Certificate;
    index: number;
    onSelect: (certificate: Certificate) => void;
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.65,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View ${certificate.title} certificate`}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(certificate);
        }
      }}
      whileHover={{ y: -6 }}
      className="certificate-card achievement-frame group cursor-pointer"
      onClick={() => onSelect(certificate)}
    >
      <div className="certificate-media relative overflow-hidden">
        <span className="certificate-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        {isPdf(certificate.image) ? (
          <iframe
            src={certificate.image}
            title={`${certificate.title} preview`}
            className="certificate-image h-48 w-full pointer-events-none"
            loading="lazy"
          />
        ) : (
          <img
            src={certificate.image}
            alt={certificate.title}
            className="certificate-image h-48 w-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="certificate-zoom flex h-11 w-11 items-center justify-center rounded-full">
            <HiZoomIn className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      <div className="certificate-card-body p-5">
        <h3 className="text-sm font-bold leading-snug">{certificate.title}</h3>
        <p className="mt-2 text-xs leading-relaxed">
          {certificate.description}
        </p>
      </div>
    </motion.div>
  ),
);

const Certificates = () => {
  const [selected, setSelected] = useState<{
    title: string;
    image: string;
    description: string;
  } | null>(null);
  const [imageError, setImageError] = useState(false);
  const handleSelect = useCallback((certificate: Certificate) => {
    setImageError(false);
    setSelected(certificate);
  }, []);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [selected]);

  return (
    <section id="certificates" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section-heading">
            My <span className="gradient-text font-display">Certificates</span>
          </h2>
          <p className="section-subtitle">
            Professional certifications & training I've completed
          </p>
        </motion.div>

        <div className="certificates-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.title}
              certificate={certificate}
              index={index}
              onSelect={handleSelect}
            />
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
              {/* Modal Content */}
              <motion.div
                className="certificate-modal relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col items-center p-0"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{
                  duration: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Certificate Image */}
                <div className="certificate-viewer flex min-h-32 w-fit max-w-full flex-none items-center justify-center overflow-auto">
                  <div className="certificate-photo-frame">
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-lg transition-transform hover:scale-110"
                      aria-label="Close certificate preview"
                    >
                      <HiX className="h-5 w-5" />
                    </button>
                    {imageError ? (
                      <p className="p-6 text-center text-gray-900">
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
                        decoding="async"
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
