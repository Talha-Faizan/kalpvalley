// ContactInfo.jsx

export default function ContactInfo() {
  const cards = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      title: "Phone",
      subtitle: "Monday to Friday from 8am to 5pm.",
      value: "+1 (234) 567-890",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Email",
      subtitle: "Our friendly team is here to help.",
      value: "hello@kalpvalley.edu",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      title: "Office",
      subtitle: "Come say hello at our campus.",
      value: "123 Valley Road, Green Hills, ST 45678",
    },
  ];

  return (
    <div className="bg-[#f5f0e8] px-6 py-10">
      <div className="mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl p-6 flex flex-col gap-3 shadow-sm"
          >
            <div className="w-10 h-10 rounded-full bg-[#e8a020] flex items-center justify-center">
              {card.icon}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">
                {card.title}
              </h3>
              <p className="text-gray-500 text-sm mt-0.5">{card.subtitle}</p>
            </div>
            <p className="font-semibold text-gray-900 text-sm">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
