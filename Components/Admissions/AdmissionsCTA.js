const AdmissionsCTA = () => {
  return (
    <section className="bg-[#f5f0e8] px-6 py-20 md:py-28 flex flex-col items-center text-center gap-6">
      <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-gray-900">
        Ready to Join Us?
      </h2>
      <p className="text-sm md:text-base text-gray-500 max-w-lg">
        Start your application today and take the first step towards excellence.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
        <button className="bg-[#C9956A] text-white text-xs font-bold tracking-widest uppercase px-10 py-4 hover:bg-[#b8845a] transition-colors">
          Apply Now
        </button>
        <button className="border border-gray-900 text-gray-900 text-xs font-bold tracking-widest uppercase px-10 py-4 hover:bg-gray-900 hover:text-white transition-colors">
          Contact Admissions
        </button>
      </div>
    </section>
  );
};

export default AdmissionsCTA;
