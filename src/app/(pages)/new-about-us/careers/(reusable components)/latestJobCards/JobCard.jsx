import React from "react";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
//import "./JobCard.scss";

const JobCard = ({ job, className = "" }) => {
  return (
    <div
      className={`job-card w-full max-w-[370px] h-full min-h-[266px] flex flex-col gap-4 md:gap-5 p-4 md:p-5 rounded-[15px] border border-gray-200 bg-white transition-shadow hover:shadow-lg ${className}`}
    >
      {/* Category Tag */}
      <span className="job-card__tag w-[105px] h-[38px] flex items-center justify-center gap-2.5 px-2.5 py-2 rounded-md bg-[#1C43B91A] text-[#1C43B9] font-['Inter'] font-semibold text-sm md:text-[15px] leading-[22px]">
        {job.category}
      </span>

      {/* Header Info */}
      <div className="job-card__header flex flex-col gap-3 md:gap-[18px] grow">
        {/* Title */}
        <h3 className="job-card__title font-['Inter'] font-semibold text-[22px] lg:text-[26px] leading-tight text-foreground">
          {job.title}
        </h3>

        {/* Meta Data */}
        <div className="job-card__meta w-full flex flex-wrap justify-between items-center gap-y-2 text-foreground">
          {/* Location */}
          <div className="job-card__meta-item flex items-center gap-1.5 md:gap-2">
            <MapPin className="w-4 h-5 md:w-[18px] md:h-[22px] text-[#CE1010]" />
            <span className="font-['Inter'] text-base md:text-xl align-middle text-foreground whitespace-nowrap">
              {job.location}
            </span>
          </div>

          {/* Time */}
          <div className="job-card__meta-item flex items-center gap-1.5 md:gap-2">
            <Clock className="w-4 h-5 md:w-[18px] md:h-[22px] text-[#CE1010]" />
            <span className="font-['Inter'] text-base md:text-xl align-middle text-foreground whitespace-nowrap">
              {job.type}
            </span>
          </div>
        </div>
      </div>

      {/* Apply Link */}
      <Link
        href={job.link || "#"}
        className="job-card__link w-full h-10 flex items-center gap-4 border-t border-gray-200 text-[#1C43B9] pt-4 mt-auto"
      >
        <span className="font-medium text-sm md:text-base">Apply now</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};

export default JobCard;
