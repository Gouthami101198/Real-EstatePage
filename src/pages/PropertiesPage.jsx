import React from "react";
import Properties from "../components/Properties";
import SearchBar from "../components/SearchBar";

export default function PropertiesPage() {
  return (
    <main className="pt-[72px]">
      <section className="bg-[#0b2038] py-20 text-center text-white">
        <div className="script text-[42px] text-[#d8bb7c]">Discover</div>
        <h1 className="serif text-5xl font-normal">Our Properties</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/60">
          Explore exceptional homes, villas, apartments and penthouses.
        </p>
      </section>
      <div className="py-8">
        <SearchBar />
      </div>
      <Properties />
    </main>
  );
}