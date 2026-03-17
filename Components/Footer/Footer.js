import React from "react";
import { Instagram, Youtube } from "lucide-react";

const Footer = () => {
  const Links = [
    { name: "Contact Us", link: "/contact" },
    { name: "Admissions", link: "/admissions" },
    { name: "Curriculum", link: "/curriculum" },
    { name: "About Us", link: "/about" },
  ];

  const policy = [
    { name: "Terms and Conditions", link: "/termsandconditions" },
    { name: "Privacy Policy", link: "/privacy-policy" },
  ];

  const socials = [
    { icon: Instagram, link: "https://instagram.com" },
    { icon: Youtube, link: "https://youtube.com" },
  ];

  return (
    <footer className="w-full px-5 pt-12 md:pt-20 bg-[#D9B478]">
      {/* Big heading */}
      <div>
        <h1 className="text-5xl sm:text-7xl md:text-9xl text-center font-black leading-tight">
          The Kalp <br /> Valley School.
        </h1>
      </div>

      {/* Description */}
      <div className="flex items-center justify-center py-8 md:py-10">
        <p className="text-center max-w-3xl text-sm sm:text-base leading-relaxed px-2">
          Our CBSE-affiliated school in Bhopal is committed to nurturing young
          minds through quality education, strong values, and holistic
          development. With experienced educators, modern facilities, and a
          supportive learning environment, we strive to empower students with
          the knowledge, skills, and confidence needed to succeed in the future.
        </p>
      </div>

      {/* Links row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 md:gap-40 items-start justify-items-center pb-10">
        {/* Quick Links */}
        <div>
          <h4 className="text-xl md:text-2xl font-semibold text-center mb-4">
            Quick Links
          </h4>
          <ul className="flex flex-col items-center gap-2">
            {Links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.link}
                  className="hover:underline text-sm md:text-base"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="text-xl md:text-2xl font-semibold text-center mb-4">
            Policies
          </h4>
          <ul className="flex flex-col items-center gap-2">
            {policy.map((link) => (
              <li key={link.name}>
                <a
                  href={link.link}
                  className="hover:underline text-sm md:text-base"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h4 className="text-xl md:text-2xl font-semibold text-center mb-4">
            Socials
          </h4>
          <ul className="flex items-center justify-center gap-5">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <li key={social.link}>
                  <a
                    href={social.link}
                    className="hover:opacity-70 transition-opacity"
                  >
                    <Icon size={22} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-black/20 pt-4 pb-4">
        <p className="text-center text-xs sm:text-sm">
          © 2026 Kalp Valley School. All Rights Reserved. | CBSE Affiliated
          School in Bhopal, Madhya Pradesh.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
