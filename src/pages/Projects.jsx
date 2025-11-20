import React from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { SiMicrosoftword, SiMicrosoftexcel } from "react-icons/si";

// PROJECT DATA
const projects = [
  {
    name: "Project 1",
    description: "A cool project hosted on GitHub.",
    url: "https://github.com/ayeshae-111/project1",
    color: "from-purple-400 to-pink-500",
  },
  {
    name: "Project 2",
    description: "Another amazing project.",
    url: "https://github.com/ayeshae-111/project2",
    color: "from-blue-400 to-cyan-500",
  },
  {
    name: "Project 3",
    description: "Latest project showcasing skills.",
    url: "https://github.com/ayeshae-111/project3",
    color: "from-green-400 to-teal-500",
  },
  {
    name: "Project 4",
    description: "Innovative project with modern tech.",
    url: "https://github.com/ayeshae-111/project4",
    color: "from-red-400 to-orange-500",
  },
  {
    name: "Project 5",
    description: "Collaborative development project.",
    url: "https://github.com/ayeshae-111/project5",
    color: "from-teal-400 to-cyan-500",
  },
  {
    name: "Project 6",
    description: "Open-source contribution project.",
    url: "https://github.com/ayeshae-111/project6",
    color: "from-indigo-400 to-purple-500",
  },
];

// MICROSOFT CERTIFICATIONS
const msCertifications = [
  { name: "Word 2019", icon: <SiMicrosoftword size={40} />, color: "from-blue-400 to-blue-600" },
  { name: "Excel 2019", icon: <SiMicrosoftexcel size={40} />, color: "from-green-400 to-green-600" },
];

// STARFIELD + SHOOTING STARS + COMETS
const Starfield = () => {
  const stars = Array.from({ length: 120 });
  const shootingStars = Array.from({ length: 5 });
  const comets = Array.from({ length: 2 });

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Tiny Stars */}
      {stars.map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute bg-white rounded-full"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
            opacity: Math.random(),
          }}
          animate={{ opacity: [0.2, 1, 0.2], y: [0, -6, 0] }}
          transition={{ duration: Math.random() * 4 + 3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Shooting Stars */}
      {shootingStars.map((_, i) => (
        <motion.div
          key={`shoot-${i}`}
          className="absolute bg-white"
          style={{
            width: 2,
            height: 120,
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
            rotate: "-45deg",
            opacity: 0.8,
            borderRadius: "999px",
            filter: "drop-shadow(0 0 6px white)",
          }}
          animate={{ x: [0, -500], y: [0, 500], opacity: [0, 1, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: Math.random() * 5, ease: "easeOut" }}
        />
      ))}

      {/* Comets */}
      {comets.map((_, i) => (
        <motion.div
          key={`comet-${i}`}
          className="absolute bg-white rounded-full"
          style={{
            width: 3,
            height: 150,
            top: Math.random() * 80 + "%",
            left: Math.random() * 80 + "%",
            opacity: 0.7,
            filter: "drop-shadow(0 0 10px white)",
          }}
          animate={{ x: [-200, 800], y: [0, 500], rotate: [0, 45] }}
          transition={{ duration: 6 + i * 2, repeat: Infinity, delay: i * 3, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

const Projects = () => {
  const getMotionProps = (index) => {
  const positions = [
      { left: 5, top: 20 },
      { left: 85, top: 25 },
      { left: 25, top: 50 },
      { left: 75, top: 55 },
      { left: 45, top: 80 },
      { left: 95, top: 85 },
    ];
    const pos = positions[index] || { left: 15, top: 15 };
    const xMove = 40 + Math.random() * 80;
    const yMove = 40 + Math.random() * 80;
    const duration = 12 + Math.random() * 6;
    return {
      initial: { x: pos.left + "%", y: pos.top + "%" },
      animate: {
        x: [pos.left + "%", pos.left + xMove + "%", pos.left + "%", pos.left - xMove + "%"],
        y: [pos.top + "%", pos.top + yMove + "%", pos.top + "%", pos.top - yMove + "%"],
        rotate: [0, 5, -5, 0],
      },
      transition: { duration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: index * 0.3 },
    };
  };

  return (
    <section className="relative w-full h-screen py-0 flex flex-col items-center justify-start overflow-hidden bg-linear-to-b from-[#0B0F1B] via-[#1C1F2B] to-[#0B0F1B] text-white pt-16">
      <Starfield />

      {/* Section Header */}
      <motion.h2
        className="text-5xl font-extrabold mb-8 bg-linear-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text tracking-wider"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        My Projects
      </motion.h2>

      {/* Project Planets */}
      {projects.map((proj, i) => (
        <motion.a
          key={i}
          href={proj.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`absolute w-48 h-48 rounded-full flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-md border border-white/20 cursor-pointer bg-linear-to-tr ${proj.color}`}
          {...getMotionProps(i)}
          whileHover={{ scale: 1.15, boxShadow: "0 0 40px rgba(255,255,255,0.7)" }}
        >
          <FaGithub size={36} />
          <span className="mt-2 font-semibold">{proj.name}</span>
        </motion.a>
      ))}

      {/* Microsoft Certifications */}
      {msCertifications.map((cert, i) => (
        <motion.div
          key={i}
          className={`absolute w-36 h-36 rounded-full flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-md border border-white/20 cursor-default  ${cert.color}`}
          initial={{ x: i === 0 ? "10%" : "60%", y: "80%" }}
          animate={{
            x: i === 0 ? ["10%", "15%", "10%", "5%"] : ["60%", "65%", "60%", "55%"],
            y: ["80%", "75%", "80%", "85%"],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: i * 0.3 }}
          whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(255,255,255,0.7)" }}
        >
          {cert.icon}
          <span className="mt-2 font-semibold text-sm">{cert.name}</span>
        </motion.div>
      ))}
    </section>
  );
};

export default Projects;
