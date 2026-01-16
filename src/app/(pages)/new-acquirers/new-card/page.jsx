import React from "react";
import Image from "next/image";

const cards = [
  {
    img: "/card-1.png",
    alt: "Onboarding cycle illustration",
    title: "Longer Onboarding Cycles",
    content: [
      {
        text: "Manual CPV checks and MCC delays stretch onboarding beyond 7 days, leading to ",
        bold: false,
      },
      {
        text: "30% merchant drop-offs.",
        bold: true,
      },
    ],
  },
  {
    img: "/card-2.png",
    alt: "Fraud and operational costs illustration",
    title: "Rising Fraud & Operational Costs",
    content: [
      {
        text: "Gaps in merchant verification trigger chargebacks and fraudulent transactions, driving ",
        bold: false,
      },
      {
        text: "4X higher resolution costs.",
        bold: true,
      },
    ],
  },
  {
    img: "/card-3.png",
    alt: "Compliance risk illustration",
    title: "Compliance Risk",
    content: [
      {
        text: "Poor post-onboarding engagement keeps ",
        bold: false,
      },
      {
        text: "50% of QR codes and 30% of card machines",
        bold: true,
      },
      {
        text: " dormant, hurting revenue.",
        bold: false,
      },
    ],
  },
];

function CardComponent() {
  return (
    <section
      aria-label="Challenges"
      className="max-w-6xl min-w-xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-20 mb-20"
    >
      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        
        {cards.map((card) => (
          
          <div
            key={card.title}
            className="border border-gray-200 shadow-sm rounded-xl p-6 lg:p-8 
                       hover:shadow-lg hover:border-gray-300 transition-all duration-300 
                       flex flex-col bg-white"
          >
            <div className="mb-6">
              <Image
                src={card.img}
                alt={card.alt}
                width={70}
                height={70}
                className="object-contain"
              />
            </div>

            <h2 className="font-bold text-2xl mb-4 text-gray-900 leading-tight">
              {card.title}
            </h2>

            <p className="text-base lg:text-lg leading-relaxed text-gray-600">
              {card.content.map((segment, index) => (
                <span
                  key={index}
                  className={segment.bold ? "font-bold text-gray-900" : ""}
                >
                  {segment.text}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div> */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {cards.map((card, index) => {
          const isLast = index === cards.length - 1;

          return (
            <div
              key={card.title}
              className={`
                border border-gray-200 shadow-sm rounded-xl
                p-6 lg:p-8 bg-white flex flex-col
                transition-all duration-300 hover:shadow-lg
            
                w-full max-w-[360px]
            
                ${
                  isLast
                    ? "md:col-span-2 md:justify-self-center lg:col-span-1 lg:justify-self-auto"
                    : ""
                }
              `}
            >
              <div className="mb-6">
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={70}
                  height={70}
                  className="object-contain"
                />
              </div>

              <h2 className="font-bold text-2xl mb-4 text-gray-900 leading-tight">
                {card.title}
              </h2>

              <p className="text-base lg:text-lg leading-relaxed text-gray-600">
                {card.content.map((segment, idx) => (
                  <span
                    key={idx}
                    className={segment.bold ? "font-bold text-gray-900" : ""}
                  >
                    {segment.text}
                  </span>
                ))}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CardComponent;
