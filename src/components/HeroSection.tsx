"use client";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#f6f7ff] via-[#f2f5ff] to-[#eef4ff]">
      {/* main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-8 sm:pt-10 md:pt-16 pb-20 sm:pb-24 md:pb-32 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        {/* Left copy */}
        <div className="space-y-4 sm:space-y-6 text-center md:text-left">
          <h1 className="text-3xl sm:text-[34px] leading-tight md:text-5xl md:leading-[1.15] font-extrabold tracking-tight">
            Bharat's <span className="text-blue-600">Trusted &</span>
            <br />
            <span className="text-indigo-600">Affordable</span>
            <br />
            Educational Platform
          </h1>

          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-md mx-auto md:mx-0">
            Unlock your potential by signing up with Physics Wallah —
            <br className="hidden md:block" />
            The most affordable learning solution
          </p>

          <button className="inline-flex items-center cursor-pointer justify-center rounded-md bg-indigo-600 px-5 sm:px-6 py-2.5 sm:py-3 text-white text-base sm:text-lg font-semibold hover:bg-indigo-700 transition">
            Get Started
          </button>
        </div>

        {/* Right visuals */}
        <div className="relative h-[280px] sm:h-[320px] md:h-[420px]">
          {/* big dashed circle */}
          <div className="absolute -left-2 md:left-4 top-8 sm:top-10 md:top-8 h-56 sm:h-64 w-56 sm:w-64 md:h-80 md:w-80 rounded-full border-2 border-dashed border-indigo-200" />
          {/* small outer circle on right */}
          <div className="absolute right-0 md:-right-6 top-0 h-52 sm:h-60 w-52 sm:w-60 md:h-72 md:w-72 rounded-full border-2 border-dashed border-indigo-200" />

          {/* Alakh image (center-left) */}
          <div className="absolute left-6 sm:left-8 md:left-8 top-16 sm:top-20 md:top-40">
            <div className="relative h-24 sm:h-30 w-24 sm:w-30 md:h-44 md:w-44">
              <Image
                src="/hero/amit.jpg"   // put your image at public/hero/alakh.png
                alt="Alakh Sir"
                fill
                className="rounded-full object-cover border-4 border-white shadow-md"
                priority
              />
            </div>

            {/* dark speech bubble */}
            <div className="absolute -bottom-16 sm:-bottom-18 left-30 sm:left-53 bg-indigo-700 text-white text-[10px] sm:text-xs md:text-sm rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 shadow-md max-w-[140px] sm:max-w-none">
              PW is where students learn with
              <br className="hidden sm:block" /> love and can grow with guidance
              <span className="absolute -left-1.5 top-1/4 -translate-y-1/2 h-2 w-2 sm:h-3 sm:w-3 rotate-45 bg-indigo-700" />
            </div>
          </div>

          {/* Student image (top-right) */}
          <div className="absolute right-2 sm:right-2 md:right-0 top-4 sm:top-6 md:top-2">
            <div className="relative h-24 sm:h-30 w-24 sm:w-30 md:h-44 md:w-44">
              <Image
                src="/hero/student.jpg"
                alt="Student"
                fill
                className="rounded-full object-cover border-4 border-white shadow-md"
              />
            </div>

            {/* white speech bubble */}
            <div className="absolute left-[-140px] sm:left-[-160px] md:left-[-190px] top-4 sm:top-6 bg-white text-gray-800 text-[10px] sm:text-xs md:text-sm rounded-md px-2 sm:px-3 py-1.5 sm:py-2 shadow max-w-[120px] sm:max-w-none">
              Alakh Sir, What is PW?
              <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-2 w-2 sm:h-3 sm:w-3 rotate-45 bg-white" />
            </div>
          </div>

          {/* colored dots for decoration */}
          <span className="absolute left-10 sm:left-12 top-6 sm:top-8 h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-blue-500" />
          <span className="absolute left-2 bottom-6 sm:bottom-8 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-rose-500" />
          <span className="absolute right-8 sm:right-10 top-8 sm:top-10 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-sky-500" />
          <span className="absolute right-2 sm:right-10 bottom-10 sm:bottom-12 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-orange-400" />
        </div>
      </div>

      {/* Stats panel overlapping bottom */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[-40px] w-[92%] md:w-[80%]">
        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-4 sm:p-5 md:p-7">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Card 1 */}
            <div className="flex flex-col items-center gap-1 sm:gap-2 py-4 sm:py-6 px-2 sm:px-4">
              <Image src="/icons/live.png" alt="Live" width={32} height={32} className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              <div className="text-sm sm:text-base md:text-lg font-semibold">Daily Live</div>
              <div className="text-gray-500 text-xs sm:text-sm">Interactive classes</div>
            </div>
            {/* Card 2 */}
            <div className="flex flex-col items-center gap-1 sm:gap-2 py-4 sm:py-6 px-2 sm:px-4">
              <Image src="/icons/test.png" alt="Tests" width={32} height={32} className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              <div className="text-sm sm:text-base md:text-lg font-semibold">10 Million +</div>
              <div className="text-gray-500 text-xs sm:text-sm">Tests, sample papers &amp; notes</div>
            </div>
            {/* Card 3 */}
            <div className="flex flex-col items-center gap-1 sm:gap-2 py-4 sm:py-6 px-2 sm:px-4">
              <Image src="/icons/doubt.png" alt="Doubt" width={32} height={32} className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              <div className="text-sm sm:text-base md:text-lg font-semibold">24 x 7</div>
              <div className="text-gray-500 text-xs sm:text-sm">Doubt solving sessions</div>
            </div>
            {/* Card 4 */}
            <div className="flex flex-col items-center gap-1 sm:gap-2 py-4 sm:py-6 px-2 sm:px-4">
              <Image src="/icons/center.png" alt="Centers" width={32} height={32} className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
              <div className="text-sm sm:text-base md:text-lg font-semibold">100 +</div>
              <div className="text-gray-500 text-xs sm:text-sm">Offline centres</div>
            </div>
          </div>
        </div>
      </div>

      {/* spacer so next section doesn't overlap the floating panel */}
      <div className="h-28 sm:h-32 md:h-28" />
    </section>
  );
}



