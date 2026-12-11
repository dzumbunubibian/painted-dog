
const programmes = [
  {
    number: "01",
    title: "Wildlife Conservation",
    description:
      "Promoting the protection of African painted dogs and their natural habitats.",
    image: "/images/painted-dogs-1.jpg",
  },
  {
    number: "02",
    title: "Community Education",
    description:
      "Building awareness and encouraging communities to participate in wildlife protection.",
    image: "/images/painted-dogs-2.jpg",
  },
  {
    number: "03",
    title: "Research & Monitoring",
    description:
      "Supporting research and responsible monitoring to improve conservation knowledge.",
    image: "/images/painted-dogs-3.jpg",
  },
];

export default function Programmes() {
  return (
    <section id="programmes" className="bg-stone-100 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 max-w-2xl">
          <p className="font-bold uppercase tracking-[0.25em] text-orange-600">
            What We Do
          </p>

          <h2 className="mt-4 text-4xl font-extrabold text-green-950 md:text-5xl">
            Our Conservation Programmes
          </h2>

          <p className="mt-5 leading-8 text-stone-600">
            Explore the different areas of work that contribute to
            protecting wildlife and supporting conservation.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme) => (
            <article
              key={programme.number}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              <div
                className="h-64 bg-cover bg-center transition duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${programme.image}')`,
                }}
              />

              <div className="p-8">
                <span className="text-sm font-bold text-orange-600">
                  PROGRAMME {programme.number}
                </span>

                <h3 className="mt-3 text-2xl font-bold text-green-950">
                  {programme.title}
                </h3>

                <p className="mt-4 leading-7 text-stone-600">
                  {programme.description}
                </p>

                <a
                  href="#involved"
                  className="mt-6 inline-block font-bold text-green-900 transition hover:text-orange-600"
                >
                  Learn more →
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
