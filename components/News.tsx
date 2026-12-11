
const articles = [
  {
    category: "Conservation",
    date: "Latest Updates",
    title: "Protecting Wildlife for Future Generations",
    description:
      "Discover why protecting wildlife and natural habitats matters for the future of our planet.",
    image: "/images/painted-dogs-1.jpg",
  },
  {
    category: "Community",
    date: "Community Stories",
    title: "Building Stronger Conservation Communities",
    description:
      "Explore how education and community participation can support wildlife conservation.",
    image: "/images/painted-dogs-2.jpg",
  },
  {
    category: "Wildlife",
    date: "Research & Learning",
    title: "Understanding African Painted Dogs",
    description:
      "Learn more about these remarkable animals and the importance of protecting them.",
    image: "/images/painted-dogs-3.jpg",
  },
];

export default function News() {
  return (
    <section id="news" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-orange-600">
              News & Updates
            </p>
            <h2 className="max-w-2xl text-4xl font-bold text-[#183d2b] md:text-5xl">
              Stories That Inspire Conservation
            </h2>
          </div>

          <p className="max-w-md leading-7 text-gray-600">
            Stay informed about wildlife conservation, community activities
            and environmental awareness.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.title}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="h-60 overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${article.image})` }}
                />
              </div>

              <div className="p-7">
                <div className="mb-4 flex items-center justify-between gap-3 text-sm">
                  <span className="font-bold text-orange-600">
                    {article.category}
                  </span>
                  <span className="text-gray-400">{article.date}</span>
                </div>

                <h3 className="mb-3 text-xl font-bold text-[#183d2b]">
                  {article.title}
                </h3>

                <p className="leading-7 text-gray-600">
                  {article.description}
                </p>

                <a
                  href="#involved"
                  className="mt-6 inline-block font-semibold text-orange-600 hover:text-orange-700"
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
