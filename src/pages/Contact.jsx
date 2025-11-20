import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaPhone, FaTwitter } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Contact = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Floating animation for icons
  const floatingVariants = {
    float: {
      y: ["0%", "5%", "0%", "-5%"],
      transition: { duration: 4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
    },
  };

  // Floating particles in background
  const particles = Array.from({ length: 20 }, (_, i) => ({
    size: 3 + Math.random() * 6,
    left: Math.random() * 100 + "%",
    top: Math.random() * 100 + "%",
    delay: Math.random() * 5,
    color: ["#a78bfa", "#f472b6", "#60a5fa", "#34d399"][Math.floor(Math.random() * 4)],
  }));

  return (
    <>
      {/* Sidebar Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-4 bottom-4 z-50 bg-linear-to-br from-purple-400 to-pink-500 p-4 rounded-full shadow-lg text-white hover:scale-110 transition-transform duration-300"
      >
        Contact
      </button>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative w-full min-h-screen py-28 flex flex-col items-center justify-center bg-linear-to-br from-indigo-50 via-white to-pink-50 overflow-hidden"
      >
        {/* Background Floating Particles */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: p.size + "px",
              height: p.size + "px",
              backgroundColor: p.color,
              left: p.left,
              top: p.top,
            }}
            animate={{
              x: [0, 10, -10, 0],
              y: [0, 5, -5, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}

        {/* Section Title */}
        <motion.h2
          className="text-5xl font-extrabold mb-12 bg-linear-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text tracking-wider"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Get in Touch
        </motion.h2>

        {/* Intro */}
        <motion.p
          className="text-center text-gray-700 mb-12 max-w-2xl text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          I’m available for freelance, full-time work, or collaborations. Reach out via any of the channels below or send a message directly.
        </motion.p>

        {/* Contact Icons */}
        <div className="flex space-x-8 mb-12 z-10 relative">
          <motion.a
            href="mailto:your-email@example.com"
            variants={floatingVariants}
            animate="float"
            className="text-4xl p-4 rounded-full bg-linear-to-br from-blue-400 to-indigo-600 text-white shadow-lg hover:scale-110 transition-transform duration-300"
          >
            <SiGmail />
          </motion.a>
          <motion.a
            href="tel:+1234567890"
            variants={floatingVariants}
            animate="float"
            transition={{ delay: 0.3 }}
            className="text-4xl p-4 rounded-full bg-linear-to-br from-green-400 to-teal-500 text-white shadow-lg hover:scale-110 transition-transform duration-300"
          >
            <FaPhone />
          </motion.a>
          <motion.a
            href="https://github.com/ayeshae-111"
            target="_blank"
            rel="noopener noreferrer"
            variants={floatingVariants}
            animate="float"
            transition={{ delay: 0.6 }}
            className="text-4xl p-4 rounded-full bg-linear-to-br from-gray-500 to-gray-700 text-white shadow-lg hover:scale-110 transition-transform duration-300"
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/ayeshae-111"
            target="_blank"
            rel="noopener noreferrer"
            variants={floatingVariants}
            animate="float"
            transition={{ delay: 0.9 }}
            className="text-4xl p-4 rounded-full bg-linear-to-br from-blue-600 to-cyan-500 text-white shadow-lg hover:scale-110 transition-transform duration-300"
          >
            <FaLinkedin />
          </motion.a>
          <motion.a
            variants={floatingVariants}
            animate="float"
            transition={{ delay: 1.2 }}
            className="text-4xl p-4 rounded-full bg-linear-to-br from-sky-400 to-sky-600 text-white shadow-lg hover:scale-110 transition-transform duration-300"
          >
            <FaTwitter />
          </motion.a>
        </div>

        {/* Contact Form */}
        <motion.form
          className="w-full max-w-xl bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-lg flex flex-col space-y-6 z-10 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-xl border border-gray-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none transition-all duration-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-4 rounded-xl border border-gray-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none transition-all duration-300"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="p-4 rounded-xl border border-gray-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none transition-all duration-300"
          />
          <button
            type="submit"
            className="bg-linear-to-br from-purple-400 to-pink-500 text-white p-4 rounded-xl font-semibold hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            Send Message
          </button>
        </motion.form>
      </section>

      {/* Slide-in Sidebar Panel with Gradient Shimmer */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-80 max-w-xs h-full shadow-xl p-8 relative flex flex-col space-y-8 rounded-r-3xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(168,139,250,0.7), rgba(244,114,182,0.7), rgba(96,165,250,0.7))",
              backgroundSize: "400% 400%",
            }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              x: 0
            }}
            transition={{
              backgroundPosition: { duration: 10, repeat: Infinity, ease: "linear" },
              x: { type: "spring", stiffness: 80, damping: 20 }
            }}
            initial={{ x: "-100%" }}
            exit={{ x: "-100%" }}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white text-2xl font-bold hover:text-red-500"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold text-white">Contact Me</h3>
            <p className="text-white/80">
              Reach me via email, phone, or connect with me on GitHub/LinkedIn/Twitter.
            </p>

            <div className="flex flex-col space-y-4 mt-6">
              <motion.a
                href="mailto:your-email@example.com"
                variants={floatingVariants}
                animate="float"
                className="flex items-center space-x-4 p-3 rounded-xl bg-white/30 text-white shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <SiGmail /> <span>Email</span>
              </motion.a>
              <motion.a
                href="tel:+1234567890"
                variants={floatingVariants}
                animate="float"
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-4 p-3 rounded-xl bg-white/30 text-white shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <FaPhone /> <span>Phone</span>
              </motion.a>
              <motion.a
                href="https://github.com/ayeshae-111"
                target="_blank"
                rel="noopener noreferrer"
                variants={floatingVariants}
                animate="float"
                transition={{ delay: 0.4 }}
                className="flex items-center space-x-4 p-3 rounded-xl bg-white/30 text-white shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <FaGithub /> <span>GitHub</span>
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/ayeshae-111"
                target="_blank"
                rel="noopener noreferrer"
                variants={floatingVariants}
                animate="float"
                transition={{ delay: 0.6 }}
                className="flex items-center space-x-4 p-3 rounded-xl bg-white/30 text-white shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <FaLinkedin /> <span>LinkedIn</span>
              </motion.a>
              <motion.a
                variants={floatingVariants}
                animate="float"
                transition={{ delay: 0.8 }}
                className="flex items-center space-x-4 p-3 rounded-xl bg-white/30 text-white shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <FaTwitter /> <span>Twitter</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Click outside to close */}
          <div className="flex-1" onClick={() => setIsOpen(false)} />
        </motion.div>
      )}
    </>
  );
};

export default Contact;