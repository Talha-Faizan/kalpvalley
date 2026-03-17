const MeetFounder = () => {
  return (
    <section className="bg-white px-6 md:px-16 py-12 md:py-20">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-8">
        Meet Our <span className="text-[#E59C2B]">Founder</span> :
      </h2>

      <div className="flex flex-col md:flex-row gap-10 items-start">
        {/* Text */}
        <div className="md:w-2/3 flex flex-col gap-5">
          <p className="text-sm text-gray-600 leading-relaxed">
            Contrary to popular belief, Lorem Ipsum is not simply random text.
            It has roots in a piece of classical Latin literature from 45 BC,
            making it over 2000 years old. Richard McClintock, a Latin professor
            at Hampden-Sydney College in Virginia, looked up one of the more
            obscure Latin words, consectetur, from a Lorem Ipsum passage, and
            going through the cites of the word in classical literature. Lorem
            Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum
            et Malorum"
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Contrary to popular belief, Lorem Ipsum is not simply random text.
            It has roots in a piece of classical Latin literature from 45 BC,
            making it over 2000 years old. Richard McClintock, a Latin professor
            at Hampden-Sydney College in Virginia, looked up one of the more
            obscure Latin words, consectetur, from a Lorem Ipsum passage, and
            going through the cites of the word in classical literature. Lorem
            Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum
            et Malorum"
          </p>
        </div>

        {/* Founder illustration */}
        <div className="md:w-1/3 flex justify-center">
          <div className="w-52 h-64 bg-[#f5f0e8] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&q=80"
              alt="Founder"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetFounder;
