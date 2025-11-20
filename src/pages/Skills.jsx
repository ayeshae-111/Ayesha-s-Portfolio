import React from "react";
import { motion } from "framer-motion";

// Tech Icons
import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

// Microsoft Icons
import {
  SiMicrosoftoffice,
  SiMicrosoftword,
  SiMicrosoftexcel,
  SiMicrosoftpowerpoint,
  SiMicrosoftteams,
} from "react-icons/si";


// ⭐ STARFIELD + SHOOTING STARS BACKGROUND
const Starfield = () => {
  const stars = Array.from({ length: 140 });
  const shootingStars = Array.from({ length: 6 });

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      
      {/* Normal stars */}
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
            filter: "blur(1px)",
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            y: [0, -8, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Shooting stars */}
      {shootingStars.map((_, i) => (
        <motion.div
          key={`shoot-${i}`}
          className="absolute bg-white"
          style={{
            width: 2,
            height: 150,
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
            rotate: "-45deg",
            opacity: 0.8,
            borderRadius: "999px",
            filter: "drop-shadow(0 0 6px white)",
          }}
          animate={{
            x: [0, -600],
            y: [0, 600],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeOut",
          }}
        />
      ))}

    </div>
  );
};


const Skills = () => {
  const techSkills = [
    { icon: <FaHtml5 color="#FF5722" />, name: "HTML" },
    { icon: <FaCss3Alt color="#2962FF" />, name: "CSS" },
    { icon: <FaJs color="#FFEB3B" />, name: "JavaScript" },
    { icon: <FaReact color="#00D8FF" />, name: "React" },
    { icon: <SiTailwindcss color="#38BDF8" />, name: "Tailwind CSS" },
  ];

  const microsoftSkills = [
    { icon: <SiMicrosoftexcel color="#1D6F42" />, name: "Excel" },
    { icon: <SiMicrosoftword color="#295397" />, name: "Word" },
    { icon: <SiMicrosoftpowerpoint color="#D35230" />, name: "PowerPoint" },
    { icon: <SiMicrosoftteams color="#464EB8" />, name: "Teams" },
    { icon: <SiMicrosoftoffice color="#EB3C00" />, name: "MS Office" },
  ];

  return (
    <section
      id="skills"
      className="relative w-full min-h-screen py-28 flex flex-col items-center justify-center text-white overflow-hidden bg-[#060912]"
    >
      {/* BACKGROUND */}
      <Starfield />

      {/* HEADER */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-5xl font-extrabold mb-16 bg-linear-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text tracking-wider"
      >
        Skills
      </motion.h2>

      {/* TECH STACK */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-[92%] max-w-5xl mb-20 p-12 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/10 shadow-2xl"
      >
        <h3 className="text-3xl font-semibold mb-10 text-purple-300">
          Tech Stack
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-10">
          {techSkills.map((skill, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              animate={{
                y: [0, -12, 0],
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.2,
              }}
            >
              <div className="text-6xl drop-shadow-xl">{skill.icon}</div>
              <p className="text-lg mt-3 text-gray-300">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* MICROSOFT STACK */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-[92%] max-w-5xl p-12 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/10 shadow-2xl"
      >
        <h3 className="text-3xl font-semibold mb-10 text-green-300">
          Microsoft Skills
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-10">
          {microsoftSkills.map((skill, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              animate={{
                x: [0, 12, 0],
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.2,
              }}
            >
              <div className="text-6xl drop-shadow-xl">{skill.icon}</div>
              <p className="text-lg mt-3 text-gray-300">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;

