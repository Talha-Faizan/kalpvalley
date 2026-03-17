const FacultyBanner = () => {
  return (
    <section className="bg-white px-6 md:px-16 py-12 md:py-16">
      <p className="text-[#E59C2B] text-xs font-semibold tracking-widest uppercase mb-3">
        We are Kalp Valley Faculty
      </p>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight md:w-1/2">
          We Don't Just Teach Subjects — <br className="hidden md:block" />
          We Prepare Students for Success.
        </h2>
        <p className="text-sm text-gray-500 leading-relaxed md:w-1/2">
          Contrary to popular belief, Lorem Ipsum is not simply random text. It
          has roots in a piece of classical Latin literature from 45 BC. Richard
          McClintock, a Latin professor at Hampden-Sydney College in Virginia,
          looked up one of the more obscure Latin words.
        </p>
      </div>

      {/* Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
        <div className="h-64 md:h-80 bg-[#c8e6c9] rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?w=800&q=80"
            alt="Students running"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="h-64 md:h-80 bg-[#f5f0e8] rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
            alt="Student studying"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default FacultyBanner;
