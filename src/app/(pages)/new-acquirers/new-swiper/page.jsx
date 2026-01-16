"use client";
import Image from "next/image";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

function NewSwiper() {
  const swiperRef = useRef(null);

  return (
    <main className="px-10 min-w-xl md:px-6 lg:px-20 max-w-7xl mx-auto py-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-10">
        <h1 className="text-3xl md:text-5xl font-bold text-black text-center md:text-left">
          Voice Of The Customers & Awards
        </h1>
        <div className="flex gap-4">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="w-[70px] h-[70px] border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors text-2xl pb-1"
            aria-label="Previous"
          >
            ←
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="w-[70px] h-[70px] bg-[#CE1010] text-white rounded-full flex items-center justify-center hover:bg-[#b00e0e] transition-colors text-2xl pb-1"
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>

      <section className="mt-12">
        <Swiper
          modules={[Navigation]}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={20}
          slidesPerView={1}
          
          loop={true}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_2fr_1fr] gap-5">
              <div className="bg-[#B1C7D7] rounded-xl p-5 h-auto flex flex-col justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src="/new-assets/Profile-1.png"
                    alt="user"
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <p className="text-white text-xl">
                    Abhinav Puneeth <br /> Polishetty, Director
                  </p>
                </div>
                <Image src="/new-assets/yubi.png" alt="yubi" width={50} height={50} />
              </div>

              <div className="bg-[#CE1010] rounded-xl p-6 h-auto min-h-[300px] md:col-span-2 lg:col-span-1 flex flex-col justify-between">
                <p className="text-white text-xl md:text-4xl font-light">
                  The checks and <br /> verifications built in IDfy’s help us
                  identify and prevent fraud at source to a large <br /> extent.
                </p>
                <div className="flex items-center gap-5 mt-4">
                  <Image
                    src="/new-assets/Profile-3.png"
                    alt="patil"
                    width={100}
                    height={100}
                    className="rounded-full"
                  />
                  <div>
                    <p className="text-white text-lg">Kriti Patil, CTO</p>
                    <Image
                      src="/new-assets/kotak.png"
                      alt="kotak"
                      width={100}
                      height={100}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#B1C7D7] rounded-xl p-5 h-auto flex flex-col justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src="/new-assets/Profile-2.png"
                    alt="user"
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <p className="text-white text-xl">
                    Sameer Jadhav, <br />
                    Vice President
                  </p>
                </div>
                <Image src="/new-assets/birla.png" alt="birla" width={120} height={60} />
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_2fr_1fr] gap-5">
              <div className="bg-[#B1C7D7] rounded-xl p-5 h-auto flex flex-col justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src="/new-assets/Profile-2.png"
                    alt="user"
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <p className="text-white text-xl">
                    Sameer Jadhav, <br />
                    Vice President
                  </p>
                </div>
                <Image src="/new-assets/birla.png" alt="birla" width={120} height={60} />
              </div>

              <div className="bg-[#CE1010] rounded-xl p-6 h-auto min-h-[300px] md:col-span-2 lg:col-span-1 flex flex-col justify-between">
                <p className="text-white text-xl md:text-4xl font-light">
                  The checks and <br /> verifications built in IDfy’s help us
                  identify and prevent fraud at source to a large <br /> extent.
                </p>
                <div className="flex items-center gap-5 mt-4">
                  <Image
                    src="/new-assets/Profile-3.png"
                    alt="patil"
                    width={100}
                    height={100}
                    className="rounded-full"
                  />
                  <div>
                    <p className="text-white text-lg">Kriti Patil, CTO</p>
                    <Image
                      src="/new-assets/kotak.png"
                      alt="kotak"
                      width={100}
                      height={100}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#B1C7D7] rounded-xl p-5 h-auto flex flex-col justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src="/new-assets/Profile-1.png"
                    alt="user"
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <p className="text-white text-xl">
                    Abhinav Puneeth <br /> Polishetty, Director
                  </p>
                </div>
                <Image src="/new-assets/yubi.png" alt="yubi" width={50} height={50} />
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>
    </main>
  );
}

export default NewSwiper;