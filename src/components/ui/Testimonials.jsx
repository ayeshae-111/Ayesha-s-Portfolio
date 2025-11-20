import { motion } from "framer-motion";
import React from 'react';

function Testimonials() {
  const testimonials = [
    {
      name: "John Doe",
      role: "CEO, ABC Company",
      review: "Ayesha delivered an outstanding website with amazing UI/UX. Highly recommended!",
      color: "bg-gradient-to-r from-indigo-400 to-purple-400"
    },
    {
      name: "Sarah Khan",
      role: "Product Manager, XYZ Ltd.",
      review: "Professional, creative, and responsive. Loved the animations in the project!",
      color: "bg-gradient-to-r from-pink-400 to-orange-400"
    },
    {
      name: "Ashutosh Shukla",
      role: "Startup Founder",
      review: "Ayesha transformed our ideas into a beautiful interactive web experience.",
      color: "bg-gradient-to-r from-green-400 to-teal-400"
    },
    {
      name: "Fatima Noor",
      role: "Designer, Creative Studio",
      review: "Excellent work! Smooth animations and a very modern design style.",
      color: "bg-gradient-to-r from-yellow-400 to-pink-400"
    },
    {
      name: "Ahmed Khan",
      role: "Tech Lead, Innovate Solutions",
      review: "Ayesha's code is clean and efficient. She delivered on time and exceeded expectations.",
      color: "bg-gradient-to-r from-blue-400 to-cyan-400"
    },
    {
      name: "Maria Lopez",
      role: "Designer, Creative Agency",
      review: "Collaborating with Ayesha was a pleasure. Her attention to detail is outstanding.",
      color: "bg-gradient-to-r from-purple-400 to-pink-400"
    },
    {
      name: "David Chen",
      role: "Founder, Startup Hub",
      review: "Ayesha brought our vision to life with her innovative web designs.",
      color: "bg-gradient-to-r from-red-400 to-orange-400"
    },
    {
      name: "Lisa Patel",
      role: "Project Manager, Tech Corp",
      review: "Highly skilled and professional. Ayesha is a great asset to any team.",
      color: "bg-gradient-to-r from-teal-400 to-green-400"
    },
  ];

  // Generate unique motion variants for each testimonial
  const getMotionProps = (index) => {
    const positions = [
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 0, y: 100 },
      { x: 100, y: 100 },
    ];
    const pos = positions[index % positions.length];
    const xMove = 300;
    const yMove = 300;
    const duration = 15 + Math.random() * 10;

    return {
      initial: { x: pos.x + "%", y: pos.y + "%" },
      animate: {
        x: [pos.x, pos.x + xMove, pos.x, pos.x - xMove],
        y: [pos.y, pos.y + yMove, pos.y, pos.y - yMove],
        rotate: [0, 2, -2, 0], // slight rotation for floating
      },
      transition: {
        duration: duration,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
        delay: index * 0.5,
      },
    };
  };

  return (
    <section
      id="testimonials"
      className="relative w-full h-screen bg-linear-to-br from-purple-900 via-purple-700 to-purple-500 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* FANCY HEADING */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-5xl font-extrabold mb-16 bg-linear-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text tracking-wider z-10"
      >
        Voices of Trust
      </motion.h2>

      {testimonials.map((t, i) => (
        <motion.div
          key={i}
          className={`${t.color} absolute rounded-3xl p-6 shadow-2xl text-white backdrop-blur-md border border-white/20 w-72 cursor-default`}
          {...getMotionProps(i)}
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,255,255,0.5)" }}
        >
          <p className="text-sm mb-3">"{t.review}"</p>
          <h3 className="font-bold text-lg">{t.name}</h3>
          <p className="text-xs">{t.role}</p>
        </motion.div>
      ))}
    </section>
  );
}

export default Testimonials;
