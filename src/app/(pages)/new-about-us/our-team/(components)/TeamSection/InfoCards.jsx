import React from "react";
import Link from "next/link";
import Image from "next/image";

const InfoCard = ({ title, buttonText, link, bgImage }) => {
  return (
    <div className="info-card relative w-full max-w-[565px] h-auto md:h-[203px] flex flex-col justify-center items-start gap-6 p-5 rounded-[15px] border border-gray-200 bg-[#F5F8FF] overflow-hidden group">
      {/* Background Image */}
      <div className="info-card__background absolute right-0 bottom-0 w-[180px] h-[180px] opacity-100 pointer-events-none z-0">
        {bgImage && (
          <Image
            src={bgImage}
            alt="Background"
            fill
            className="object-contain opacity-80"
            style={{ objectPosition: "right bottom" }}
          />
        )}
      </div>

      {/* Title */}
      <h3 className="info-card__title relative z-10 font-['Inter'] font-normal text-[32px] md:text-[40px] leading-tight md:leading-[55px] tracking-[-0.03em] text-[#1C43B9] text-left">
        {title}
      </h3>

      {/* Action Button */}
      <Link
        href={link}
        className="info-card__btn relative z-10 inline-block px-6 py-2.5 bg-[#CE1010] text-white rounded-full font-semibold text-sm hover:bg-[#a00c0c] transition-colors"
      >
        {buttonText}
      </Link>
    </div>
  );
};

export default InfoCard;
