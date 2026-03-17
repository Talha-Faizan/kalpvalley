const OurStory = () => {
  return (
    <section className="bg-white px-6 md:px-16 py-12 md:py-20">
      <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 md:w-1/3 shrink-0">
          Our Story
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed md:w-2/3">
          Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a
          piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard
          McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of
          the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through
          the cites of the word in classical literature, discovered the undoubtable source. Lorem
          Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum"
        </p>
      </div>

      <div className="flex flex-col gap-5 max-w-5xl">
        {[1, 2, 3, 4].map((i) => (
          <p key={i} className="text-sm text-gray-600 leading-relaxed">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a
            piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard
            McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of
            the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through
            the cites of the word in classical literature, discovered the undoubtable source. Lorem
            Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum"
          </p>
        ))}
      </div>
    </section>
  );
};

export default OurStory;