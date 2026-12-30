import { motion } from "framer-motion";
import {
  HiCode,
  HiDeviceMobile,
  HiCube,
  HiServer,
  HiColorSwatch,
} from "react-icons/hi";
import { services } from "../data/portfolioData";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  HiCode,
  HiDeviceMobile,
  HiCube,
  HiServer,
  HiColorSwatch,
};

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <p className="section-label">What I Offer</p>
          <h2 className="section-heading">
            <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle">What I can do for you</p>
        </motion.div>

        <div className="relative mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:items-center lg:gap-x-[100px]">
          <svg
            className="pointer-events-none absolute left-0 top-0 z-0 hidden h-full w-[300px] lg:block"
            viewBox="0 0 300 444"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="service-connector" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#5a1722" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#f2a52e" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <g fill="none" stroke="url(#service-connector)" strokeWidth="2">
              <line x1="100" y1="126" x2="300" y2="38" />
              <line x1="183" y1="174" x2="300" y2="130" />
              <line x1="196" y1="222" x2="300" y2="222" />
              <line x1="183" y1="270" x2="300" y2="314" />
              <line x1="100" y1="318" x2="300" y2="406" />
            </g>
          </svg>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="services-hub relative z-10 mx-auto flex h-48 w-48 flex-col items-center justify-center rounded-full border-2 border-primary/50 bg-gradient-to-br from-slate-900 to-indigo-950 shadow-[0_0_45px_rgba(99,102,241,0.2)] lg:mx-0"
          >
            <span
              className="services-hub-pulse absolute inset-0 z-0 rounded-full border-2 border-emerald-600/60"
              aria-hidden="true"
            />
            <span
              className="services-hub-pulse services-hub-pulse-delayed absolute inset-0 z-0 rounded-full border-2 border-emerald-700/45"
              aria-hidden="true"
            />
            <span
              className="absolute inset-3 z-10 rounded-full border border-primary/25"
              aria-hidden="true"
            />
            <span className="services-hub-title relative z-10 text-2xl font-bold">
              Services
            </span>
            <span className="services-hub-caption relative z-10 mt-1 text-[10px] font-semibold tracking-[0.2em]">
              WHAT I OFFER
            </span>
          </motion.div>

          <div className="relative z-10 grid gap-4">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ x: 4 }}
                  className="services-node-card group relative flex h-[76px] w-full min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 shadow-lg shadow-black/10 backdrop-blur transition-colors hover:border-emerald-400/80 hover:bg-slate-900/70"
                >
                  <span className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-gradient-to-b from-primary to-secondary opacity-70" />
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    {Icon && <Icon className="h-5 w-5" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="services-node-title truncate text-sm font-semibold transition-colors group-hover:text-indigo-200">
                        {service.title}
                      </span>
                      <span className="shrink-0 text-[10px] font-semibold tracking-widest text-red-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="services-node-description block truncate text-xs">
                      {service.description}
                    </span>
                  </span>
                  <span
                    className="shrink-0 text-sm text-red-400 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
