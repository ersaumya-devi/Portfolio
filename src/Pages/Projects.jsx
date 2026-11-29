const projects = [
  {
    image: "/Imeges/project(1).jpg.png",
    link: "https://tourtrvel.vercel.app/",
  },
  {
    image: "/Imeges/E-com.jpg.png",
    link: "https://ecommers-project1.vercel.app/",
  },
  {
    image: "/Imeges/divine-tattoo.jpeg",
    link: "https://divine-tattoo-concept.vercel.app/",
  },
  {
    image: "/Imeges/furniture-Ecom.jpeg",
    link: "https://ersaumya-devi-furniture-theta.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section className="py-5 bg-black text-white">
      <h1 className="text-4xl font-bold text-center text-pink-600">
        Latest Projects
      </h1>

      <div className="w-2/3 max-w-full bg-pink-600 mt-5 rounded"></div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
        {projects.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block cursor-pointer transition-transform duration-300 hover:scale-105"
          >
            <img
              src={item.image}
              alt={`Project ${i + 1}`}
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </a>
        ))}
      </div>
    </section>
  );
}