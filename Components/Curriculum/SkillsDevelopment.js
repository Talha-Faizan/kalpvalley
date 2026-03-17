const skills = [
  { title: "Critical Thinking", desc: "Contrary to popular belief, Lorem Ipsum is not simply random text." },
  { title: "Digital Literacy", desc: "Contrary to popular belief, Lorem Ipsum is not simply random text." },
  { title: "Emotional Intelligence", desc: "Contrary to popular belief, Lorem Ipsum is not simply random text." },
  { title: "Global Stewardship", desc: "Contrary to popular belief, Lorem Ipsum is not simply random text." },
];

const SkillsDevelopment = () => {
  return (
    <section className="bg-[#2d2d2d] px-6 md:px-16 py-12 md:py-20 relative overflow-hidden">
      <p className="text-[#E59C2B] text-xs font-semibold tracking-widest uppercase mb-2">
        Skills Development
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
        {skills.map((skill) => (
          <div key={skill.title}>
            <h3 className="text-white font-bold text-sm mb-1">{skill.title}</h3>
            <p className="text-gray-400 text-xs leading-relaxed">{skill.desc}</p>
          </div>
        ))}
      </div>
      {/* Watermark */}
      <p className="absolute bottom-4 right-6 text-6xl md:text-8xl font-black text-white/5 select-none pointer-events-none uppercase">
        SKILLS
      </p>
    </section>
  );
};

export default SkillsDevelopment;