export default function Services() {
  const services = [
    {
      id: "01",
      title: "Web Development",
      desc: "I create responsive, modern, and user-friendly websites with clean code and optimized performance. I focus on building fast and reliable web experiences using modern technologies.",
    },
    {
      id: "02",
      title: "Frontend Development",
      desc: "I build interactive and responsive user interfaces using HTML, CSS, JavaScript, React.js, and Tailwind CSS with a strong focus on user experience and attractive design.",
    },
    {
      id: "03",
      title: "Backend Development",
      desc: "I develop secure backend applications using Node.js, Express.js, and MongoDB with REST APIs, authentication, and efficient database management.",
    },
  ];

  return (
    <section id="services" className="bg-black text-white py-16 px-6">
      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-center text-pink-600">
        My Services
      </h1>

      <div className="w-80 max-w-full h-1 bg-pink-600 mx-auto mt-5 rounded"></div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
        {services.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 border border-gray-700 rounded-2xl p-8 shadow-lg hover:shadow-pink-500/40 hover:-translate-y-3 hover:border-pink-500 transition-all duration-300"
          >
            <h2 className="text-5xl font-bold text-pink-500 mb-4">
              {item.id}
            </h2>

            <h3 className="text-xl md:text-2xl font-semibold mb-4">
              {item.title}
            </h3>

            <p className="text-gray-300 leading-7">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}