const EligibilityAndDocuments = () => {
  const eligibility = [
    {
      tag: "K",
      title: "Kindergarten",
      description:
        "Child should be 3+ years old as of March 31st for the academic year of entry.",
    },
    {
      tag: "P",
      title: "Primary School",
      description:
        "Completion of previous grade from a recognized educational board with valid reports.",
    },
    {
      tag: "M",
      title: "Middle & Secondary",
      description:
        "Competitive academic record and successful completion of the school's entry assessment.",
    },
  ];

  const documents = [
    {
      type: "Birth Certificate",
      requirement: "Original for verification & self attested copy",
    },
    {
      type: "Academic Reports",
      requirement: "Past 2 years final progress reports",
    },
    {
      type: "Transfer Certificate",
      requirement: "Original TC from the previous school",
    },
    {
      type: "ID & Address Proof",
      requirement: "Aadhar Card of Student and Parents",
    },
  ];

  return (
    <section className="bg-[#f5f0e8] px-6 md:px-16 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left: Eligibility Criteria */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Eligibility Criteria
          </h2>
          <div className="flex flex-col gap-6">
            {eligibility.map((item) => (
              <div key={item.tag} className="flex items-start gap-4">
                <span className="text-xs font-black text-gray-400 w-4 shrink-0 mt-1">
                  {item.tag}
                </span>
                <div>
                  <h3 className="text-base font-bold text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Required Documents */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Required Documents
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left px-4 py-3 text-xs font-semibold tracking-widest uppercase">
                  Document Type
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold tracking-widest uppercase">
                  Requirement
                </th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc, index) => (
                <tr
                  key={doc.type}
                  className={index % 2 === 0 ? "bg-white" : "bg-[#f5f0e8]"}
                >
                  <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">
                    {doc.type}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{doc.requirement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default EligibilityAndDocuments;
