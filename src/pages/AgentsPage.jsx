import React from "react";
import Agents from "../components/Agents";

export default function AgentsPage() {
  return (
    <main className="pt-[72px]">
      <section className="bg-[#0b2038] py-20 text-center text-white">
        <div className="script text-[42px] text-[#d8bb7c]">Meet</div>
        <h1 className="serif text-5xl font-normal">Our Agents</h1>
      </section>
      <Agents />
    </main>
  );
}