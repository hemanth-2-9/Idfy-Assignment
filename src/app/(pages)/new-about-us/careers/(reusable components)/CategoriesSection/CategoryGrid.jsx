import React from "react";
import CategoryCard from "./CategoryCard";
import { categoriesData } from "./categoriesData";

const CategoryGrid = () => {
  return (
    <section className="category-grid-section w-full max-w-[1440px] mx-auto px-5 md:px-10 lg:px-[145px] py-12 md:py-20 lg:py-[110px] flex flex-col gap-8 md:gap-[45px]">
      {/* 1. Header Title */}
      <div className="category-grid__header w-full flex justify-center md:justify-start">
        <h2 className="category-grid__title font-['Inter'] font-medium text-4xl md:text-[55px] lg:text-[65px] leading-tight lg:leading-[72px] text-center md:text-left text-foreground">
          Explore by Category
        </h2>
      </div>

      {/* 2. Grid Container */}
      <div className="category-grid__container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center md:justify-items-stretch">
        {categoriesData.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
