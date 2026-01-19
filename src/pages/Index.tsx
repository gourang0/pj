import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import StatsSection from "@/components/home/StatsSection";
import CoursesSection from "@/components/home/CoursesSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactCTASection from "@/components/home/ContactCTASection";
import CourseComparison from "@/components/courses/CourseComparison";
import TopPlacedStudents from "@/components/placement/TopPlacedStudents";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <TopPlacedStudents />
        <StatsSection />
        <CoursesSection />
        <CourseComparison />
        <FeaturesSection />
        <TestimonialsSection />
        <ContactCTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
