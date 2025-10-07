"use client";
import { useState } from "react";
import Image from "next/image";

const categories = [
  {
    title: "NEET",
    tags: ["class 11", "class 12", "Dropper"],
    icon: "/icons/neet.png",
    bg: "bg-red-50",
  },
  {
    title: "IIT JEE",
    tags: ["class 11", "class 12", "Dropper"],
    icon: "/icons/jee.png",
    bg: "bg-orange-50",
  },
  {
    title: "School Preparation",
    tags: ["class 6", "class 7", "class 8", "More"],
    icon: "/icons/school.png",
    bg: "bg-yellow-50",
  },
  {
    title: "UPSC",
    tags: [],
    icon: "/icons/upsc.png",
    bg: "bg-purple-50",
  },
  {
    title: "Govt Job Exams",
    tags: ["SSC", "Banking", "Teaching", "Judiciary"],
    icon: "/icons/govt.png",
    bg: "bg-blue-50",
  },
  {
    title: "Defence",
    tags: ["NDA", "CDS", "AFCAT", "Agniveer"],
    icon: "/icons/defence.png",
    bg: "bg-gray-50",
  },
  {
    title: "NEET",
    tags: ["class 11", "class 12", "Dropper"],
    icon: "/icons/neet.png",
    bg: "bg-red-50",
  },
  {
    title: "IIT JEE",
    tags: ["class 11", "class 12", "Dropper"],
    icon: "/icons/jee.png",
    bg: "bg-orange-50",
  },
  {
    title: "School Preparation",
    tags: ["class 6", "class 7", "class 8", "More"],
    icon: "/icons/school.png",
    bg: "bg-yellow-50",
  },
];

