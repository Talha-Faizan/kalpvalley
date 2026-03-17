// InquiryForm.jsx

export default function InquiryForm() {
  return (
    <div className="bg-[#f5f0e8] px-6 py-12">
      <div className=" mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left: Form */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-[#e8a020] text-xs font-semibold tracking-widest uppercase mb-2">
              Inquiry Form
            </p>
            <h2 className="text-3xl font-extrabold text-gray-900 leading-tight">
              Send us a message
            </h2>
            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              Fill out the form below and our admissions office will get back to
              you within 24-48 hours.
            </p>
          </div>

          {/* First + Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-700 tracking-wider uppercase">
                First Name
              </label>
              <input
                type="text"
                placeholder="John"
                className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e8a020]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-700 tracking-wider uppercase">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Doe"
                className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e8a020]"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-700 tracking-wider uppercase">
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@example.com"
              className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e8a020]"
            />
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-700 tracking-wider uppercase">
              Subject
            </label>
            <select className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#e8a020] appearance-auto">
              <option>General Inquiry</option>
              <option>Admissions</option>
              <option>Financial Aid</option>
              <option>Other</option>
            </select>
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-700 tracking-wider uppercase">
              Your Message
            </label>
            <textarea
              rows={5}
              placeholder="How can we help you?"
              className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e8a020] resize-none"
            />
          </div>

          <button className="w-fit bg-gray-900 text-white text-sm font-bold tracking-widest uppercase px-6 py-3 rounded-md hover:bg-gray-700 transition-colors">
            Send Message
          </button>
        </div>

        {/* Right: Image + Badge */}
        <div className="relative hidden md:block">
          <div className="grid grid-cols-2 gap-2 rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1562516710-f70498bcd7b5?w=400&q=80"
              alt="Campus top"
              className="w-full h-40 object-cover rounded-tl-2xl"
            />
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80"
              alt="Campus top right"
              className="w-full h-40 object-cover rounded-tr-2xl"
            />
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80"
              alt="Campus path"
              className="col-span-2 w-full h-56 object-cover rounded-b-2xl"
            />
          </div>

          {/* Shape Your Future badge */}
          <div className="absolute bottom-6 right-0 bg-[#e8a020] text-white font-extrabold italic text-xl px-6 py-4 rounded-xl shadow-lg leading-snug">
            Shape Your
            <br />
            Future.
          </div>
        </div>
      </div>
    </div>
  );
}
