const AboutHero = () => {
  return (
    <section className="bg-white px-6 md:px-16 pt-28 pb-12 relative overflow-hidden">
      {/* Vertical watermark */}
      <span
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-200 font-black text-xs select-none pointer-events-none uppercase"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg) translateY(50%)", letterSpacing: "0.3em", fontSize: "1.5rem" }}
      >
        THE KALP VALLEY.
      </span>

      <div className="ml-0 md:ml-16">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-gray-900 text-center mb-10">
          About Us.
        </h1>

        <div className="max-w-3xl mx-auto flex flex-col gap-5">
          <p className="text-sm text-gray-600 leading-relaxed">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a
            piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard
            McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of
            the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through
            the cites of the word in classical literature, discovered the undoubtable source. Lorem
            Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum"
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a
            piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard
            McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of
            the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through
            the cites of the word in classical literature, discovered the undoubtable source. Lorem
            Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum"
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;