export default function ExamCategories() {
  const [showAll, setShowAll] = useState(false);

  // Toggle categories
  const visibleCategories = showAll ? categories : categories.slice(0, 6);

  return (
    <section className="py-12 mt-3">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold">Exam Categories</h2>
        <p className="text-gray-600 mt-2">
          PW is preparing students for 35+ exam categories. Scroll down to find
          the one you are preparing for
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        {visibleCategories.map((cat, i) => (
          <div
            key={i}
            className={`relative rounded-xl border bg-white shadow-sm p-6 flex flex-col justify-between ${cat.bg}`}
          >
            {/* Title */}
            <h3 className="text-lg font-bold mb-3">{cat.title}</h3>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {cat.tags.map((tag, j) => (
                <span
                  key={j}
                  className="px-3 py-1 text-sm border rounded-full bg-white text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Explore */}
            <div className="flex items-center text-indigo-600 font-medium cursor-pointer group">
              Explore Category
              <span className="ml-2 bg-gray-100 rounded-full p-1 group-hover:bg-indigo-100 transition">
                →
              </span>
            </div>

            {/* Icon */}
            <div className="absolute right-6 bottom-6 opacity-90">
              <Image
                src={cat.icon}
                alt={cat.title}
                width={60}
                height={60}
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer link */}
      <div className="text-center mt-8">
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-indigo-600 font-medium hover:underline underline-offset-4"
        >
          {showAll
            ? "View Less"
            : `View All Categories (${categories.length})`}
        </button>
      </div>
    </section>
  );
}






// "use client";
// import Image from "next/image";

// const categories = [
//   {
//     title: "NEET",
//     tags: ["class 11", "class 12", "Dropper"],
//     icon: "/icons/neet.png",
//     bg: "bg-red-50",
//   },
//   {
//     title: "IIT JEE",
//     tags: ["class 11", "class 12", "Dropper"],
//     icon: "/icons/jee.png",
//     bg: "bg-orange-50",
//   },
//   {
//     title: "School Preparation",
//     tags: ["class 6", "class 7", "class 8", "More"],
//     icon: "/icons/school.png",
//     bg: "bg-yellow-50",
//   },
//   {
//     title: "UPSC",
//     tags: [],
//     icon: "/icons/upsc.png",
//     bg: "bg-purple-50",
//   },
//   {
//     title: "Govt Job Exams",
//     tags: ["SSC", "Banking", "Teaching", "Judiciary"],
//     icon: "/icons/govt.png",
//     bg: "bg-blue-50",
//   },
//   {
//     title: "Defence",
//     tags: ["NDA", "CDS", "AFCAT", "Agniveer"],
//     icon: "/icons/defence.png",
//     bg: "bg-gray-50",
//   },
//   {
//     title: "NEET",
//     tags: ["class 11", "class 12", "Dropper"],
//     icon: "/icons/neet.png",
//     bg: "bg-red-50",
//   },
//   {
//     title: "IIT JEE",
//     tags: ["class 11", "class 12", "Dropper"],
//     icon: "/icons/jee.png",
//     bg: "bg-orange-50",
//   },
//   {
//     title: "School Preparation",
//     tags: ["class 6", "class 7", "class 8", "More"],
//     icon: "/icons/school.png",
//     bg: "bg-yellow-50",
//   },
// ];

// export default function ExamCategories() {
//   return (
//     <section className="py-12">
//       <div className="text-center mb-10">
//         <h2 className="text-2xl md:text-3xl font-bold">Exam Categories</h2>
//         <p className="text-gray-600 mt-2">
//           PW is preparing students for 35+ exam categories. Scroll down to find
//           the one you are preparing for
//         </p>
//       </div>

//       <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
//         {categories.map((cat, i) => (
//           <div
//             key={i}
//             className={`relative rounded-xl border bg-white shadow-sm p-6 flex flex-col justify-between ${cat.bg}`}
//           >
//             {/* Title */}
//             <h3 className="text-lg font-bold mb-3">{cat.title}</h3>

//             {/* Tags */}
//             <div className="flex flex-wrap gap-2 mb-6">
//               {cat.tags.map((tag, j) => (
//                 <span
//                   key={j}
//                   className="px-3 py-1 text-sm border rounded-full bg-white text-gray-700 hover:bg-gray-100 cursor-pointer"
//                 >
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             {/* Explore */}
//             <div className="flex items-center text-indigo-600 font-medium cursor-pointer group">
//               Explore Category
//               <span className="ml-2 bg-gray-100 rounded-full p-1 group-hover:bg-indigo-100 transition">
//                 →
//               </span>
//             </div>

//             {/* Icon */}
//             <div className="absolute right-6 bottom-6 opacity-90">
//               <Image
//                 src={cat.icon}
//                 alt={cat.title}
//                 width={60}
//                 height={60}
//                 className="object-contain"
//               />
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Footer link */}
//       <div className="text-center mt-8">
//         <a
//           href="#"
//           className="text-indigo-600 font-medium hover:underline underline-offset-4"
//         >
//           View All Categories (19)
//         </a>
//       </div>
//     </section>
//   );
// }







// "use client";
// import { useState } from "react";

// export default function ExamCategories() {
//   const [activeCategory, setActiveCategory] = useState("NEET");

//   const categories = [
//     {
//       id: "NEET",
//       title: "NEET",
//       subcategories: ["class 11", "class 12"],
//       specialCategory: "Dropper",
//       cta: "Explore Category →"
//     },
//     {
//       id: "UPSC",
//       title: "UPSC",
//       subcategories: [],
//       specialCategory: null,
//       cta: "Explore Category →"
//     },
//     {
//       id: "IIT JEE",
//       title: "IIT JEE",
//       subcategories: ["class 11", "class 12"],
//       specialCategory: "Dropper",
//       cta: "Explore Category →"
//     },
//     {
//       id: "Govt Job Exams",
//       title: "Govt Job Exams",
//       subcategories: ["SSC", "Banking", "Teaching", "Judiciary"],
//       specialCategory: null,
//       cta: "Explore Category →"
//     },
//     {
//       id: "School Preparation",
//       title: "School Preparation",
//       subcategories: ["class 6", "class 7", "class 8", "Move"],
//       specialCategory: null,
//       cta: "Explore Category →"
//     },
//     {
//       id: "Defence",
//       title: "Defence",
//       subcategories: ["NDA", "CDS", "AFCAT", "Agnhaer"],
//       specialCategory: null,
//       cta: "Explore Category →"
//     }
//   ];

//   return (
//     <section className="py-12 md:py-16 bg-white">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
//         {/* Section Heading */}
//         <div className="text-center mb-10 md:mb-14">
//           <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
//             Exam Categories
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             PW is preparing students for 35+ exam categories. Scroll down to find the one you are preparing for
//           </p>
//         </div>

//         <div className="border-t border-gray-200 pt-8">
//           {/* Categories Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//             {categories.map((category) => (
//               <div 
//                 key={category.id} 
//                 className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
//               >
//                 {/* Category Title */}
//                 <h3 className="text-xl font-semibold text-gray-800 mb-4">
//                   {category.title}
//                 </h3>

//                 {/* Subcategories */}
//                 {category.subcategories.length > 0 && (
//                   <ul className="mb-4">
//                     {category.subcategories.map((subcat, index) => (
//                       <li key={index} className="text-gray-600 mb-1 flex items-center">
//                         <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-2"></span>
//                         {subcat}
//                       </li>
//                     ))}
//                   </ul>
//                 )}

//                 {/* Special Category */}
//                 {category.specialCategory && (
//                   <div className="mb-4">
//                     <h4 className="font-medium text-gray-800 mb-1">
//                       {category.specialCategory}
//                     </h4>
//                   </div>
//                 )}

//                 {/* CTA Button */}
//                 <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors flex items-center">
//                   {category.cta}
//                 </button>
//               </div>
//             ))}
//           </div>

//           {/* View All Button */}
//           <div className="text-center mt-10 md:mt-14">
//             <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
//               View All Categories (19)
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }