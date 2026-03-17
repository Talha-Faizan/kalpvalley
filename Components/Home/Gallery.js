import React from "react";

const images = [
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
  "https://images.unsplash.com/photo-1562516710-f70498bcd7b5?w=800&q=80",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
];

const Gallery = () => {
  return (
    <section className="w-full px-6 md:px-16 py-12 md:py-20 bg-[#f5f0e8]">
      {/* Heading */}
      <h1
        className="text-6xl sm:text-8xl md:text-9xl font-black text-center uppercase underline mb-12 md:mb-16 bg-clip-text text-transparent"
        style={{
          backgroundImage: "linear-gradient(to bottom, #E88E00, #ffffff)",
        }}
      >
        Gallery
      </h1>

      {/* Grid */}
      <div className="flex flex-col gap-2">
        {/* Row 1: 2/3 + 1/3 */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="w-full sm:w-2/3 h-56 sm:h-80 md:h-96">
            <img
              src={images[0]}
              alt="Gallery 1"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <div className="w-full sm:w-1/3 h-56 sm:h-80 md:h-96">
            <img
              src={images[1]}
              alt="Gallery 2"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Row 2: 1/3 + 2/3 */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="w-full sm:w-1/3 h-56 sm:h-80 md:h-96">
            <img
              src={images[2]}
              alt="Gallery 3"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <div className="w-full sm:w-2/3 h-56 sm:h-80 md:h-96">
            <img
              src={images[3]}
              alt="Gallery 4"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>
      </div>

      {/* Text block */}
      <div className="flex flex-col gap-4 pt-10 md:pt-14">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          Shaping Future Leaders Through Holistic Education
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
          At our CBSE-affiliated school in Bhopal, education extends far beyond
          the classroom. We believe that every child possesses unique talents
          and potential, and our goal is to nurture those abilities through a
          balanced combination of academics, creativity, and character
          development. Our learning environment encourages curiosity,
          innovation, and independent thinking. Students actively participate in
          a variety of activities including sports, cultural programs, science
          exhibitions, debates, and community initiatives that help build
          confidence and leadership skills.
        </p>
        <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
          With a dedicated team of experienced educators and a student-centered
          approach to teaching, we ensure that each learner receives the
          guidance and support they need to grow academically and personally.
          Our modern facilities, interactive teaching methods, and emphasis on
          values help students develop discipline, responsibility, and a passion
          for lifelong learning. By combining strong academic foundations with
          extracurricular excellence, our school prepares students not only for
          examinations but for the challenges and opportunities of the future.
        </p>
      </div>
    </section>
  );
};

export default Gallery;
