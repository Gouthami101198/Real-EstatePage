import React from "react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../data/siteData";

export default function Testimonials() {
  return (
    <section className="bg-[#f7f9fc] py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeading script="Explore" title="Our Testimonials" controls />

        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-[12px] bg-white p-4 shadow-sm">
              <div className="mb-3 flex gap-0.5 text-[8px] text-[#d8a43c]">★★★★★</div>
              <p className="min-h-[82px] text-[8px] leading-[1.8] text-gray-500">
                “{item.text}”
              </p>
              <div className="mt-4 flex items-center gap-2">
                <img src={item.avatar} alt={item.name} className="h-7 w-7 rounded-full object-cover" />
                <div>
                  <p className="text-[7px] font-semibold text-[#17283c]">{item.name}</p>
                  <p className="text-[6px] text-gray-400">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}