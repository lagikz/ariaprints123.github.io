import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Leaf, DollarSign } from "lucide-react";
import heroImage from "@/assets/hero-print-mockup.jpg";
export const Hero = () => {
  const scrollToQuote = () => {
    document.getElementById("quote-form")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  const scrollToGallery = () => {
    document.getElementById("gallery")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section className="relative min-h-[90vh] flex items-center bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img src={heroImage} alt="Professional printing materials" className="w-full h-full object-cover" />
      </div>
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Print That Stands Out – Fast, Affordable, Professional!
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-95 leading-relaxed">
            From business cards to banners, PrintWorks delivers premium quality prints with lightning-fast turnaround. Local pickup or delivery. No hassle, no stress.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 shadow-elevated" onClick={scrollToQuote}>
              Get Your Free Quote Now
            </Button>
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
              <a href="https://www.tiktok.com/@ariaprintcity/video/7574143284948372792" target="_blank" rel="noopener noreferrer">
                See Our Work
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto">
            {[{
            icon: Clock,
            text: "Same-day pickup"
          }, {
            icon: CheckCircle2,
            text: "Free preflight check"
          }, {
            icon: Leaf,
            text: "Eco-friendly options"
          }, {
            icon: DollarSign,
            text: "Bulk discounts"
          }].map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2 p-4 rounded-lg bg-background/10 backdrop-blur-sm">
              <item.icon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">{item.text}</span>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>;
};