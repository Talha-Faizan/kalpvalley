import React from "react";
import Nav from "@/Components/Nav/Nav";
import Hero from "@/Components/Contact/Hero";
import ContactInfo from "@/Components/Contact/ContactInfo";
import EnquiryForm from "@/Components/Contact/EnquiryForm";
import Footer from "@/Components/Footer/Footer";

const page = () => {
  return (
    <div>
      <Nav />
      <Hero />
      <ContactInfo />
      <EnquiryForm />
      <Footer />
    </div>
  );
};

export default page;
