import {
  Calculator,
  BookOpen,
  Globe,
  Beaker,
  Monitor,
  Palette,
} from "lucide-react";

const subjects = [
  { label: "Science", icon: Beaker },
  { label: "Languages", icon: BookOpen },
  { label: "Mathematics", icon: Calculator },
  { label: "History", icon: Globe },
  { label: "Performing Arts", icon: Palette },
  { label: "Fine Arts", icon: Palette },
];

const SubjectsOffered = () => {
  return (
    <section className="bg-white px-6 md:px-16 py-12 md:py-20">
      <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-10">
        Subjects Offered
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
        {subjects.map(({ label, icon: Icon }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-[#f5f0e8] flex items-center justify-center">
              <Icon size={20} className="text-[#4a7c5f]" />
            </div>
            <span className="text-xs text-gray-600 text-center font-medium">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SubjectsOffered;
