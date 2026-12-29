import { motion } from "framer-motion";
import { aboutText, personalInfo, profileImage } from "../data/portfolioData";
import { HiAcademicCap, HiLocationMarker, HiCode } from "react-icons/hi";

const About = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const stats = [
    { label: "BCA Student", value: "2nd Year", icon: HiAcademicCap },
    { label: "CGPA", value: "8.96", icon: HiAcademicCap },
    { label: "Location", value: personalInfo.location, icon: HiLocationMarker },
    { label: "Projects", value: "12+", icon: HiCode },
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="about-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <p className="section-label">Introduction</p>
          <h2 className="section-heading section-heading-left">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">Get to know me better</p>
        </motion.div>

        <div className="about-grid grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <div className="about-image-wrap relative">
              <span className="about-image-badge">Full Stack Developer</span>
              <div className="about-image-frame w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/10">
                <img
                  src={profileImage}
                  alt="Yesh Thakur"
                  className="about-image w-full h-full object-cover"
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="about-decoration about-decoration-bottom absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-white/10 -z-10" />
              <div className="about-decoration about-decoration-top absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl border border-white/10 -z-10" />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-gray-300 text-base leading-relaxed mb-8 about-copy">
              {aboutText}
            </p>

            {/* Stats Grid */}
            <div className="about-stats-grid mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="about-stat-card p-3 text-center"
                >
                  <div className="about-stat-icon">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-2xl font-bold gradient-text">
                    {stat.value}
                  </p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.65,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href="#contact"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Let's Connect
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
