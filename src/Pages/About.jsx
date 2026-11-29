export default function About() {
  return (
    <section id="about" className="bg-black text-white py-5 px-5">
      <h1 className="text-5xl font-bold text-center text-pink-600">
        About Me
      </h1>

      <div className="w-full max-w-80 h-1 bg-pink-600 mx-auto mt-5 rounded"></div>

      <div className="max-w-5xl mx-auto mt-10">
        <p className="text-lg leading-8 text-gray-300">
          Hello! I'm <span className="text-pink-500 font-semibold">Saumya</span>,
          a passionate <span className="text-pink-500 font-semibold">MERN Stack Developer</span>
          with experience in building modern, responsive, and user-friendly web
          applications. I enjoy developing both frontend and backend solutions
          using React.js, Node.js, Express.js, and MongoDB.
        </p>

        <br />

        <p className="text-lg leading-8 text-gray-300">
          I have a strong foundation in HTML, CSS, JavaScript, React, Node.js,
          Express.js, MongoDB, Git, and GitHub. I enjoy solving programming
          problems, learning new technologies, and creating clean, efficient,
          and scalable applications.
        </p>

        <br />

        <p className="text-lg leading-8 text-gray-300">
          I successfully completed a
          <span className="text-pink-500 font-semibold">
            {" "}6-month MERN Stack Internship{" "}
          </span>
          at
          <span className="text-pink-500 font-semibold">
            {" "}DigiCoders Technologies Pvt. Ltd., Lucknow
          </span>,
          where I worked on real-world projects and enhanced my practical
          development skills.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-10">
          <div className="bg-gray-900 p-4 rounded-lg text-center hover:bg-pink-600 transition">
            ✔ MERN Stack Developer
          </div>

          <div className="bg-gray-900 p-4 rounded-lg text-center hover:bg-pink-600 transition">
            ✔ Problem Solver
          </div>

          <div className="bg-gray-900 p-4 rounded-lg text-center hover:bg-pink-600 transition">
            ✔ Responsive Web Design
          </div>

          <div className="bg-gray-900 p-4 rounded-lg text-center hover:bg-pink-600 transition">
            ✔ Team Work
          </div>

          <div className="bg-gray-900 p-4 rounded-lg text-center hover:bg-pink-600 transition">
            ✔ Discipline
          </div>

          <div className="bg-gray-900 p-4 rounded-lg text-center hover:bg-pink-600 transition">
            ✔ Communication Skills
          </div>
        </div>
      </div>
    </section>
  );
}