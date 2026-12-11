
"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/painted-dogs-1.jpg",
    title: "Protecting Africa's Painted Dogs",
    description:
      "Working towards a future where African wild dogs and their habitats are protected.",
    button: "Discover Our Mission",
    link: "#about",
  },
  {
    image: "/images/painted-dogs-2.jpg",
    title: "Conservation Starts With Us",
    description:
      "Supporting wildlife conservation through research, education and community action.",
    button: "Explore Our Work",
    link: "#programmes",
  },
  {
    image: "/images/painted-dogs-3.jpg",
    title: "A Future Worth Protecting",
    description:
      "Together, we can help secure a future for Africa's endangered painted dogs.",
    button: "Get Involved",
    link: "#involved",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((previous) => (previous + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((previous) => (previous + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrent(
      (previous) => (previous - 1 + slides.length) % slides.length
    );
  };

  return (
    <section className="relative flex min-h-[650px] items-center overflow-hidden bg-stone-950 text-white md:min-h-[750px]">

      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url('${slide.image}')`,
          }}
          aria-hidden="true"
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-12">
        <div className="max-w-3xl">

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-orange-400">
            Wildlife Conservation
          </p>

          <h1
            key={current}
            className="animate-hero-title text-5xl font-extrabold leading-tight md:text-7xl"
          >
            {slides[current].title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-200">
            {slides[current].description}
          </p>

          <a
            href={slides[current].link}
            className="mt-9 inline-block rounded-md bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-500"
          >
            {slides[current].button}
          </a>
        </div>
      </div>

      <button
        onClick={previousSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 rounded-full border border-white/40 bg-black/30 p-3 text-2xl hover:bg-orange-600 md:left-8"
      >
        &#8249;
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 rounded-full border border-white/40 bg-black/30 p-3 text-2xl hover:bg-orange-600 md:right-8"
      >
        &#8250;
      </button>

      <div className="absolute bottom-9 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={current === index ? "true" : undefined}
            className={`h-2 rounded-full transition-all duration-500 ${
              current === index
                ? "w-10 bg-orange-500"
                : "w-3 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
