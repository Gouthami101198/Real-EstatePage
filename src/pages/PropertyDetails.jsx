import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BedDouble, Bath, Maximize2, MapPin } from "lucide-react";
import { properties } from "../data/siteData";

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties[Number(id)] || properties[0];

  return (
    <main className="bg-white pt-[72px]">
      <section className="section-shell py-8">
        <Link
          to="/properties"
          className="mb-5 inline-flex items-center gap-2 text-xs text-gray-500 hover:text-[#d8bb7c]"
        >
          <ArrowLeft size={14} /> Back to properties
        </Link>

        <div className="overflow-hidden rounded-2xl">
          <img
            src={property.image}
            alt={property.title}
            className="h-[320px] w-full object-cover sm:h-[480px] lg:h-[600px]"
          />
        </div>

        <div className="grid gap-10 py-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="script text-[38px] text-[#d8bb7c]">Property</div>
            <h1 className="serif text-4xl font-normal text-[#17283c]">
              {property.title}
            </h1>

            <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={15} /> {property.location}
            </p>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-gray-500">
              This exceptional residence combines refined architecture,
              beautiful interiors and generous living spaces. Designed for
              comfortable everyday living and unforgettable entertaining,
              this home offers a sophisticated lifestyle in a remarkable
              location.
            </p>

            <div className="mt-8 flex flex-wrap gap-8 border-y border-gray-100 py-6 text-sm text-gray-600">
              <span className="flex items-center gap-2"><BedDouble size={18} /> 3 Beds</span>
              <span className="flex items-center gap-2"><Bath size={18} /> 2 Baths</span>
              <span className="flex items-center gap-2"><Maximize2 size={17} /> 1,450 ft²</span>
            </div>
          </div>

          <aside className="h-fit rounded-2xl bg-[#f7f8fa] p-7">
            <p className="text-xs uppercase tracking-[.2em] text-gray-400">Price</p>
            <p className="serif mt-2 text-3xl text-[#17283c]">{property.price}</p>
            <button className="mt-7 w-full rounded-md bg-[#d8bb7c] py-3 text-xs uppercase tracking-[.15em] text-white hover:bg-[#c5a565]">
              Contact Agent
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}