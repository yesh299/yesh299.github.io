import activeListeningCertificate from "../assets/certificate-active-listening.webp";
import amityCertificate from "../assets/certificate-amity.webp";
import criticalThinkingCertificate from "../assets/certificate-critical-thinking.webp";
import dataEngineeringCertificate from "../assets/certificate-data-engineering.webp";
import databaseCertificate from "../assets/certificate-database-oracle.webp";
import deliveryProjectCertificate from "../assets/certificate-delivery-project.webp";
import fullStackAiCertificate from "../assets/certificate-fullstack-ai.webp";
import jobPreparationCertificate from "../assets/certificate-job-preparation.webp";
import nextGenCertificate from "../assets/certificate-next-gen.webp";
import aiThumbnailGeneratorImage from "../assets/project-ai-thumbnail-generator.jpg";
import luckyHideoutCafeImage from "../assets/project-lucky-hideout-cafe.jpg";
import foodDeliveryImage from "../assets/project-food-delivery.webp";
import passwordGeneratorImage from "../assets/project-password-generator.webp";
import qrGeneratorImage from "../assets/project-qr-generator.webp";
import quizImage from "../assets/project-quiz.webp";
import internshipCertificate from "../assets/internship-certificate.webp";
import skillIndiaCertificate from "../assets/skill-india-certificate.pdf";
import profileImage from "../assets/profile-picture.webp";

export { profileImage };

export const personalInfo = {
  name: "Yesh Thakur",
  title: "Full Stack Developer | React Developer | AI Enthusiast",
  tagline:
    "Building modern web applications with clean UI, scalable backend and AI-powered solutions.",
  location: "Jharkhand, India",
  email: "tyesh3651@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1Bj432qhUIFxAL2WckhmkS2sQcwq7Z4Vo/view?usp=drive_link",
};

export const socialLinks = {
  github: "https://github.com/yesh299",
  linkedin:
    "https://www.linkedin.com/in/yesh-kumar-29a675300/?skipRedirect=true",
  email: "tyesh3651@gmail.com",
  Vercel: "https://vercel.com/yesh-kumars-projects-ada638f0",
};

export const aboutText = `I am a BCA student at Amity University Jharkhand with a strong passion for Full Stack Web Development. I specialize in building modern, responsive web applications using React, TypeScript, and Tailwind CSS. Currently, I am expanding my expertise into Artificial Intelligence, AI Agents, and Model Context Protocol (MCP) to build intelligent, scalable solutions. I love solving real-world problems through clean, maintainable code and focus on delivering exceptional user experiences with scalable backend architectures.`;

