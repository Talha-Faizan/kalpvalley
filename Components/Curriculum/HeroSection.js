const HeroSection = () => {
  return (
    <section className="bg-white px-6 md:px-16 pt-24 pb-12">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-gray-900 leading-none w-full md:w-1/2">
          CURRI
          <br />
          CULUM
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed md:w-1/2 md:pt-4">
          Contrary to popular belief, Lorem Ipsum is not simply random text. It
          has roots in a piece of classical Latin literature from 45 BC, making
          it over 2000 years old. Richard McClintock, a Latin professor at
          Hampden-Sydney College in Virginia, looked up one of the more obscure
          Latin words, consectetur, from a Lorem Ipsum passage.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
