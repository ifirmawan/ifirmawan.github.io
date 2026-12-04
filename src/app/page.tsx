import React from "react";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Services />
      <Testimonials />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
