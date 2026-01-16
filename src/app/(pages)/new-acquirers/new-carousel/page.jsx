"use client";
import React from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import "./new.css";

const logos = [
  { id: 1, src: "/axis.png", alt: "Axis Bank" },
  { id: 2, src: "/img2.png", alt: "Partner 2" },
  { id: 3, src: "/img3.png", alt: "Partner 3" },
  { id: 4, src: "/img4.png", alt: "Partner 4" },
  { id: 5, src: "/img6.png", alt: "Partner 5" },
];

const InfiniteCarousel = () => {
  return (
    <section
      aria-label="Our Partners"
      className="mt-12 md:mt-20 min-w-xl max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full relative">
        <Marquee
          pauseOnHover
          autoFill
          gradient={false}
          speed={40}
          className="fade-mask py-4"
        >
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="mx-8 md:mx-12 flex items-center justify-center relative h-16 w-32 sm:w-40"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="(max-width: 768px) 100px, 160px"
                className="object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default InfiniteCarousel;
