import HeroSection from "@/Components/Curriculum/HeroSection";
import CurriculumIntro from "@/Components/Curriculum/CurriculumIntro";
import AcademicStages from "@/Components/Curriculum/AcademicStages";
import SubjectsOffered from "@/Components/Curriculum/SubjectsOffered";
import TeachingMethodology from "@/Components/Curriculum/TeachingMethodology";
import SkillsDevelopment from "@/Components/Curriculum/SkillsDevelopment";
import CoCurricular from "@/Components/Curriculum/CoCurricular";
import Nav from "@/Components/Nav/Nav";
import Footer from "@/Components/Footer/Footer";

export const metadata = {
  title: "Curriculum | The Kalp Valley School",
  description:
    "Explore our CBSE-affiliated curriculum designed to nurture curious minds, academic excellence, and holistic development at The Kalp Valley School, Bhopal.",
};

const CurriculumPage = () => {
  return (
    <main>
      <Nav />
      <HeroSection />
      <CurriculumIntro />
      <AcademicStages />
      <SubjectsOffered />
      <TeachingMethodology />
      <SkillsDevelopment />
      <CoCurricular />
      <Footer />
    </main>
  );
};

export default CurriculumPage;