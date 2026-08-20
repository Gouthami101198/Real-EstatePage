import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import About from "../components/About";
import Cities from "../components/Cities";
import Properties from "../components/Properties";
import Agents from "../components/Agents";
import Testimonials from "../components/Testimonials";
import Questions from "../components/Questions";

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <>
      <div data-aos="fade-up">
        <Hero />
      </div>

      <div data-aos="zoom-in">
        <SearchBar />
      </div>

      <div data-aos="fade-right">
        <About />
      </div>

      <div data-aos="fade-up">
        <Cities />
      </div>

      <div data-aos="fade-left">
        <Properties />
      </div>

      <div data-aos="zoom-in-up">
        <Agents />
      </div>

      <div data-aos="fade-up">
        <Testimonials />
      </div>

      <div data-aos="flip-up">
        <Questions />
      </div>
    </>
  );
}