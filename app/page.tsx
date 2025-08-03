import HeroSection from "@/components/HeroSection";
import FeaturedSection from "@/components/FeaturedSection";
import CategoriesSection from "@/components/CategoriesSection";
import QuotesSection from "@/components/QuotesSection";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        <FeaturedSection />
        <CategoriesSection />
        <QuotesSection/>
        <Footer/>
        {/* Add more sections as needed */}
      </main>
    </div>
  )
}
