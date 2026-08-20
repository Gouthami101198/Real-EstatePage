import React from "react";
import SectionHeading from "./SectionHeading";
import { cities } from "../data/siteData";
import { ArrowUpRight } from "lucide-react";

export default function Cities() {
  return (
    <section
      id="cities"
      className="section-shell pb-20 sm:pb-24"
    >
      {/* Heading */}
      <SectionHeading
        script="Explore"
        title="Cities"
        controls
      />

      {/* Cities Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">

        {cities.map((city, index) => (
          <article
            key={city.name}
            className="group relative h-[155px] overflow-hidden rounded-[13px] bg-[#0b2038] shadow-sm transition-all duration-700 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(15,35,58,.18)] sm:h-[200px]"
            style={{
              animation: "revealUp 0.8s ease both",
              animationDelay: `${index * 0.12}s`,
            }}
          >

            {/* Image */}
            <img
              src={city.image}
              alt={city.name}
              className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#061a30]/90 via-[#061a30]/20 to-transparent transition-all duration-700 group-hover:from-[#061a30]/95 group-hover:via-[#061a30]/35" />

            {/* Top Right Arrow */}
            <div className="absolute right-3 top-3 flex h-8 w-8 translate-y-[-8px] items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={14} />
            </div>

            {/* City Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4">

              <p className="mb-1 translate-y-3 text-[7px] uppercase tracking-[.18em] text-[#d8bb7c] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                Explore
              </p>

              <h3 className="serif translate-y-2 text-[18px] text-white transition-all duration-500 group-hover:translate-y-0 sm:text-[21px]">
                {city.name}
              </h3>

              <p className="mt-1 translate-y-2 text-[7px] text-white/60 opacity-80 transition-all duration-500 group-hover:translate-y-0">
                {city.country}
              </p>

            </div>

            {/* Bottom Line */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#d8bb7c] transition-all duration-700 group-hover:w-full" />

          </article>
        ))}

      </div>
    </section>
  );
}