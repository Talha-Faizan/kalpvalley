const AdmissionsHero = () => {
  return (
    <section className="relative bg-[#f5f0e8] min-h-64 flex items-center px-10 md:px-24 py-20 overflow-hidden">
      {/* Vertical watermark text */}
      <span
        className="absolute left-4 bottom-0 text-[#e0d9cc] font-black tracking-widest text-xs writing-mode-vertical select-none pointer-events-none"
        style={{
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
          letterSpacing: "0.3em",
          fontSize: "0.75rem",
        }}
      >
        ADMISSIONS.
      </span>

      {/* Content */}
      <div className="ml-8 md:ml-16 max-w-xl">
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6">
          Admissions <span className="text-[#E59C2B]">.</span>
        </h1>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed">
          Joining The Kalp Valley is the first step towards a transformative
          educational journey. We seek curious minds, passionate hearts, and
          students who are ready to prepare for success in an ever-changing
          world.
        </p>
      </div>
    </section>
  );
};

export default AdmissionsHero;
