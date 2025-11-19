import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
export const CTASection = () => {
  const scrollToQuote = () => {
    document.getElementById("quote-form")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section className="py-20 bg-gradient-accent">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-accent-foreground">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Don't Wait – Get Professional Prints Today
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Same-day turnaround available. Free preflight check. Premium quality guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" onClick={scrollToQuote}>
              Get Your Free Quote Now
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent border-2 border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent" asChild>
              
            </Button>
          </div>
        </div>
      </div>
    </section>;
};