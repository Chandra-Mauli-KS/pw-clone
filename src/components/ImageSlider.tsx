"use client";
import Slider from "react-slick";
import Image from "next/image";
import "@/styles/ImageSlider.css";


const images = [
    "/SliderImage/Banner.jpg",
    "/SliderImage/Banner1.jpg",
    "/SliderImage/Banner2.jpg",
    "/SliderImage/Banner3.jpg",
    "/SliderImage/Banner4.jpg",
];

export default function ImageSlider() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: true,
    };

    return (
        <div className="w-full relative overflow-hidden">
            <Slider {...settings}>
                {images.map((src, i) => (
                    <div key={i} className="relative w-full h-[200px] sm:h-[250px] md:h-[350px]">
                        <Image
                            src={src}
                            alt={`Slide ${i}`}
                            fill
                            priority
                            unoptimized
                            className="object-fill rounded-md"
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
}

