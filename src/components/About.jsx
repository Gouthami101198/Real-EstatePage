import React from "react";
import { Play, ExternalLink } from "lucide-react";

export default function About() {
  const videoUrl =
    "https://www.pexels.com/video/a-house-with-a-car-parked-in-front-of-it-19120253/";

  const handlePlay = () => {
    window.open(videoUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="about"
      className="section-shell py-20 sm:py-24 lg:py-28"
    >
      {/* About Heading */}
      <div className="mx-auto mb-12 max-w-[650px] text-center">

        <div className="script -mb-4 text-[40px] text-[#d8bb7c]">
          About Us
        </div>

        <h2 className="serif text-[29px] font-normal text-[#17283c] sm:text-[34px]">
          A home is where your story begins
        </h2>

        <p className="mx-auto mt-4 max-w-[560px] text-[10px] leading-[1.9] text-gray-500 sm:text-[11px]">
          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.
        </p>

        <button
          type="button"
          className="mt-6 rounded-md bg-[#d8bb7c] px-7 py-2.5 text-[9px] uppercase tracking-[.16em] text-white transition duration-300 hover:bg-[#c5a565] hover:shadow-lg"
        >
          View More
        </button>
      </div>

      {/* Video Preview */}
      <div className="group relative overflow-hidden rounded-[17px]">

        {/* Online property image */}
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90"
          alt="Luxury property"
          className="h-[270px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[390px] lg:h-[480px]"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#071b31]/20 transition duration-500 group-hover:bg-[#071b31]/30" />

        {/* PLAY BUTTON */}
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play property video"
          className="absolute left-1/2 top-1/2 grid h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[#10233a] shadow-[0_10px_40px_rgba(0,0,0,.25)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white active:scale-95"
        >
          <Play
            size={25}
            fill="currentColor"
            strokeWidth={1.5}
            className="ml-1"
          />
        </button>

        {/* Small label */}
        <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-black/30 px-4 py-2 text-[8px] uppercase tracking-[.15em] text-white backdrop-blur-md">
          <Play size={10} fill="currentColor" />
          Watch Property Video
        </div>

      </div>

      {/* Pexels link */}
      <div className="mt-4 flex justify-center">
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[9px] uppercase tracking-[.15em] text-gray-400 transition hover:text-[#d8bb7c]"
        >
          Watch on Pexels
          <ExternalLink size={11} />
        </a>
      </div>
    </section>
  );
}