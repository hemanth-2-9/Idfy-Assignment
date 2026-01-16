import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
//import "./CategoryCard.scss";

const CategoryCard = ({ category, className = "" }) => {
  return (
    <div
      className={`category-card w-full max-w-[370px] h-full min-h-[357px] flex flex-col gap-5 p-5 rounded-[15px] border border-gray-200 bg-white transition-shadow hover:shadow-lg ${className}`}
    >
      {/* Image Section */}
      <div className="category-card__image-container w-full h-[180px] rounded-lg overflow-hidden">
        <img
          src={category.image}
          alt={category.title}
          className="category-card__image w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-105"
        />
      </div>

      {/* Content Section */}
      <div className="category-card__content flex flex-col gap-4 grow">
        {/* Title & Count */}
        <div className="category-card__header flex flex-col gap-2">
          {/* Title */}
          <h3 className="category-card__title font-['Inter'] font-semibold text-[22px] lg:text-[26px] leading-tight text-foreground">
            {category.title}
          </h3>

          {/* Roles Open */}
          <p className="category-card__subtitle font-['Inter'] font-normal text-base lg:text-[20px] leading-snug text-gray-600">
            Roles open : {category.rolesOpen}
          </p>
        </div>

        {/* Separator Line */}
        <div className="w-full h-px bg-gray-100 mt-auto"></div>

        {/* Link */}
        <Link
          href={category.link}
          className="category-card__link flex items-center gap-2 text-[#1C43B9] font-['Inter'] font-semibold text-[16px] leading-5 group"
        >
          <span>See Jobs</span>

          <ArrowRight className="w-6 h-6 " />
        </Link>
      </div>
    </div>
  );
};

export default CategoryCard;
