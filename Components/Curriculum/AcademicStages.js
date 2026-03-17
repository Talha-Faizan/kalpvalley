const stages = [
  { title: "Early Years", bg: "bg-[#f5f0e8]", dark: false },
  { title: "Primary School", bg: "bg-[#4a7c5f]", dark: true },
  { title: "Middle School", bg: "bg-[#f5f0e8]", dark: false },
  { title: "Secondary School", bg: "bg-[#f5f0e8]", dark: false },
];

const AcademicStages = () => {
  return (
    <section className="bg-white px-6 md:px-16 py-12 md:py-20">
      <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-10">
        Academic <span className="text-[#E59C2B]">Stages</span> :
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stages.map((stage) => (
          <div
            key={stage.title}
            className={`${stage.bg} rounded-2xl overflow-hidden`}
          >
            <div className="h-40 bg-gray-200 w-full" />
            <div className="p-4">
              <h3
                className={`font-bold text-lg ${stage.dark ? "text-white" : "text-gray-900"}`}
              >
                {stage.title}
              </h3>
              <p
                className={`text-xs mt-1 leading-relaxed ${stage.dark ? "text-green-100" : "text-gray-500"}`}
              >
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AcademicStages;
