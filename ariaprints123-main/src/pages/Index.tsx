import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PricingSection } from "@/components/PricingSection";
import { GallerySection } from "@/components/GallerySection";
import { ContactForm } from "@/components/ContactForm";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
const Index = () => {
  return <div className="min-h-screen">
      <Hero />
      <ProblemSection />
      <ServicesSection />
      <TestimonialsSection />
      
      
      <ContactForm />
      
      <Footer />
    </div>;
};
export default Index;