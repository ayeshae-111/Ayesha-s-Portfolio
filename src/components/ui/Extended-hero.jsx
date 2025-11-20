import { motion } from "framer-motion";
import React from 'react';

function Extendedhero() {
  return (
    <div className="relative w-full min-h-screen pb-32 flex items-center justify-center overflow-hidden bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="text-center">
        {/* Orbit container */}
        <div className="relative mb-12">
          {/* Center profile image */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-40 h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden z-20 mx-auto"
          >
            <img
              src="/portfolio-1.jpg"
              alt="Your Profile"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Orbiting icons */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full"
          >
            <div className="absolute" style={{ left: '288px', top: '144px', transform: 'translate(-50%, -50%)' }}>
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="#E34F26" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
              </svg>
            </div>

            <div className="absolute" style={{ left: '188.5px', top: '280.9px', transform: 'translate(-50%, -50%)' }}>
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="#1572B6" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 3l-.65 3.34h.01l-.01.01c-.38.22-.67.62-.67 1.05 0 .49.4.9.9.9.46 0 .84-.35.89-.8h.01l.65-3.34h12.66l-.65 3.34h.01c.05.45.43.8.89.8.5 0 .9-.41.9-.9 0-.43-.29-.83-.67-1.05l-.01-.01h.01L19 3H5zm0 6l-.65 3.34h.01l-.01.01c-.38.22-.67.62-.67 1.05 0 .49.4.9.9.9.46 0 .84-.35.89-.8h.01l.65-3.34h12.66l-.65 3.34h.01c.05.45.43.8.89.8.5 0 .9-.41.9-.9 0-.43-.29-.83-.67-1.05l-.01-.01h.01L19 9H5zm0 6l-.65 3.34h.01l-.01.01c-.38.22-.67.62-.67 1.05 0 .49.4.9.9.9.46 0 .84-.35.89-.8h.01l.65-3.34h12.66l-.65 3.34h.01c.05.45.43.8.89.8.5 0 .9-.41.9-.9 0-.43-.29-.83-.67-1.05l-.01-.01h.01L19 15H5z"/>
              </svg>
            </div>

            <div className="absolute" style={{ left: '27.5px', top: '228.7px', transform: 'translate(-50%, -50%)' }}>
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="#F7DF1E" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3h18v18H3V3zm16.525 13.707c-.131-.821-.666-1.511-2.252-2.155-.552-.259-1.165-.438-1.349-.854-.068-.248-.078-.382-.034-.529.114-.417.526-.531.872-.533.264 0 .515.069.755.205.749.418.827 1.278.659 1.897-.046.174-.083.355-.083.529 0 .246.083.518.22.716.323.487.82.637 1.573.537.239-.032.426-.104.537-.248.301-.392.429-.962.429-1.543 0-.527-.161-1.048-.48-1.415-.272-.312-.586-.537-.979-.616-.462-.093-1.009-.093-1.509-.093-.547 0-1.009.093-1.509.093-.979.093-1.509.616-1.509 1.415 0 .527.161 1.048.48 1.415.272.312.586.537.979.616.462.093 1.009.093 1.509.093.547 0 1.009-.093 1.509-.093.979-.093 1.509-.616 1.509-1.415z"/>
              </svg>
            </div>

            <div className="absolute" style={{ left: '27.5px', top: '59.3px', transform: 'translate(-50%, -50%)' }}>
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="#61DAFB" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="2"/>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                <ellipse cx="12" cy="12" rx="8" ry="3" fill="none" stroke="#61DAFB" strokeWidth="2"/>
                <ellipse cx="12" cy="12" rx="3" ry="8" fill="none" stroke="#61DAFB" strokeWidth="2"/>
              </svg>
            </div>

            <div className="absolute" style={{ left: '188.5px', top: '7.1px', transform: 'translate(-50%, -50%)' }}>
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="#339933" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 1.27l8.73 5v10L12 21.73 3.27 16V6.27L12 1.27zM12 3.73L5.73 7.5v9L12 20.27l6.27-3.77v-9L12 3.73zM12 7.5l3.5 2v4L12 15.5l-3.5-2v-4L12 7.5z"/>
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-white px-6"
        >
          <h1 className="text-5xl font-extrabold drop-shadow-lg">
            Hi, I'm Ayesha 👩‍💻
          </h1>

          <p className="text-xl mt-4 font-light tracking-wide">
            Front-End Developer • React • Tailwind • Creative UI
          </p>

          <button className="mt-6 px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold shadow-lg hover:scale-105 transition">
            View My Work
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default Extendedhero;
