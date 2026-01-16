import React from "react";
//import "./HeaderLayout.scss";

function HeaderLayout({ data }) {
  // Safety check to prevent errors if data hasn't loaded yet
  if (!data) return null;

  return (
    <div className="header-layout-wrapper w-full">
      <section className="header-layout relative w-full min-h-[300px] md:min-h-[400px] flex flex-col items-center justify-center gap-4 md:gap-[30px] lg:gap-[45px] py-12 md:py-[80px] lg:py-[110px] px-5 md:px-16 lg:px-[145px] bg-[#FAFAFA] overflow-hidden">
        {/* Video Background */}
        {data.backgroundVideoUrl && (
          <div className="header__background absolute inset-0 w-full h-full pointer-events-none opacity-50">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src={data.backgroundVideoUrl} type="video/mp4" />
            </video>
          </div>
        )}

        {/* Text Content */}
        <div className="header__content relative z-10 text-center max-w-[900px]">
          {/* Main Heading */}
          <h1 className="header__title font-['Inter'] font-bold text-5xl md:text-[60px] lg:text-[70px] leading-tight text-[#1C43B9] tracking-tight text-center">
            {data.primary?.heading}
            <span className="text-[#CE1010]">
              {data.primary?.highlightedText}
            </span>
          </h1>

          {/* Sub Heading */}
          {data.secondary?.heading && (
            <p className="header__subtitle mt-4 md:mt-6 font-['Inter'] font-normal text-lg md:text-2xl lg:text-[30px] leading-snug md:leading-[42px] tracking-normal text-center text-foreground">
              {data.secondary.heading}{" "}
              <span className="text-[#CE1010]">
                {data.secondary.highlightedText}
              </span>
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default HeaderLayout;
