// import React from "react";

// const values = [
//   {
//     id: "1",
//     value: "85%",
//     title: "Faster Onboarding",
//   },
//   {
//     id: "2",
//     value: "24/7",
//     title: "Faster Onboarding",
//   },
//   {
//     id: "3",
//     value: "8 Mn+",
//     title: "Merchants trust Us",
//   },
// ];

// function Values() {
//   return (
//     <div className="flex justify-center gap-40 mt-10 m-auto max-w-6xl">
//       {values.map((item) => (
//         <div
//           key={item.id}
//           className="flex flex-col items-center text-center gap-2"
//         >
//           <h1 className="text-5xl font-bold text-[#1C43B9]">{item.value}</h1>
//           <p className="text-md text-gray-800 font-medium">{item.title}</p>
//         </div>
//       ))}
//     </div>    
//   );
// }

// export default Values;


import React from "react";

const values = [
  {
    id: 1,
    value: "85%",
    title: "Faster Onboarding",
  },
  {
    id: 2,
    value: "24/7",
    title: "Risk Monitoring",
  },
  {
    id: 3,
    value: "8 Mn+",
    title: "Merchants Trust Us",
  },
];

function Values() {
  return (
    <section 
      aria-label="Key platform metrics"
      className="mt-10 md:mt-16 lg:mt-20 mx-auto min-w-xl max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 lg:gap-20 xl:gap-32">
        {values.map((item, index) => (
          <React.Fragment key={item.id}>
            <div className="flex flex-col items-center text-center gap-2 min-w-[120px]">
              {/* Animation removed, keeping simple bold text */}
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C43B9]">
                {item.value}
              </div>
              <p className="text-base sm:text-lg text-gray-800 font-medium leading-snug max-w-[200px]">
                {item.title}
              </p>
            </div>
            
            {/* Divider Logic */}
            {index < values.length - 1 && (
              <div 
                // Fixed: 'bg-linear' -> 'bg-gradient'
                className="hidden md:block w-px h-16 lg:h-20 bg-linear-to-b from-transparent via-gray-300 to-transparent"
                aria-hidden="true"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

export default Values;