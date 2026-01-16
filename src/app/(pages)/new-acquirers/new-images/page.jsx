import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

const pics = [
  { image: "/new-assets/pic1.png", title: "Technology Fast 50 2023 India" },
  { image: "/new-assets/pic2.png", title: "Forbes Asia 100 To Watch" },
  { image: "/new-assets/pic3.png", title: "Capterra by Gartner Digital Markets" },
  { image: "/new-assets/pic4.png", title: "AICPA SOC 2" },
  { image: "/new-assets/pic5.png", title: "Nasscom Gold Level" },
  { image: "/new-assets/pic6.png", title: "iBeta Compliant" },
  { image: "/new-assets/pic7.png", title: "ISO 27001:2013" },
];

function NewImages() {
  return (
    <div className="min-w-xl ">
      <div className="hidden lg:flex justify-center gap-12 mx-auto mt-28 max-w-6xl">
        {pics.map((pic, i) => (
          <div key={i} className="flex flex-col items-center text-center w-32">
            <Image src={pic.image} width={100} height={100} alt={pic.title} />
            <p className="mt-2 text-sm">{pic.title}</p>
          </div>
        ))}
      </div>

      <div className="lg:hidden mt-10">
        <Marquee
          pauseOnHover
          autoFill
          gradient={false}
          gradientColor={[255, 255, 255]}
          gradientWidth={60}
        >
          {pics.map((pic, i) => (
            <div
              key={i}
              className="mx-6 flex flex-col items-center text-center w-28"
            >
              <Image src={pic.image} width={80} height={80} alt={pic.title} />
              <p className="mt-2 text-xs">{pic.title}</p>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

export default NewImages;
