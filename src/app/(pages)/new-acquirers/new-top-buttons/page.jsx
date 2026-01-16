// import React, { useState } from "react";

// const defaultOptions = [
//   "Merchant Onboarding",
//   "Merchant Monitoring",
//   "Merchant Cross & Up-Selling",
// ];

// function OptionSelector({
//   options = defaultOptions,
//   onChange,
//   defaultIndex = null,
//   className = "",
// }) {
//   const [active, setActive] = useState(defaultIndex);

//   const handleSelect = (index) => {
//     setActive(index);
//     if (onChange) {
//       onChange(index, options[index]);
//     }
//   };

//   return (
//     <div
//       className={`flex flex-col 
//         sm:flex-row justify-center 
//         items-center gap-3 sm:gap-4 max-w-6xl mx-auto px-4 ${className}`}
//     >
//       {options.map((item, index) => {
//         const isActive = active === index;

//         return (
//           <button
//             key={item}
//             onClick={() => handleSelect(index)}
//             className={`flex items-center gap-3 px-4 sm:px-5 py-2.5 sm:py-3
//               rounded-full cursor-pointer transition-all duration-300
//               text-sm sm:text-base lg:text-lg font-medium
//               ${
//                 isActive
//                   ? "border-2 border-red-600 bg-red-50 text-red-700 shadow-md scale-105"
//                   : "border-2 border-gray-300 bg-white text-gray-700 hover:border-red-300 hover:bg-red-25 hover:shadow-sm"
//               }
//             `}
//           >
//             <span
//               className={`relative shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full 
//                 border-2 transition-all duration-300
//                 ${isActive ? "border-red-600" : "border-gray-400"}
//               `}
//             >
//               <span
//                 className={`
//                   absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
//                   w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300
//                   ${
//                     isActive ? "bg-red-600 scale-100" : "bg-transparent scale-0"
//                   }
//                 `}
//               />
//             </span>

//             <span className="whitespace-nowrap">{item}</span>
//           </button>
//         );
//       })}
//     </div>
//   );
// }

// export default OptionSelector;


'use client'

import React, { useState } from "react";

const defaultOptions = [
  "Merchant Onboarding",
  "Merchant Monitoring",
  "Merchant Cross & Up-Selling",
];

function OptionSelector({
  options = defaultOptions,
  onChange,
  defaultIndex = null,
  className = "",
}) {
  const [active, setActive] = useState(defaultIndex);

  const handleSelect = (index) => {
    setActive(index);
    if (onChange) {
      onChange(index, options[index]);
    }
  };

  return (
    <div
      className={`
        mx-auto min-w-xl max-w-6xl px-4
        flex flex-col items-center gap-3

        md:grid md:grid-cols-2 md:gap-4
        lg:flex lg:flex-row lg:justify-center

        ${className}
      `}
    >
      {options.map((item, index) => {
        const isActive = active === index;
        const isLast = index === options.length - 1;

        return (
          <button
            key={item}
            onClick={() => handleSelect(index)}
            className={`
              flex items-center gap-3
              px-4 sm:px-5 py-2.5 sm:py-3
              rounded-full cursor-pointer
              transition-all duration-300
              text-sm sm:text-base lg:text-lg font-medium

              ${
                isActive
                  ? "border-2 border-red-600 bg-red-50 text-red-700 shadow-md scale-105"
                  : "border-2 border-gray-300 bg-white text-gray-700 hover:border-red-300 hover:bg-red-50 hover:shadow-sm"
              }

              ${isLast ? "md:col-span-2 md:justify-self-center" : ""}
            `}
          >
            {/* Outer circle */}
            <span
              className={`
                relative shrink-0
                w-4 h-4 sm:w-5 sm:h-5
                rounded-full border-2
                transition-all duration-300
                ${isActive ? "border-red-600" : "border-gray-400"}
              `}
            >
              {/* Inner filled dot */}
              <span
                className={`
                  absolute top-1/2 left-1/2
                  -translate-x-1/2 -translate-y-1/2
                  w-2 h-2 sm:w-2.5 sm:h-2.5
                  rounded-full transition-all duration-300
                  ${isActive ? "bg-red-600 scale-100" : "bg-transparent scale-0"}
                `}
              />
            </span>

            <span className="whitespace-nowrap">{item}</span>
          </button>
        );
      })}
    </div>
  );
}

export default OptionSelector;
