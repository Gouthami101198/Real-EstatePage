import React from "react";
import SectionHeading from "./SectionHeading";
import { agents } from "../data/siteData";

export default function Agents() {
  return (
    <section id="agents" className="section-shell pb-20 sm:pb-24">
      <SectionHeading script="Explore" title="Our Agents" />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {agents.map((agent) => (
          <article key={agent.name} className="relative h-[190px] overflow-hidden rounded-[12px] bg-[#0b2038] sm:h-[235px]">
            <img src={agent.image} alt={agent.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b31]/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 bg-[#0b2038]/95 px-3 py-2.5 text-white">
              <h3 className="serif text-[13px]">{agent.name}</h3>
              <p className="text-[6px] text-white/60">{agent.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}