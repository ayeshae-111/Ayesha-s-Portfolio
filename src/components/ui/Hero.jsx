import React from 'react';

function Hero() {
  return (
    <section
      id="home"
      className="text-gray-600 body-font pt-24 pb-32 px-5 bg-linear-to-br from-indigo-50 via-white to-purple-100"
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        {/* LEFT — IMAGE */}
        <div
          className="
            lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0
            opacity-0
            animate-[fadeInLeft_1.2s_ease_forwards]
          "
        >
          <img
            className="object-cover object-center rounded-xl shadow-xl"
            alt="hero"
            src="/portfolio-2.jpg"
          />
        </div>

        {/* RIGHT — TEXT */}
        <div
          className="
            lg:grow md:w-1/2 lg:pl-16 md:pl-10 flex flex-col
            md:items-start md:text-left items-center text-center
            opacity-0
            animate-[fadeInUp_1.2s_ease_forwards]
          "
        >
          {/* <h1 className="title-font sm:text-5xl text-3xl mb-6 font-bold text-gray-900 leading-tight">
            Hi, I'm <span className="text-indigo-600">Ayesha Elahi</span>
          </h1> */}

          <p className="mb-16 leading-relaxed text-xl text-gray-700">
            A passionate <span className="font-semibold text-indigo-600">Front-End Developer</span>
            currently doing my Full Stack Web Development at Arfa Karim Technology Incubator.
            I love building interactive, animated and modern web experiences using React & Tailwind.
          </p>

          {/* BUTTONS */}
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="
                inline-flex text-white bg-indigo-600 py-3 px-8 rounded-lg text-lg
                shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all duration-300
              "
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="
                inline-flex text-indigo-700 bg-gray-100 py-3 px-8 rounded-lg text-lg
                shadow-md hover:bg-gray-200 hover:shadow-lg transition-all duration-300
              "
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      {/* INLINE KEYFRAMES (Tailwind arbitrary animations) */}
      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fadeInLeft {
            from { opacity: 0; transform: translateX(-40px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}
      </style>
    </section>
  );
}

export default Hero;