export const skills = {
  frontend: [
    { name: "React", icon: "SiReact", color: "#61DAFB" },
    { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
    { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
    { name: "HTML5", icon: "SiHtml5", color: "#E34F26" },
    { name: "CSS3", icon: "SiCss3", color: "#1572B6" },
    { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
  ],
  backend: [
    { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
    { name: "Express.js", icon: "SiExpress", color: "#111111" },
    { name: "REST API", icon: "SiPostman", color: "#FF6C37" },
  ],
  database: [
    { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
    { name: "Mongoose", icon: "SiMongodb", color: "#47A248" },
  ],
  tools: [
    { name: "Git", icon: "SiGit", color: "#F05032" },
    { name: "GitHub", icon: "SiGithub", color: "#181717" },
    { name: "VS Code", icon: "SiVisualstudiocode", color: "#007ACC" },
    { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
    { name: "Vercel", icon: "SiVercel", color: "#111827" },
    { name: "Render", icon: "SiRender", color: "#46E3B7" },
  ],
  learning: [
    { name: "Next.js", icon: "SiNextdotjs", color: "#111111" },
    { name: "AI", icon: "SiOpenai", color: "#412991" },
    { name: "AI Agents", icon: "SiOpenai", color: "#412991" },
    { name: "MCP", icon: "SiOpenai", color: "#412991" },
  ],
};

export const projects = [
  {
    id: 6,
    title: "Lucky Hideout Cafe",
    description:
      "Lucky Hideout Cafe is a cozy and welcoming place to relax, unwind, and enjoy delicious food and refreshing beverages. With a comfortable atmosphere and friendly vibes, it's the perfect spot to catch up with friends, spend quality time, or take a peaceful break from your busy day. Whether you're looking for a casual hangout or a relaxing café experience, Lucky Hideout Cafe is your little escape from the everyday hustle.",
    techStack: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://cafe-hideout-five.vercel.app/",
    githubUrl: "https://github.com/yesh299/Cafe_hideout",
    image: luckyHideoutCafeImage,
    imageWidth: 1365,
    imageHeight: 768,
  },
  {
    id: 5,
    title: "AI Thumbnail Generator",
    description:
      "AI Thumbnail Generator is an intelligent tool that helps users create eye-catching and professional YouTube thumbnails using AI. It simplifies the thumbnail design process by generating creative visuals based on user prompts and preferences. With an easy-to-use interface and AI-powered features, users can create attractive thumbnails quickly without requiring advanced graphic design skills.",
    techStack: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "TypeScript",
      "MongoDB",
      "geminiAPI",
      "Cloudinary",
    ],
    liveUrl: "https://ai-thumbnail-generator-chi.vercel.app/",
    githubUrl: "https://github.com/yesh299/AI--Thumbnail-Generator",
    image: aiThumbnailGeneratorImage,
    imageWidth: 1365,
    imageHeight: 768,
  },
  {
    id: 1,
    title: "Food Delivery App",
    description:
      "A full-stack food delivery web application that enables users to browse restaurant menus, add items to cart, place orders, and make secure online payments through a smooth and responsive interface.",
    techStack: ["JavaScript", "Node.js", "Express.js", "MongoDB", "REST API"],
    liveUrl: "https://food-del-ten-blue.vercel.app",
    githubUrl: "https://github.com/yesh299",
    image: foodDeliveryImage,
    imageWidth: 1200,
    imageHeight: 800,
  },
  {
    id: 2,
    title: "QR Code Generator",
    description:
      "A clean and simple QR Code Generator that instantly converts any text or URL into a downloadable QR code. Built with vanilla web technologies for fast performance.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://qr-code-generator-seven-steel.vercel.app",
    githubUrl: "https://github.com/yesh299",
    image: qrGeneratorImage,
    imageWidth: 1200,
    imageHeight: 670,
  },
  {
    id: 3,
    title: "Random Password Generator",
    description:
      "A secure random password generator that creates strong passwords with customizable options like length, uppercase, lowercase, numbers and special characters.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://random-password-generator-lyart-one.vercel.app",
    githubUrl: "https://github.com/yesh299",
    image: passwordGeneratorImage,
    imageWidth: 1200,
    imageHeight: 655,
  },
  {
    id: 4,
    title: "Quiz App",
    description:
      "An interactive quiz application with multiple choice questions, real-time score tracking, timer functionality and a results summary screen for an engaging user experience.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://quiz-app-lemon-beta-89.vercel.app",
    githubUrl: "https://github.com/yesh299",
    image: quizImage,
    imageWidth: 1200,
    imageHeight: 675,
  },
];

export const experience = {
  title: "Full Stack Developer Intern",
  company: "TekShapers Software Solutions Pvt. Ltd.",
  duration: "03 August 2026 – 16 September 2026 · 45 days · Onsite",
  image: internshipCertificate,
  content: 
    "Completed a 45-day onsite internship focused on full stack development. Worked on web application development, implementation, testing, and related software development tasks while building practical experience with professional development workflows.",
};

export const education = {
  degree: "Bachelor of Computer Applications",
  institution: "Amity University Jharkhand",
  cgpa: "8.96",
  schooling: [
    { level: "10th", year: "2022-23", percentage: "80.25%" },
    { level: "12th", year: "2024-25", percentage: "81.47%" },
  ],
};

export const certificates = [
  {
    title: "Full Stack Web Development with AI",
    image: fullStackAiCertificate,
    description:
      "Comprehensive full stack course integrating AI tools and modern frameworks.",
  },
  {
    title: "Full Stack Delivery Project",
    image: deliveryProjectCertificate,
    description:
      "Built and deployed a complete food delivery platform end-to-end.",
  },
  {
    title: "Data Engineering",
    image: dataEngineeringCertificate,
    description:
      "Learned data pipelines, ETL processes, and data management fundamentals.",
  },
  {
    title: "Database Management ",
    image: databaseCertificate,
    description:
      "Hands-on experience with Oracle SQL, database design, and query optimization.",
  },
  {
    title: "Next Gen Technologies",
    image: nextGenCertificate,
    description:
      "Explored cloud computing, AI, and emerging software technology trends.",
  },
  {
    title: "Critical Thinking In AI Era",
    image: criticalThinkingCertificate,
    description:
      "Developed analytical and problem-solving skills for the age of AI.",
  },
  {
    title: "Active Listening",
    image: activeListeningCertificate,
    description:
      "Enhanced communication and interpersonal skills through active listening.",
  },
  {
    title: "Internship & Job Preparation",
    image: jobPreparationCertificate,
    description:
      "Resume building, interview prep, and professional workplace readiness.",
  },
  {
    title: "Amity University Solve It Event",
    image: amityCertificate,
    description:
      "Certificate of participation in the Solve It event organized by Amity Institute of Information Technology.",
  },
  {
    title: "Skill India",
    image: skillIndiaCertificate,
    description:
      "Skill India and NSDC certificate recognizing professional learning and skill development.",
  },
];

export const services = [
  {
    title: "Frontend Development",
    description:
      "Building responsive, performant web applications with modern frameworks.",
    icon: "HiCode",
  },
  {
    title: "Responsive Websites",
    description:
      "Creating mobile-first websites that work flawlessly across all devices.",
    icon: "HiDeviceMobile",
  },
  {
    title: "React Applications",
    description:
      "Developing dynamic single-page applications with React ecosystem.",
    icon: "HiCube",
  },
  {
    title: "REST API Integration",
    description:
      "Connecting frontend applications with robust backend services.",
    icon: "HiServer",
  },
  {
    title: "Modern UI Development",
    description:
      "Crafting beautiful, intuitive interfaces with modern design principles.",
    icon: "HiColorSwatch",
  },
];
