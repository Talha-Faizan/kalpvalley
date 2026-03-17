const EnrollmentJourney = () => {
  const steps = [
    {
      number: "01",
      title: "Application",
      description:
        "Submit your online application along with the required processing fee to begin the formal process.",
    },
    {
      number: "02",
      title: "Review",
      description:
        "Our admissions committee carefully reviews academic records and previous school reports.",
    },
    {
      number: "03",
      title: "Assessment",
      description:
        "Prospective students undergo an age-appropriate assessment and a personal interaction session.",
    },
    {
      number: "04",
      title: "Confirmation",
      description:
        "Final admission is offered based on performance and availability of seats in the respective grade.",
    },
  ];

  return (
    <section className="bg-[#f5f0e8] px-6 md:px-16 py-12">
      {/* Header */}
      <p className="text-[#E59C2B] text-xs font-semibold tracking-widest uppercase mb-1">
        Step-by-Step
      </p>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
        The Enrollment Journey
      </h2>

      {/* Steps grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step) => (
          <div
            key={step.number}
            className="bg-white rounded-xl p-6 flex flex-col gap-4"
          >
            <span className="text-4xl font-black text-gray-200">
              {step.number}
            </span>
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EnrollmentJourney;
