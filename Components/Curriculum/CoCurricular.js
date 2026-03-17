const activities = [
  { title: "Competitive Sports", bg: "bg-orange-400" },
  { title: "Performing Arts", bg: "bg-[#c8b89a]" },
  { title: "Innovation Clubs", bg: "bg-gray-900" },
];

const CoCurricular = () => {
  return (
    <section className="bg-white px-6 md:px-16 py-12 md:py-20">
      <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-10">
        Co-Curricular <br /> Activities.
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {activities.map((a) => (
          <div key={a.title} className="rounded-2xl overflow-hidden">
            <div className={`${a.bg} h-44 w-full`} />
            <div className="pt-3">
              <h3 className="font-bold text-gray-900 text-sm">{a.title}</h3>
              <p className="text-xs text-gray-500 mt-1">Contrary to popular belief, Lorem Ipsum is not simply random text.</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoCurricular;