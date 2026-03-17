import React from "react";

const FindUs = () => {
  return (
    <section className="w-full px-6 md:px-16 py-12 md:py-20 bg-[#f5f0e8]">
      <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 md:w-[20%] shrink-0 leading-tight">
          Find Us <br />
          <span className="text-[#E7974C]">Here</span>
        </h1>

        {/* Map */}
        <div className="w-full md:w-[80%] h-72 sm:h-96 md:h-[35em] rounded-xl overflow-hidden shadow-sm">
          <iframe
            title="Kalp Valley School Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.5!2d77.4126!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDE1JzM1LjYiTiA3N8KwMjQnNDUuNCJF!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default FindUs;
