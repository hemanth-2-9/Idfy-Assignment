// import React from "react";
// import Image from "next/image";

// function Blog() {
//   return (
//     <div className="mx-auto mt-28 max-w-6xl flex flex-col md:flex-row gap-7">
//       {/* LEFT CONTENT */}
//       <div className="w-full md:w-[30%] flex flex-col justify-between">
//         <div>
//           <h1 className="font-bold text-4xl mb-7">IDfy Perspective</h1>
//           <p className="text-3xl leading-snug">
//             Explore how we are working towards establishing trust. Fraud is
//             everywhere - here are some stories.
//           </p>
//         </div>

//         <div className="mt-16 md:mt-40">
//           <button
//             className="shadow-xl rounded-full px-7 py-2
//             transition-transform duration-500 ease-in-out
//             hover:bg-gray-900 hover:text-white hover:scale-105"
//           >
//             Explore Our Latest Blog
//           </button>
//         </div>
//       </div>

//       {/* CARDS WRAPPER — mobile swipe */}
//       <div
//         className="
//           flex gap-6
//           overflow-x-auto md:overflow-visible
//           scroll-smooth
//           px-1
//         "
//       >
//         {/* CARD 1 */}
//         <div className="relative max-w-[350px] aspect-7/10 shrink-0">
//           <Image
//             src="/blogimg-1.png"
//             alt="Onboarding blog"
//             fill
//             className="object-cover object-left rounded-2xl"
//           />

//           <div className="absolute bottom-4 left-4 right-4 z-10 bg-white p-4 md:p-5 rounded-xl shadow-lg">
//             <h2 className="text-base md:text-lg font-semibold">Onboarding</h2>
//             <p className="text-sm">When Maps Lie And Markets Hide</p>
//             <div className="flex justify-between text-xs mt-10">
//               <span>15 Oct 2025</span>
//               <span>4 Min Read</span>
//             </div>
//           </div>
//         </div>

//         {/* CARD 2 */}
//         <div className="relative max-w-[350px] aspect-7/10 shrink-0">
//           <Image
//             src="/blogimg-2.png"
//             alt="Fraud Detection blog"
//             fill
//             className="object-cover object-right rounded-2xl"
//           />

//           <div className="absolute bottom-4 left-4 right-4 z-10 bg-white p-4 md:p-5 rounded-xl shadow-lg">
//             <h2 className="text-base md:text-lg font-semibold">
//               Fraud Detection Privy
//             </h2>
//             <p className="text-sm">
//               DPDP Act: Who is a Data Protection Officer?
//             </p>
//             <div className="flex justify-between text-xs mt-5">
//               <span>15 Oct 2025</span>
//               <span>4 Min Read</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Blog;



import React from "react";
import Image from "next/image";

function Blog() {
  return (
    <section 
      aria-label="Latest blog posts"
      // FIX 1: Added padding (px-4 sm:px-6) so content doesn't touch edges
      className="mx-auto mt-28 min-w-xl max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8 lg:gap-12"
    >
      {/* LEFT CONTENT */}
      {/* FIX 2: Adjusted width logic. md:w-1/3 is cleaner than w-[30%] */}
      <div className="w-full md:w-1/3 flex flex-col justify-between shrink-0">
        <div>
          <h1 className="font-bold text-4xl mb-6 text-gray-900">IDfy Perspective</h1>
          <p className="text-xl lg:text-2xl leading-snug text-gray-700">
            Explore how we are working towards establishing trust. Fraud is
            everywhere - here are some stories.
          </p>
        </div>

        <div className="mt-10 md:mt-0">
          <button
            className="shadow-lg rounded-full px-8 py-3 bg-white border border-gray-200
            font-semibold text-gray-900
            transition-all duration-300 ease-out
            hover:bg-gray-900 hover:text-white hover:scale-105 hover:shadow-xl"
          >
            Explore Our Latest Blog
          </button>
        </div>
      </div>

      {/* CARDS WRAPPER */}
      {/* FIX 3: Added 'min-w-0' and 'flex-1'. 
          Mobile: Horizontal Scroll (flex + overflow-x-auto)
          Desktop: Grid System (grid + grid-cols-2) 
      */}
      <div className="flex-1 min-w-0">
        <div className="
          flex gap-6 overflow-x-auto pb-4 
          md:grid md:grid-cols-2 md:overflow-visible md:pb-0
        ">
          
          {/* CARD 1 */}
          <article className="relative w-[300px] md:w-full aspect-7/10 shrink-0 group cursor-pointer">
            <Image
              src="/blogimg-1.png"
              alt="Onboarding blog"
              fill
              className="object-cover object-left rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
            />

            <div className="absolute bottom-4 left-4 right-4 z-10 bg-white p-5 rounded-xl shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
              <h2 className="text-lg font-bold text-gray-900 mb-1">Onboarding</h2>
              <p className="text-sm text-gray-600 line-clamp-2">When Maps Lie And Markets Hide</p>
              <div className="flex justify-between text-xs text-gray-500 mt-6 font-medium">
                <span>15 Oct 2025</span>
                <span>4 Min Read</span>
              </div>
            </div>
          </article>

          {/* CARD 2 */}
          <article className="relative w-[300px] md:w-full aspect-7/10 shrink-0 group cursor-pointer">
            <Image
              src="/blogimg-2.png"
              alt="Fraud Detection blog"
              fill
              className="object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
            />

            <div className="absolute bottom-4 left-4 right-4 z-10 bg-white p-5 rounded-xl shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
              <h2 className="text-lg font-bold text-gray-900 mb-1">
                Fraud Detection Privy
              </h2>
              <p className="text-sm text-gray-600 line-clamp-2">
                DPDP Act: Who is a Data Protection Officer?
              </p>
              <div className="flex justify-between text-xs text-gray-500 mt-6 font-medium">
                <span>15 Oct 2025</span>
                <span>4 Min Read</span>
              </div>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}

export default Blog;