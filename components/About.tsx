
import Image from "next/image";

const values = [
  {
    number: "01",
    title: "Wildlife Protection",
    description:
      "Supporting the protection of endangered African wild dogs and their natural habitats.",
  },
  {
    number: "02",
    title: "Community Engagement",
    description:
      "Working with local communities to build awareness and encourage wildlife coexistence.",
  },
  {
    number: "03",
    title: "Education & Research",
    description:
      "Promoting conservation knowledge, research and long-term environmental responsibility.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/painted-dogs-2.jpg"
              alt="African painted dogs in their natural habitat"
              width={800}
              height={650}
              className="h-[450px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-7 -right-3 rounded-xl bg-green-950 p-7 text-white shadow-xl md:-right-7">
            <p className="text-3xl font-bold text-orange-400">
              Conservation
            </p>
            <p className="mt-1 text-sm text-stone-200">
              Protecting wildlife and habitats
            </p>
          </div>
        </div>

        <div>
          <p className="font-bold uppercase tracking-[0.25em] text-orange-600">
            Who We Are
          </p>

          <h2 className="mt-4 text-4xl font-extrabold leading-tight text-green-950 md:text-5xl">
            Working Together for a Future with Wildlife
          </h2>

          <p className="mt-6 leading-8 text-stone-600">
            African painted dogs are among the continent's most remarkable
            and endangered carnivores. Protecting their future requires
            collaboration, education and dedicated conservation efforts.
          </p>

          <p className="mt-4 leading-8 text-stone-600">
            Our website highlights the importance of wildlife protection,
            community participation and responsible conservation.
          </p>

          <div className="mt-9 grid gap-6">
            {values.map((item) => (
              <div key={item.number} className="flex gap-5">
                <span className="text-2xl font-bold text-orange-500">
                  {item.number}
                </span>

                <div>
                  <h3 className="font-bold text-green-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
