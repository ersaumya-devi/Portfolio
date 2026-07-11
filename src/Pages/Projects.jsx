const projects = [
  "/Imeges/project(1).jpg.png",
  "/Imeges/E-com.jpg.png",
  "/Imeges/cybercafe.jpg.png",
];

export default function Projects() {
  return (
    <section className="py-5 bg-black text-white" >
      <h1 className="text-4xl font-bold text-center text-pink-600">
        Latest Projects
      </h1>
      <div className=" w-150 bg-pink-600 justify-center px-10 py-0.5 ml-75 mt-5 rounded"></div>


      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
        {projects.map((item, i) => (
          <div key={i}>
            <img
              src={item}
              alt={`Project ${i + 1}`}
              className="rounded-xl shadow-lg"
            />
          </div>
        ))}
      </div>
    </section>
  );
}