import React from "react";
import { ArrowDown, Play } from "lucide-react";

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="group relative min-h-[600px] overflow-hidden bg-[#071b31] lg:min-h-[700px]">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2200&q=90"
        alt="Luxury modern villa"
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061a30]/95 via-[#071b31]/60 to-[#071b31]/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#061a30]/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[600px] max-w-[1180px] items-end px-6 pb-24 sm:px-8 lg:min-h-[700px] lg:pb-32">

        <div className="max-w-[650px] text-white">

          {/* Script */}
          <div
            className="script reveal-up mb-[-6px] text-[35px] leading-none text-[#d8bb7c] sm:text-[45px] lg:text-[52px]"
            style={{ animationDelay: "0.2s" }}
          >
            Signature Homes
          </div>

          {/* Main Heading */}
          <h1
            className="serif reveal-up text-[35px] font-normal leading-[.95] tracking-[-.035em] sm:text-[52px] lg:text-[70px]"
            style={{ animationDelay: "0.4s" }}
          >
            All homes are for a lifetime.
            <br />

            <span className="text-white/95">
              This one is once in a lifetime.
            </span>
          </h1>

          

        </div>
      </div>

    

      {/* Side Number */}
      <div className="absolute bottom-8 left-8 z-20 hidden flex-col items-center gap-3 text-white/60 lg:flex">

        <span className="h-10 w-px bg-white/30" />

        <span className="text-[9px] tracking-[.2em]">
          01
        </span>

        <span className="h-10 w-px bg-white/30" />

      </div>

      {/* Right Side Decoration */}
      <div className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 lg:block">

        <div className="flex flex-col items-center gap-3 text-white/40">

          <span className="h-16 w-px bg-white/20" />

          <span className="text-[8px] uppercase tracking-[.3em] [writing-mode:vertical-rl]">
            Luxury Real Estate
          </span>

          <span className="h-16 w-px bg-white/20" />

        </div>

      </div>

    </section>
  );
}