const TeachingMethodology = () => {
  const points = [
    "Inquiry-Based Learning Framework",
    "Interdisciplinary Projects",
    "Continuous Assessment & Feedback",
  ];

  return (
    <section className="bg-white px-6 md:px-16 py-12 md:py-20">
      <div className="flex flex-col md:flex-row gap-10 items-center">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Our Teaching Methodology
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            Contrary to popular belief, Lorem Ipsum is not simply random text.
            It has roots in a piece of classical Latin literature from 45 BC.
          </p>
          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm text-gray-700"
              >
                <span className="mt-1 w-2 h-2 rounded-full bg-[#E59C2B] shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:w-1/2 h-56 md:h-72 w-full bg-[#4a7c5f] rounded-2xl" />
      </div>
    </section>
  );
};

export default TeachingMethodology;
