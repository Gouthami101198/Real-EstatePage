import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Share2,
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
} from "lucide-react";

export default function PropertyCard({ property }) {
  return (
    <article className="group overflow-hidden rounded-[15px] bg-white shadow-[0_8px_30px_rgba(15,35,58,.07)] ring-1 ring-black/[0.03] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(15,35,58,.13)]">

      {/* Image */}
      <div className="relative h-[220px] overflow-hidden">

        <Link to={`/properties/${property.index}`}>
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </Link>

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071b31]/50 via-transparent to-transparent opacity-60" />

        {/* Property Type */}
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white/90 px-3 py-1.5 text-[8px] font-medium uppercase tracking-[.12em] text-[#17283c] shadow-sm backdrop-blur-sm">
            {property.type}
          </span>
        </div>

        {/* Wishlist / Share */}
        <div className="absolute right-4 top-4 flex gap-2">

          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className="grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[#17283c] shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-[#d8bb7c] hover:text-white"
            aria-label="Add to wishlist"
          >
            <Heart size={13} strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className="grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[#17283c] shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-[#d8bb7c] hover:text-white"
            aria-label="Share property"
          >
            <Share2 size={12} strokeWidth={1.6} />
          </button>

        </div>

        {/* View Property */}
        <Link
          to={`/properties/${property.index}`}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 rounded-full bg-white px-5 py-2 text-[8px] uppercase tracking-[.15em] text-[#17283c] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#d8bb7c] hover:text-white"
        >
          View Property
        </Link>

      </div>

      {/* Content */}
      <div className="p-5">

        {/* Title */}
        <Link to={`/properties/${property.index}`}>
          <h3 className="serif text-[20px] font-semibold leading-tight text-[#17283c] transition-colors duration-300 hover:text-[#b09258]">
            {property.title}
          </h3>
        </Link>

        {/* Location */}
        <p className="mt-2 flex items-center gap-1.5 text-[8px] text-gray-400">
          <MapPin size={11} />
          {property.location}
        </p>

        {/* Price */}
        <p className="mt-4 text-[15px] font-semibold text-[#17283c]">
          {property.price}
        </p>

        {/* Description */}
        <p className="mt-3 line-clamp-2 text-[8px] leading-[1.8] text-gray-400">
          Beautifully designed living spaces with refined finishes,
          generous natural light and a peaceful setting.
        </p>

        {/* Features */}
        <div className="mt-5 flex items-center gap-4 border-b border-gray-100 pb-4 text-[8px] text-gray-500">

          <span className="flex items-center gap-1.5">
            <BedDouble size={13} />
            3 Beds
          </span>

          <span className="flex items-center gap-1.5">
            <Bath size={13} />
            2 Baths
          </span>

          <span className="flex items-center gap-1.5">
            <Maximize2 size={12} />
            1,450 ft²
          </span>

        </div>

        {/* Agent */}
        <div className="mt-4 flex items-center justify-between">

          <div className="flex items-center gap-2.5">

            <img
              src={property.avatar}
              alt={property.agent}
              className="h-8 w-8 rounded-full object-cover ring-2 ring-white"
            />

            <div>
              <p className="text-[8px] font-semibold text-[#17283c]">
                {property.agent}
              </p>

              <p className="mt-0.5 text-[7px] text-gray-400">
                Real Estate Agent
              </p>
            </div>

          </div>

          {/* Details */}
          <Link
            to={`/properties/${property.index}`}
            className="text-[8px] font-medium uppercase tracking-[.1em] text-[#b09258] transition hover:text-[#17283c]"
          >
            Details →
          </Link>

        </div>

      </div>

    </article>
  );
}