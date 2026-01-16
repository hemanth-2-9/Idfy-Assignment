import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TeamCard = ({ member }) => {
  return (
    <div className="relative w-full max-w-[370px] h-[400px] md:h-[500px] rounded-2xl overflow-hidden group cursor-pointer mx-auto">
      {/* 1. Background Image */}

      <img
        src={member.image}
        alt={member.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* 2. Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-90"></div>

      {/* 3. Content */}
      <div className="absolute bottom-0 left-0 p-5 md:p-6 w-full flex items-end justify-between gap-4">
        {/* Text Info */}
        <div className="flex flex-col gap-1">
          <h3 className="font-['Inter'] font-semibold text-white text-[22px] md:text-[26px] leading-tight tracking-normal">
            {member.name}
          </h3>

          <p className="font-['Inter'] font-medium text-white/90 text-base md:text-[20px] leading-snug tracking-normal">
            {member.hashtag}
          </p>
        </div>

        {/* Blue Action Button */}
        <Link href={member.link || "#"}>
          <div className="w-10 h-10 rounded-full bg-[#1C43B9] flex items-center justify-center shrink-0 transition-transform group-hover:rotate-45">
            <ArrowUpRight className="w-5 h-5 text-white" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default TeamCard;