// "use client";
// import Image from "next/image";

// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-r from-[#f6f7ff] via-[#f2f5ff] to-[#eef4ff]">
//       {/* main content */}
//       <div className="max-w-7xl mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-24 md:pb-32 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
//         {/* Left copy */}
//         <div className="space-y-6">
//           <h1 className="text-[34px] leading-tight md:text-5xl md:leading-[1.15] font-extrabold tracking-tight">
//             Bharat’s <span className="text-blue-600">Trusted &</span>
//             <br />
//             <span className="text-indigo-600">Affordable</span>
//             <br />
//             Educational Platform
//           </h1>

//           <p className="text-gray-600 text-base md:text-lg">
//             Unlock your potential by signing up with Physics Wallah —
//             <br className="hidden md:block" />
//             The most affordable learning solution
//           </p>

//           <button className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-6 py-3 text-white text-lg font-semibold hover:bg-indigo-700 transition">
//             Get Started
//           </button>
//         </div>

//         {/* Right visuals */}
//         <div className="relative h-[320px] md:h-[420px]">
//           {/* big dashed circle */}
//           <div className="absolute -left-2 md:left-4 top-10 md:top-8 h-64 w-64 md:h-80 md:w-80 rounded-full border-2 border-dashed border-indigo-200" />
//           {/* small outer circle on right */}
//           <div className="absolute right-0 md:-right-6 top-0 h-60 w-60 md:h-72 md:w-72 rounded-full border-2 border-dashed border-indigo-200" />

//           {/* Alakh image (center-left) */}
//           <div className="absolute left-8 md:left-8 top-20 md:top-40">
//             <div className="relative h-40 w-40 md:h-52 md:w-52">
//               <Image
//                 src="/hero/amit.jpg"   // put your image at public/hero/alakh.png
//                 alt="Alakh Sir"
//                 fill
//                 className="rounded-full object-cover border-4 border-white shadow-md"
//                 priority
//               />
//             </div>

//             {/* dark speech bubble */}
//             <div className="absolute -bottom-18 left-53 bg-indigo-700 text-white text-xs md:text-sm rounded-lg px-3 py-2 shadow-md">
//               PW is where students learn with
//               <br className="hidden md:block" /> love and can grow with guidance
//               <span className="absolute -left-1.5 top-1/4 -translate-y-1/2 h-3 w-3 rotate-45 bg-indigo-700" />
//             </div>
//           </div>

//           {/* Student image (top-right) */}
//           <div className="absolute right-2 md:right-0 top-6 md:top-2">
//             <div className="relative h-30 w-30 md:h-44 md:w-44">
//               <Image
//                 src="/hero/student.jpg"
//                 alt="Student"
//                 fill
//                 className="rounded-full object-cover border-4 border-white shadow-md"
//               />
//             </div>

//             {/* white speech bubble */}
//             <div className="absolute left-[-160px] md:left-[-190px] top-6 bg-white text-gray-800 text-xs md:text-sm rounded-md px-3 py-2 shadow">
//               Alakh Sir, What is PW?
//               <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 bg-white" />
//             </div>
//           </div>

//           {/* colored dots for decoration */}
//           <span className="absolute left-12 top-8 h-3 w-3 rounded-full bg-blue-500" />
//           <span className="absolute left-2 bottom-8 h-2.5 w-2.5 rounded-full bg-rose-500" />
//           <span className="absolute right-10 top-10 h-2.5 w-2.5 rounded-full bg-sky-500" />
//           <span className="absolute right-2 md:right-10 bottom-12 h-2.5 w-2.5 rounded-full bg-orange-400" />
//         </div>
//       </div>

