"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800 pt-8 pb-4 mt-10 border-t">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* About Us */}
          <div>
            <h5 className="font-semibold text-lg mb-3">About Us</h5>
            <p className="text-gray-600 text-sm leading-relaxed">
              The Academy is committed to providing high-quality, affordable
              education for aspirants preparing for competitive exams.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold text-lg mb-3">Quick Links</h5>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Refunds & Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-semibold text-lg mb-3">Contact</h5>
            <p className="text-gray-600 text-sm mb-2 flex items-center justify-center md:justify-start">
              <FontAwesomeIcon icon={faPhone} className="mr-2 text-blue-600" />{" "}
              +91 9876543210
            </p>
            <p className="text-gray-600 text-sm mb-3 flex items-center justify-center md:justify-start break-words">
              <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-blue-600" />{" "}
              support@academy.in
            </p>

            {/* Social Links */}
            <div className="flex justify-center md:justify-start gap-5 text-xl">
              <Link
                href="/"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faFacebookF} className="text-blue-600" />
              </Link>
              <Link
                href="/"
                className="hover:text-sky-400 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faTwitter} className="text-blue-600" />
              </Link>
              <Link
                href="/"
                className="hover:text-pink-500 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-blue-600" />
              </Link>
              <Link
                href="/"
                className="hover:text-red-600 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faYoutube} className="text-blue-600" />
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-6 border-gray-300" />

        {/* Bottom Section */}
        <p className="text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}



// "use client";

// import Link from "next/link";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faFacebookF, faTwitter, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";
// import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";

// export default function Footer() {
//   return (
//     <footer className="bg-gray-100 text-gray-800 pt-5 pb-3 mt-5 transition-all">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
//           {/* About Us */}
//           <div>
//             <h5 className="font-semibold mb-2">About Us</h5>
//             <p className="text-gray-600 text-sm">
//               The Academy is committed to providing high-quality, affordable education for aspirants preparing for competitive exams.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h5 className="font-semibold mb-2">Quick Links</h5>
//             <ul className="space-y-2 text-gray-600 text-sm">
//               <li>
//                 <Link href="/" className="hover:text-blue-600">Terms & Conditions</Link>
//               </li>
//               <li>
//                 <Link href="/" className="hover:text-blue-600">Privacy Policy</Link>
//               </li>
//               <li>
//                 <Link href="/" className="hover:text-blue-600">Refunds & Cancellation Policy</Link>
//               </li>
//               <li>
//                 <Link href="/" className="hover:text-blue-600">Contact</Link>
//               </li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h5 className="font-semibold mb-2">Contact</h5>
//             <p className="text-gray-600 text-sm mb-2 flex items-center justify-center md:justify-start">
//               <FontAwesomeIcon icon={faPhone} className="mr-2" /> +91 9876543210
//             </p>
//             <p className="text-gray-600 text-sm mb-3 flex items-center justify-center md:justify-start truncate">
//               <FontAwesomeIcon icon={faEnvelope} className="mr-2" /> support@academy.in
//             </p>
//             <div className="flex justify-center md:justify-start gap-4 text-lg">
//               <Link href="/"><FontAwesomeIcon icon={faFacebookF} /></Link>
//               <Link href="/"><FontAwesomeIcon icon={faTwitter} /></Link>
//               <Link href="/"><FontAwesomeIcon icon={faInstagram} /></Link>
//               <Link href="/"><FontAwesomeIcon icon={faYoutube} /></Link>
//             </div>
//           </div>
//         </div>

//         <hr className="my-4 border-gray-300" />

//         {/* Copyright */}
//         <p className="text-center text-gray-500 text-sm">
//           &copy; {new Date().getFullYear()} Academy. All rights reserved.
//         </p>
//       </div>
//     </footer>
//   );
// }
