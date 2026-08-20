import React from "react";
import { Link } from "react-router-dom";

export default function Questions() {
  return (
    <section className="bg-[#d8bb7c]">
      <div className="section-shell flex min-h-[100px] items-center justify-between gap-6 px-5 sm:min-h-[115px]">

        {/* Left Text */}
        <div>
          <p className="script -mb-2 text-[28px] text-white/90">
            Need Help?
          </p>

          <h2 className="serif text-[23px] font-normal text-white sm:text-[28px]">
            Do you have Questions?
          </h2>
        </div>

        {/* Contact Button */}
        <Link
          to="/contact"
          className="shrink-0 rounded-md bg-white px-7 py-3 text-[9px] font-medium text-[#8c7040] shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#f8f5ed] hover:shadow-md"
        >
          Contact Us
        </Link>

      </div>
    </section>
  );
}