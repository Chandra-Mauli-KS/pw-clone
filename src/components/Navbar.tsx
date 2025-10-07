"use client";
import Link from "next/link";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState("Competitive Exams");

    // Example categories + subitems
    const categories: { [key: string]: string[] } = {
        "Competitive Exams": ["IIT JEE", "NEET", "ESE", "GATE", "AE/JE", "Olympiad"],
        "Only IAS": ["UPSC", "State PSC"],
        "School Preparation": ["Class 6-10", "Commerce", "Arts", "Curious Jr", "Science", "Boards"],
        "Govt Exam": ["SSC", "Banking", "Judiciary", "Railway", "UP Exams", "Nursing", "Defence"],
        "UG & PG Entrance Exams": ["MBA", "IPMAT", "IIT JAM", "CSIR NET", "LAW", "CUET PG"],
        "Finance": ["CA", "CS", "ACCA"],
        "Study Abroad": ["IELTS", "TOEFL", "MBBS Abroad"],
    };


    return (
        <nav className="w-full shadow-sm border-b bg-white fixed top-0 left-0 z-50">
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">

                {/* Left Logo + Hamburger */}
                <div className="flex items-center space-x-3">
                    {/* Hamburger for <1090px */}
                    <button
                        className="lg:hidden text-2xl text-gray-700"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
                    </button>

                    {/* Logo */}
                    <Link href={"/"}>
                    <img
                        src="/logo3.png"
                        alt="Logo"
                        className="h-15 w-15 rounded-full"
                    />
                    </Link>
                </div>

                {/* Middle Menu (hidden on small screens) */}
                <div className="hidden lg:flex items-center space-x-4">
                    <div
                        className="relative"
                        onMouseEnter={() => setOpen(true)}
                        onMouseLeave={() => setOpen(false)}
                    >
                        <button
                            onClick={() => setOpen(!open)}
                            className="border px-3 py-3 cursor-pointer rounded-md text-blue-600 font-medium hover:bg-gray-100 flex items-center gap-1"
                        >
                            All Courses <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
                        </button>

                        {/* Mega Menu */}
                        {open && (
                            <div className="absolute left-0 top-full mt-0 w-[800px] bg-white shadow-lg rounded-md p-5 flex border z-50">

                                {/* Left Categories */}
                                <div className="w-1/2 border-r pr-4 space-y-3">
                                    {Object.keys(categories).map((cat) => (
                                        <div
                                            key={cat}
                                            onMouseEnter={() => setActiveCategory(cat)}
                                            className={`cursor-pointer p-2 rounded-md text-sm font-medium ${activeCategory === cat ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"
                                                }`}
                                        >
                                            {cat}
                                        </div>
                                    ))}
                                </div>

                                {/* Right Sub Items */}
                                <div className="w-1/2 pl-4 grid grid-cols-2 gap-3">
                                    {categories[activeCategory].map((item) => (
                                        <Link
                                            key={item}
                                            href="/"
                                            className="border p-3 rounded-md text-sm text-gray-700 hover:text-blue-600 hover:shadow-sm transition"
                                        >
                                            {item}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    <Link href="/vidyapeeth" className="text-black py-7 px-1 font-medium hover:bg-gray-200">Vidyapeeth</Link>
                    <Link href="/upskilling" className="text-black py-7 px-1 font-medium hover:bg-gray-200">Upskilling</Link>
                    <Link href="/pw-store" className="text-black py-7 px-1 font-medium hover:bg-gray-200">PW Store (Books)</Link>
                    <Link href="/real-test" className="text-black py-7 px-1 font-medium hover:bg-gray-200">Real Test</Link>
                    <Link href="/class1-8" className="text-black py-7 px-1 font-medium hover:bg-gray-200">Class 1st - 8th</Link>
                    <Link href="/power-batch" className="text-black py-7 px-1 font-medium hover:bg-gray-200">Power Batch</Link>
                </div>

                {/* Right Button () */}
                <div className="">
                    <Link href="/login">
                        <button className="bg-indigo-600 text-white px-5 py-3 cursor-pointer rounded-md font-semibold hover:bg-indigo-700">
                            Login/Register
                        </button>
                    </Link>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="lg:hidden bg-white border-t px-6 py-4 space-y-4">
                    {/* All Courses Dropdown */}
                    <div>
                        <button
                            onClick={() => setOpen(!open)}
                            className="w-full border px-3 py-3 rounded-md text-blue-600 font-medium hover:bg-gray-100 flex items-center justify-between"
                        >
                            All Courses <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
                        </button>

                        {/* Mobile Dropdown */}
                        {open && (
                            <div className="mt-3 space-y-3">
                                {Object.keys(categories).map((cat) => (
                                    <div key={cat}>
                                        {/* Category Name */}
                                        <div
                                            onClick={() =>
                                                setActiveCategory(activeCategory === cat ? "" : cat)
                                            }
                                            className={`cursor-pointer px-3 py-2 rounded-md text-sm font-medium ${activeCategory === cat
                                                    ? "bg-blue-50 text-blue-600"
                                                    : "text-gray-700 hover:bg-gray-50"
                                                }`}
                                        >
                                            {cat}
                                        </div>

                                        {/* Subitems (expand only when active) */}
                                        {activeCategory === cat && (
                                            <div className="ml-4 mt-2 grid grid-cols-2 gap-2">
                                                {categories[cat].map((item) => (
                                                    <Link
                                                        key={item}
                                                        href="/"
                                                        className="border px-3 py-2 rounded-md text-sm text-gray-700 hover:text-blue-600 hover:shadow-sm transition"
                                                    >
                                                        {item}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Other Links */}
                    <Link href="/vidyapeeth" className="block text-black font-medium hover:text-blue-600">Vidyapeeth</Link>
                    <Link href="/upskilling" className="block text-black font-medium hover:text-blue-600">Upskilling</Link>
                    <Link href="/pw-store" className="block text-black font-medium hover:text-blue-600">PW Store (Books)</Link>
                    <Link href="/real-test" className="block text-black font-medium hover:text-blue-600">Real Test</Link>
                    <Link href="/class1-8" className="block text-black font-medium hover:text-blue-600">Class 1st - 8th</Link>
                    <Link href="/power-batch" className="block text-black font-medium hover:text-blue-600">Power Batch</Link>
                </div>
            )}
        </nav>
    );
}


