import Nav from "@/Components/Nav/Nav";
import Footer from "@/Components/Footer/Footer";
import AboutHero from "@/Components/About/AboutHero";
import FacultyBanner from "@/Components/About/FacultyBanner";
import MeetFounder from "@/Components/About/MeetFounder";
import OurStory from "@/Components/About/OurStory";

export const metadata = {
  title: "About Us | The Kalp Valley School",
  description:
    "Learn about The Kalp Valley School — our story, our founder, and our mission to nurture future leaders in Bhopal, Madhya Pradesh.",
};

const AboutPage = () => {
  return (
    <main>
      <Nav />
      <AboutHero />
      <FacultyBanner />
      <MeetFounder />
      <OurStory />
      <Footer />
    </main>
  );
};

export default AboutPage;
