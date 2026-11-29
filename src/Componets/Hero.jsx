import {
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
} from "react-icons/si";

export default function Hero() {


  
  return (
    <>

    <section id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 bg-black text-white px-6">
      <div className="text-center md:text-left bg-black">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">
          Hey, I'm Saumya Devi
        </h1>

        <h2 className="typing">
         <span></span>
        </h2>

        <p className="mt-4 text-gray-300 max-w-lg">
          Full Stack Developer specializing in React.js,
          Node.js, MongoDB, and Express.js. I build
          responsive, modern, and user-friendly web
          applications with clean UI and efficient backend
          solutions.
        </p>

        <div className="mt-6 flex gap-4 justify-center md:justify-start">
          <a
            href="#contact"
            className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-lg font-medium transition"
          >
            Contact Me
          </a>

          <a
            href="#about"
            className="border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-6 py-3 rounded-lg font-medium transition"
          >
            About Me
          </a>
        </div>
      </div>



     <div className="flex justify-center">
          <div className="relative w-[85vw] max-w-[400px] aspect-square md:w-[400px] md:h-[400px]">

            {/* Rotating Circle */}
            <div className="absolute inset-0 animate-spin-slow">

              <FaReact className="absolute top-0 left-1/2 -translate-x-1/2 text-cyan-400 text-5xl border rounded-xl"/>

              
            

              <SiJavascript className="absolute right-0 top-1/2 -translate-y-1/2 text-yellow-400 text-4xl border rounded-xl"/>

              <FaNodeJs className="absolute bottom-0 left-1/2 -translate-x-1/2 text-5xl text-orange-500 border rounded-xl"/>

              <SiMongodb className="absolute left-0 top-1/2 -translate-y-1/2 text-5xl text-green-500 border rounded-xl"/>

            </div>

            {/* Profile Image */}
            <div className="absolute inset-[14%] rounded-full overflow-hidden border-4 border-cyan-400 shadow-[0_0_50px_#06b6d4]">
              <img
                src="../Imeges/mypic3.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>




      </section>

      
    </>

  );
}