//       {/* Stats panel overlapping bottom */}
//       <div className="absolute left-1/2 -translate-x-1/2 bottom-[-40px] w-[92%] md:w-[80%]">
//         <div className="bg-white/95 backdrop-blur rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-0 md:p-7">
//           <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
//             {/* Card 1 */}
//             <div className="flex flex-col items-center gap-2 py-6 px-4">
//               <Image src="/icons/live.png" alt="Live" width={40} height={40} />
//               <div className="text-lg font-semibold">Daily Live</div>
//               <div className="text-gray-500 text-sm">Interactive classes</div>
//             </div>
//             {/* Card 2 */}
//             <div className="flex flex-col items-center gap-2 py-6 px-4">
//               <Image src="/icons/test.png" alt="Tests" width={40} height={40} />
//               <div className="text-lg font-semibold">10 Million +</div>
//               <div className="text-gray-500 text-sm">Tests, sample papers &amp; notes</div>
//             </div>
//             {/* Card 3 */}
//             <div className="flex flex-col items-center gap-2 py-6 px-4">
//               <Image src="/icons/doubt.png" alt="Doubt" width={40} height={40} />
//               <div className="text-lg font-semibold">24 x 7</div>
//               <div className="text-gray-500 text-sm">Doubt solving sessions</div>
//             </div>
//             {/* Card 4 */}
//             <div className="flex flex-col items-center gap-2 py-6 px-4">
//               <Image src="/icons/center.png" alt="Centers" width={40} height={40} />
//               <div className="text-lg font-semibold">100 +</div>
//               <div className="text-gray-500 text-sm">Offline centres</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* spacer so next section doesn't overlap the floating panel */}
//       <div className="h-32 md:h-28" />
//     </section>
//   );
// }





// "use client";
// import Image from "next/image";

// export default function HeroSection() {
//   return (
//     <section className="bg-gradient-to-r from-[#f5f8ff] to-[#eef4ff] py-12 md:py-20 relative">
//       <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
//         {/* Left Text Content */}
//         <div className="space-y-6">
//           <h1 className="text-4xl md:text-5xl font-bold leading-snug">
//             Bharat’s <span className="text-blue-600">Trusted &</span>
//             <br />
//             <span className="text-purple-600">Affordable</span>
//             <br />
//             Educational Platform
//           </h1>
//           <p className="text-gray-600 text-lg">
//             Unlock your potential by signing up with Physics Wallah –<br />
//             The most affordable learning solution
//           </p>
//           <button className="bg-indigo-600 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-indigo-700 transition">
//             Get Started
//           </button>
//         </div>

//         {/* Right Side with Images */}
//         <div className="relative flex justify-center items-center">
//           <div className="relative">
//             <Image
//               src="/hero/course7.jpg"
//               alt="Alakh Sir"
//               width={180}
//               height={180}
//               className="rounded-full border-4 border-gray-200"
//             />
//             <div className="absolute -top-8 -left-16 bg-white shadow-lg rounded-md px-3 py-2 text-sm">
//               Alakh Sir, What is PW?
//             </div>
//             <div className="absolute -bottom-8 left-20 bg-indigo-700 text-white rounded-md px-4 py-2 text-sm">
//               PW is where students learn with love and can grow with guidance
//             </div>
//           </div>
//           <div className="absolute right-0 md:-right-10 top-1/2 -translate-y-1/2">
//             <Image
//               src="/hero/course6.jpg"
//               alt="Student"
//               width={160}
//               height={160}
//               className="rounded-full border-4 border-gray-200"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Features Cards */}
//       <div className="container mx-auto mt-12 px-6 md:px-12">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//           {/* Card 1 */}
//           <div className="bg-white rounded-xl shadow-md p-6 text-center">
//             <Image src="/hero/live-stream.png" alt="Live" width={40} height={40} className="mx-auto" />
//             <h3 className="mt-3 font-bold">Daily Live</h3>
//             <p className="text-gray-500 text-sm">Interactive classes</p>
//           </div>

//           {/* Card 2 */}
//           <div className="bg-white rounded-xl shadow-md p-6 text-center">
//             <Image src="/hero/test.png" alt="Tests" width={40} height={40} className="mx-auto" />
//             <h3 className="mt-3 font-bold">10 Million +</h3>
//             <p className="text-gray-500 text-sm">Tests, sample papers & notes</p>
//           </div>

//           {/* Card 3 */}
//           <div className="bg-white rounded-xl shadow-md p-6 text-center">
//             <Image src="/hero/head.png" alt="Doubt" width={40} height={40} className="mx-auto" />
//             <h3 className="mt-3 font-bold">24 x 7</h3>
//             <p className="text-gray-500 text-sm">Doubt solving sessions</p>
//           </div>

//           {/* Card 4 */}
//           <div className="bg-white rounded-xl shadow-md p-6 text-center">
//             <Image src="/hero/certificate.png" alt="Centers" width={40} height={40} className="mx-auto" />
//             <h3 className="mt-3 font-bold">100 +</h3>
//             <p className="text-gray-500 text-sm">Offline centres</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
