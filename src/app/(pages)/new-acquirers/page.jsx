"use client";
import React from "react";
//import Image from "next/image";
import InfiniteCarousel from "./new-carousel/page";
import CardComponent from "./new-card/page";
import ChangeCard from "./new-change-card/page";
// import TopButton from "./new-top-buttons/page";
import Values from "./new-values/page";
import NewSwiper from "./new-swiper/page";
import NewImages from "./new-images/page";
import Blog from "./new-blog/page";
import OptionSelector from "./new-top-buttons/page";
import Footer from "./new-footer/page";

const Newacquirers = () => {
  return (
    <div>
      <div
        aria-label="Merchant management hero section"
        className="text-center mt-20 md:mt-32 lg:mt-40 min-w-xl max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <p className="text-[#CE1010] mb-4 text-base sm:text-lg md:text-xl lg:text-2xl">
          // Payments / <span className="text-[#1C43B9]">Acquiring</span>
        </p>

        <p className="text-[#CE1010] mb-6 md:mb-8 text-sm sm:text-base md:text-lg lg:text-xl max-w-4xl mx-auto leading-relaxed">
          Merchant Management Suite fully compliant with Master Directions on
          Payment Aggregators 2025
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-3 md:mb-4 font-semibold leading-tight px-2">
          Onboard, Verify, and Grow Merchants
        </h1>

        <h2 className="text-[#1C43B9] text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 font-bold leading-tight px-2">
          Through Trust and Intelligence.
        </h2>

        <p className="text-xl sm:text-2xl md:text-3xl mb-8 md:mb-10 font-medium text-gray-800">
          One Platform, Zero Friction
        </p>

        <h3 className="text-lg sm:text-xl md:text-2xl text-[#CE1010] font-bold mb-6 md:mb-8">
          Which part of your merchant journey would you like to explore?
        </h3>

        <div className="mb-8 md:mb-10">
          <OptionSelector />
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
          <button
            className="w-full sm:w-auto text-[#CE1010] text-base sm:text-lg md:text-xl font-bold rounded-full px-6 sm:px-8 py-3 sm:py-4 shadow-md bg-white border-2 border-transparent transition-all duration-200 ease-out hover:bg-red-50 hover:scale-105 hover:shadow-lg hover:border-[#CE1010] active:scale-95"
            aria-label="Explore the platform features"
          >
            Explore Platform
          </button>

          <button
            className="w-full sm:w-auto text-white text-base sm:text-lg md:text-xl font-bold 
                     rounded-full px-6 sm:px-8 py-3 sm:py-4
                     bg-[#CE1010] shadow-md border-2 border-[#CE1010]
                     transition-all duration-200 ease-out
                     hover:bg-[#b00e0e] hover:scale-105 hover:shadow-lg
                     active:scale-95"
            aria-label="Schedule a product demonstration"
          >
            Book a Demo
          </button>
        </div>
      </div>

      <div className="mt-[100px] mb-30">
        <InfiniteCarousel />
      </div>
      <div className="flex justify-center text-center text-5xl min-w-xl max-w-6xl m-auto font-bold mt-20 mb-15">
        <h1>Payment Landscape Faces The Following Challenges Today</h1>
      </div>
      <div>
        <CardComponent />
      </div>
      <div className="flex flex-col items-center text-center w-full max-w-6xl mx-auto mt-30 mb-10 px-4 ">
        <h1 className="text-5xl font-bold mb-3">
          IDfy's Intelligent Merchant Management Suite
        </h1>
        <h1 className="text-3xl">
          Fully compliant with Master Directions on Payment Aggregators 2025
        </h1>
      </div>
      <div>
        <ChangeCard />
      </div>
      <div className="flex justify-center text-center m-auto text-5xl min-w-xl max-w-6xl font-bold mt-40 mb-20">
        <h1>Powering Digital Trust Across India's Payments Landscape</h1>
      </div>
      <div>
        <Values />
      </div>
      <div>
        <NewSwiper />
      </div>
      <div>
        <NewImages />
      </div>
      <div>
        <Blog />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Newacquirers;
