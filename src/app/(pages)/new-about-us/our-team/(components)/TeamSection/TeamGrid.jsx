import React from "react";
import TeamCard from "./TeamCard";
import InfoCard from "./InfoCards"; 
import { teamMembers, infoCardsData } from "./teamData";

function TeamGrid() {
  return (
    <section className="team-grid-section w-full max-w-[1440px] mx-auto flex flex-col gap-8 md:gap-[45px] py-12 md:py-20 lg:py-[110px] px-5 md:px-10 lg:px-[145px]">
      {/* Team Members Grid */}
      
      <div className="team-grid__members grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {teamMembers.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>

      {/* Info Cards */}
      <div className="team-grid__info-cards grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 w-full">
        {infoCardsData.map((info, index) => (
          <InfoCard
            key={index}
            title={info.title}
            buttonText={info.buttonText}
            link={info.link}
            bgImage={info.bgImage}
          />
        ))}
      </div>
    </section>
  );
}

export default TeamGrid;
