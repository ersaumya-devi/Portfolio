import {
  FaHtml5,
  FaNodeJs,
  FaReact,
  FaPhp,
  FaGithub,
  FaCss3Alt,
  FaDatabase,
  
} from "react-icons/fa";

import {
  SiMongodb,
  SiJavascript,
  SiC,
  SiExpress,
  SiTailwindcss
} from "react-icons/si";

const skills = [
   { icon: <FaReact className="text-cyan-400" />, name: "React" },
  { icon: <SiExpress className="text-white" />, name: "Express.js" },
  { icon: <FaNodeJs className="text-green-600" />, name: "Node.js" },
  { icon: <SiMongodb className="text-green-500" />, name: "MongoDB" },
  { icon: <SiJavascript className="text-yellow-400" />, name: "JavaScript" },
  { icon: <FaPhp className="text-indigo-600" />, name: "PHP" },
  { icon: <FaHtml5 className="text-orange-500" />, name: "HTML" },
  { icon: <FaCss3Alt className="text-blue-600" />, name: "CSS5" },
  { icon: <SiTailwindcss className="text-blue-500" />, name: "Tailwind CSS" },
  { icon: <FaDatabase className="text-white" />, name: "SQL" },

  { icon: <SiC className="text-blue-600" />, name: "C Programming" },
  { icon: <FaGithub className="text-white" />, name: "GitHub" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-10 bg-black text-white">
      <h1 className="text-3xl md:text-5xl font-bold text-center text-pink-700">
        My Skills
      </h1>

      <div className="w-full max-w-80 h-1 bg-pink-700 mx-auto mt-5 rounded"></div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mt-12 max-w-6xl mx-auto px-5">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="group bg-gray-950 font-semibold  rounded-xl p-6 shadow-lg hover:shadow-pink-600/50 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="text-7xl flex justify-center transition duration-500 group-hover:scale-125">
              {skill.icon}
            </div>

            <h2 className="text-center text-white text-xl font-semibold mt-4">
              {skill.name}
            </h2>
          </div>
        ))}
      </div>
    </section>
  );
}