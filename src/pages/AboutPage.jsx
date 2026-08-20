import React from "react";
import About from "../components/About";
import Agents from "../components/Agents";

export default function AboutPage() {
  return (
    <main className="pt-[72px]">
      <section className="bg-[#0b2038] py-20 text-center text-white">
        <div className="script text-[42px] text-[#d8bb7c]">Discover</div>
        <h1 className="serif text-5xl font-normal">About Meneto</h1>
      </section>
      <About />
      <Agents />
    </main>
  );
}