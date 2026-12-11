
const projects = [
  {
    title: "Habitat Protection",
    description:
      "Supporting the protection of natural habitats where African painted dogs and other wildlife live.",
    image: "/images/painted-dogs-1.jpg",
    number: "01",
  },
  {
    title: "Community Conservation",
    description:
      "Encouraging communities to take part in protecting wildlife and preserving natural environments.",
    image: "/images/painted-dogs-2.jpg",
    number: "02",
  },
  {
    title: "Wildlife Research",
    description:
      "Using research and monitoring to better understand wildlife and conservation needs.",
    image: "/images/painted-dogs-3.jpg",
    number: "03",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#f7f5ed] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-orange-600">
            Our Projects
          </p>

          <h2 className="text-4xl font-bold text-[#183d2b] md:text-5xl">
            Making a Difference Through Conservation
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Explore these example project areas focused on protecting
            wildlife, supporting communities and building a sustainable future.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />

                <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/40" />

                <span className="absolute left-5 top-5 rounded-full bg-orange-600 px-4 py-2 text-sm font-bold text-white">
                  {project.number}
                </span>
              </div>

              <div className="p-7">
                <h3 className="mb-3 text-2xl font-bold text-[#183d2b]">
                  {project.title}
                </h3>

                <p className="leading-7 text-gray-600">
                  {project.description}
                </p>

                <a
                  href="#involved"
                  className="mt-6 inline-block font-semibold text-orange-600 transition group-hover:translate-x-2"
                >
                  Get involved →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
