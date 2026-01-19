import React from "react";
import ImageSection from "./components/imageSection";
import StorySection from "./components/storySection";
import FAQSection from "./components/faq";
import Contact from "@/components/Contact";
import ContactSection from "./components/contact-section";

const Aboutus = () => {
  return (
    <div className="bg-[var(--bg-primary)]">
      <StorySection />

      <ImageSection />
      <ContactSection />
      <FAQSection />
    </div>
  );
};

export default Aboutus;
