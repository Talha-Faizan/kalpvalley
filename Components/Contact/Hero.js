import React from "react";

const Hero = () => {
  return (
    <section className="flex items-start mt-24 md:mt-40 mb-12 md:mb-20 px-4 md:px-0">
      {/* Rotated label - hidden on mobile */}
      <div className="hidden md:flex h-40 pt-20 shrink-0">
        <h4 className="text-4xl -rotate-90 mr-20 font-semibold whitespace-nowrap">
          Reach Out
        </h4>
      </div>

      <div>
        {/* Mobile: show label inline */}
        <p className="md:hidden text-sm font-semibold tracking-widest uppercase text-[#E59C2B] mb-2">
          Reach Out
        </p>

        <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold leading-tight">
          Contact <span className="text-[#E59C2B]">Us.</span>
        </h1>

        <p className="max-w-3xl text-base sm:text-lg md:text-xl mt-4 leading-relaxed">
          Have questions about our curriculum, admissions, or campus life? We're
          here to help you navigate your journey with The Kalp Valley. Connect
          with our dedicated team today.
        </p>
      </div>
    </section>
  );
};

export default Hero;
