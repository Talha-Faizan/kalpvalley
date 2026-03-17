import React from "react";

const About = () => {
  return (
    <section className="flex flex-col md:flex-row w-full items-start justify-between px-6 md:px-16 py-12 md:py-20 gap-8 bg-[#f5f0e8]">
      {/* Left: sticky label */}
      <div className="w-full md:w-1/3 md:sticky md:top-24">
        <p className="text-[#E59C2B] text-xs font-semibold tracking-widest uppercase mb-2">
          Who We Are
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight">
          About <br className="hidden md:block" /> Us.
        </h2>
      </div>

      {/* Right: content */}
      <div className="w-full md:w-2/3">
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
          Located in the heart of Bhopal, our CBSE-affiliated school is
          dedicated to providing high-quality education that nurtures academic
          excellence, creativity, and strong moral values. Following the
          curriculum prescribed by the Central Board of Secondary Education
          (CBSE), the school focuses on conceptual learning, critical thinking,
          and the holistic development of every student.
        </p>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
          Our institution offers a supportive and inclusive learning environment
          where students are encouraged to explore their talents in academics,
          sports, arts, and co-curricular activities. The curriculum includes
          core subjects such as Mathematics, Science, Social Science, and
          Languages, while also promoting innovation through technology,
          computer education, and project-based learning.
        </p>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
          With modern classrooms, well-equipped laboratories, a rich library,
          and spacious playgrounds, the school aims to create a balanced
          educational experience that prepares students for future challenges
          and opportunities. Our experienced faculty members are committed to
          guiding students with personalized attention and inspiring them to
          become responsible, confident, and compassionate individuals. At our
          school, we believe that education goes beyond textbooks — we strive to
          build character, leadership, and lifelong learning skills so that our
          students can contribute positively to society and excel in an
          ever-changing world.
        </p>
      </div>
    </section>
  );
};

export default About;
