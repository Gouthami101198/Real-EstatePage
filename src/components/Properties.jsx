import React from "react";
import SectionHeading from "./SectionHeading";
import PropertyCard from "./PropertyCard";
import { properties } from "../data/siteData";

export default function Properties() {
  return (
    <section id="properties" className="section-shell pb-20 sm:pb-24">
      <SectionHeading script="Explore" title="Latest Property" controls />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={`${property.title}-${property.location}`} property={property} />
        ))}
      </div>
    </section>
  );
}