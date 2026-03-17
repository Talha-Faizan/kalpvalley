const CurriculumIntro = () => {
  return (
    <section className="bg-[#4a7c5f] px-6 md:px-16 py-16 md:py-24">
      <div className="flex flex-col md:flex-row gap-10 items-center">
        {/* Left text */}
        <div className="md:w-1/2">
          <p className="text-[#c8e6c9] text-xs font-semibold tracking-widest uppercase mb-3">
            Educational Excellence
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
            Nurturing Minds for the Future.
          </h2>
          <p className="text-sm text-green-100 leading-relaxed">
            Our curriculum is designed to challenge students while providing the
            support they need to succeed. We combine rigorous academic content
            with creative exploration to ensure our students are prepared for
            the global stage.
          </p>
        </div>

        {/* Right: book/tablet mockup */}
        <div className="md:w-1/2 flex items-center justify-center">
          <div className="bg-[#f5f0e8] rounded-2xl p-8 w-64 shadow-xl flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-[#4a7c5f] rounded-full flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <p className="text-xs font-bold text-gray-700 tracking-widest uppercase text-center">
              Curriculum Overview
            </p>
            <div className="w-full flex flex-col gap-2 mt-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-[#4a7c5f]" />
                  <div className="h-2 bg-gray-300 rounded flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurriculumIntro;
