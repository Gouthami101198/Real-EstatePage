import React from "react";

const columns = [
  {
    title: "About",
    links: ["About", "Careers", "Press", "Blog", "Contact"],
  },
  {
    title: "Company",
    links: ["Company", "Property News", "Terms of Use", "Privacy Policy"],
  },
  {
    title: "Explore",
    links: ["Apartments", "Villas", "Penthouse", "Townhouse", "Cities"],
  },
  {
    title: "Help",
    links: ["Contact", "FAQ", "Support", "Guides"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b2038] py-10 text-white">
      <div className="section-shell">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <a href="#" className="text-[24px] font-semibold tracking-[-.08em]">
              MENETO<span className="text-[#d8bb7c]">.</span>
            </a>
            <p className="mt-3 max-w-[190px] text-[8px] leading-[1.8] text-white/45">
              Discover exceptional homes and timeless spaces in the world's
              most desirable destinations.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-3 text-[8px] font-semibold uppercase tracking-[.16em] text-white">
                {column.title}
              </h3>
              <div className="flex flex-col gap-2">
                {column.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-[7px] text-white/45 transition hover:text-[#d8bb7c]"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-white/10 pt-5 text-[6px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© Copyright 2026, All Rights Reserved</p>
          <p>Privacy Policy · Terms & Conditions</p>
        </div>
      </div>
    </footer>
  );
}