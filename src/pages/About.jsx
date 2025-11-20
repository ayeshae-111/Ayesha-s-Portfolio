import { motion } from "framer-motion";
import { User, BookOpen } from "lucide-react";
import React from 'react';

function About() {
  return (
    <section
      id="about"
      className="w-full py-24 bg-pink-100 flex justify-center"
    >
      <div className="max-w-5xl px-6">
        {/* Section Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          About Me
        </motion.h2>

        {/* Cards Container */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Personal Info */}
          <motion.div
            className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-8 flex flex-col gap-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <User className="w-6 h-6 text-indigo-600" />
              <h3 className="text-xl font-semibold text-indigo-700">Personal Info</h3>
            </div>
            <ul className="list-disc list-inside text-gray-800 space-y-2">
              <li>Name: <span className="font-medium text-blue-600">Ayesha Elahi</span></li>
              <li>Currently studying <span className="text-green-600 font-medium">BS – 1st Semester</span> (Virtual University of Pakistan)</li>
              <li><span className="text-pink-600 font-medium">Full-Stack Web Development</span> at Arfa Kareem Tower (Ongoing)</li>
              <li>Passionate about building <span className="text-yellow-600 font-medium">responsive & interactive web applications</span></li>
            </ul>
          </motion.div>

          {/* Education Info */}
          <motion.div
            className="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-8 flex flex-col gap-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-semibold text-purple-700">Education</h3>
            </div>
            <ul className="list-disc list-inside text-gray-800 space-y-2">
              <li><span className="text-orange-600 font-medium">Matric</span> – Army Public School</li>
              <li><span className="text-teal-600 font-medium">Intermediate</span> – Punjab College, JTC Lahore</li>
              <li><span className="text-purple-600 font-medium">BS – Computer Science</span> (Virtual University of Pakistan, 1st Semester)</li>
              <li><span className="text-red-600 font-medium">Certified Microsoft Office Specialist in Word 2019 and Excel 2019</span> </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
