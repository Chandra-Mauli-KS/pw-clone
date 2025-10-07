import ExamCategories from "@/components/ExamCategories";
import HeroSection from "@/components/HeroSection";
import ImageSlider from "@/components/ImageSlider";

export default function Home() {
  return (
    <>
    <main className="">
        <ImageSlider />
        <HeroSection />
        <ExamCategories />
    </main>
    </>
  );
}
