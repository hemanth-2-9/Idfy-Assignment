import React from "react";
import JobCard from "./JobCard";
//import "./latestJobCards.scss";
import { jobCardsData } from "./jobCardsData";

const LatestJobCards = () => {
  return (
    <section className="latest-jobs-section w-full max-w-[1440px] mx-auto flex flex-col gap-[45px] py-10 md:py-[110px] px-5 md:px-[145px]">
      {/* Section Header */}
      <div className="latest-jobs__header w-full max-w-[1150px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
        <h2 className="latest-jobs__heading font-['Inter'] font-medium text-4xl md:text-5xl lg:text-[65px] leading-tight lg:leading-[72px] text-center md:text-left text-foreground">
          Latest Jobs
        </h2>

        <button className="latest-jobs__button w-[195px] h-12 flex items-center justify-center gap-2.5 px-8 rounded-full bg-[#CE1010] text-white font-['Inter'] font-semibold text-lg leading-none transition-transform hover:scale-105">
          Browse all jobs
        </button>
      </div>

      {/* Grid Layout */}
      <div className="latest-jobs__grid w-full max-w-[1150px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {jobCardsData.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
};

export default LatestJobCards;
