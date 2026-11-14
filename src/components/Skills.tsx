import { motion } from "framer-motion";
import { HiCode } from "react-icons/hi";
import { skills } from "../data/portfolioData";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiNextdotjs,
  SiOpenid,
  SiRender,
} from "react-icons/si";

const iconMap: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiCss3: SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiVisualstudiocode: HiCode,
  SiVisualstudio: HiCode,
  SiPostman,
  SiVercel,
  SiNextdotjs,
  SiOpenai: SiOpenid,
  SiOpenid,
  SiRender,
};

interface SkillCardProps {
  name: string;
  icon: string;
  color: string;
  index: number;
}

const SkillCard = ({ name, icon, color, index }: SkillCardProps) => {
  const Icon = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="skill-card group flex cursor-pointer flex-col items-center gap-2 rounded-2xl p-3"
    >
      <motion.div
        className="skill-icon flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300"
        animate={{
          y: [0, -6, 0],
          rotate: [0, -4, 4, 0],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          delay: index * 0.12,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.12, rotate: 6 }}
      >
        {Icon && (
          <Icon
            className="h-7 w-7 transition-all duration-300"
            style={{ color }}
          />
        )}
      </motion.div>
      <span className="text-center text-xs font-semibold transition-colors sm:text-sm">
        {name}
      </span>
    </motion.div>
  );
};

const SkillSection = ({
  title,
  items,
  description,
  index,
}: {
  title: string;
  items: { name: string; icon: string; color: string }[];
  description: string;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    className="skill-section skill-section-panel"
  >
    <div className="skill-section-heading">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <span className="skill-section-dot" />
          <h3 className="text-lg font-bold">{title}</h3>
        </div>
        <p className="skill-section-description">{description}</p>
      </div>
      <span className="skill-count">{String(items.length).padStart(2, "0")}</span>
    </div>
    <div className="skills-grid grid gap-2">
      {items.map((skill, index) => (
        <SkillCard
          key={skill.name}
          name={skill.name}
          icon={skill.icon}
          color={skill.color}
          index={index}
        />
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const skillSections = [
    {
      title: "Frontend",
      description: "Building polished, responsive interfaces",
      items: skills.frontend,
    },
    {
      title: "Backend",
      description: "Powering reliable web experiences",
      items: skills.backend,
    },
    {
      title: "Database",
      description: "Organizing and managing application data",
      items: skills.database,
    },
    {
      title: "Tools & Platforms",
      description: "The tools behind the workflow",
      items: skills.tools,
    },
    {
      title: "Currently Learning",
      description: "Growing into the next generation of development",
      items: skills.learning,
    },
  ];

  return (
    <section id="skills" className="skills-section py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-heading">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">Technologies and tools I work with</p>
        </motion.div>

        <div className="skills-dashboard">
          {skillSections.map((section, index) => (
            <SkillSection
              key={section.title}
              title={section.title}
              description={section.description}
              items={section.items}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
