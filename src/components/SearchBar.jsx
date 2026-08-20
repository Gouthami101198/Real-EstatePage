import React, { useState } from "react";
import { MapPin, DollarSign, Building2, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (price) {
      params.set("price", price);
    }

    if (type) {
      params.set("type", type);
    }

    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative z-20 -mt-1 px-4">

      <form
        onSubmit={handleSearch}
        className="mx-auto flex max-w-[1040px] flex-col gap-3 rounded-[18px] bg-white p-4 shadow-[0_15px_50px_rgba(15,35,58,.10)] sm:grid sm:grid-cols-[1fr_1fr_1fr_auto] sm:gap-0 sm:p-2"
      >

        {/* Location */}
        <div className="flex items-center gap-3 px-3 py-2 sm:border-r sm:border-[#edf0f3] sm:px-5">

          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f5f6f7] text-[#0b2038]">
            <MapPin size={14} strokeWidth={1.6} />
          </span>

          <div className="min-w-0 flex-1">

            <label className="block text-[9px] font-bold text-[#10233a]">
              Location
            </label>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="New York"
              className="w-full bg-transparent text-[8px] text-gray-500 outline-none placeholder:text-gray-400"
            />

          </div>

        </div>

        {/* Price */}
        <div className="flex items-center gap-3 px-3 py-2 sm:border-r sm:border-[#edf0f3] sm:px-5">

          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f5f6f7] text-[#0b2038]">
            <DollarSign size={14} strokeWidth={1.6} />
          </span>

          <div className="min-w-0 flex-1">

            <label className="block text-[9px] font-semibold text-[#10233a]">
              Price
            </label>

            <select
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-[8px] text-gray-500 outline-none"
            >
              <option value="">Any Price</option>
              <option value="under-2m">Under $2M</option>
              <option value="2m-3m">$2M - $3M</option>
              <option value="3m-5m">$3M - $5M</option>
              <option value="over-5m">Over $5M</option>
            </select>

          </div>

        </div>

        {/* Property Type */}
        <div className="flex items-center gap-3 px-3 py-2 sm:px-5">

          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f5f6f7] text-[#0b2038]">
            <Building2 size={14} strokeWidth={1.6} />
          </span>

          <div className="min-w-0 flex-1">

            <label className="block text-[9px] font-semibold text-[#10233a]">
              Type of Property
            </label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-[8px] text-gray-500 outline-none"
            >
              <option value="">All Types</option>
              <option value="Villa">Villa</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Townhouse">Townhouse</option>
            </select>

          </div>

        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#d8bb7c] px-6 text-[10px] font-medium text-white transition duration-300 hover:bg-[#c5a565] hover:shadow-lg active:scale-95 sm:my-1 sm:h-auto"
        >
          <Search size={13} />
          Search
        </button>

      </form>

    </section>
  );
}