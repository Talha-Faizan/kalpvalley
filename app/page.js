import Nav from "@/Components/Nav/Nav";
import Hero from "@/Components/Home/Hero";
import About from "@/Components/Home/About";
import Gallery from "@/Components/Home/Gallery";
import FindUs from "@/Components/Home/FindUs";
import Footer from "@/Components/Footer/Footer";
const page = () => {
  return (
    <div>
      <Nav />
      <Hero />
      <About />
      <Gallery />
      <FindUs />
      <Footer />
    </div>
  );
};

export default page;
