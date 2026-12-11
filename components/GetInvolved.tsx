
const ways = [
  {
    number: "01",
    title: "Volunteer",
    description:
      "Contribute your time and skills to support wildlife conservation and community awareness.",
    link: "mailto:info@example.org",
    action: "Become a volunteer",
  },
  {
    number: "02",
    title: "Support Conservation",
    description:
      "Help conservation initiatives through contributions and support for environmental projects.",
    link: "mailto:info@example.org",
    action: "Support the mission",
  },
  {
    number: "03",
    title: "Partner With Us",
    description:
      "Work together with conservation-focused organisations, schools and local communities.",
    link: "mailto:info@example.org",
    action: "Explore partnerships",
  },
];

export default function GetInvolved() {
  return (
    <section
      id="involved"
      className="bg-[#183d2b] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-orange-400">
            Get Involved
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Be Part of the Conservation Journey
          </h2>

          <p className="mt-6 leading-8 text-gray-200">
            Every contribution matters. Discover ways to participate in
            wildlife protection and help create a future where nature thrives.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {ways.map((way) => (
            <article
              key={way.number}
              className="rounded-2xl border border-white/15 bg-white/5 p-8 transition duration-300 hover:-translate-y-2 hover:bg-white/10"
            >
              <span className="text-4xl font-bold text-orange-400">
                {way.number}
              </span>

              <h3 className="mb-4 mt-7 text-2xl font-bold">
                {way.title}
              </h3>

              <p className="leading-7 text-gray-300">
                {way.description}
              </p>

              <a
                href={way.link}
                className="mt-8 inline-block font-semibold text-orange-400 transition hover:text-orange-300"
              >
                {way.action} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
