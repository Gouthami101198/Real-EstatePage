import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function SectionHeading({ script, title, controls = false }) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        <div className="script -mb-3 text-[31px] leading-none text-[#d8bb7c]">{script}</div>
        <h2 className="serif text-[25px] font-normal text-[#16283d]">{title}</h2>
      </div>

      {controls && (
        <div className="flex gap-2">
          <button className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f5f3] text-[#87909a] transition hover:bg-[#eae9e4]">
            <ArrowLeft size={13} />
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-[#d8bb7c] text-white transition hover:bg-[#c5a565]">
            <ArrowRight size={13} />
          </button>
        </div>
      )}
    </div>
  );
}