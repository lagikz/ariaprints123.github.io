import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
export const PricingSection = () => {
  const pricingExamples = [{
    title: "Business Cards",
    quantity: "500 cards",
    price: "$45",
    features: ["Premium cardstock", "Full color both sides", "Multiple finishes available", "Free design review"]
  }, {
    title: "Flyers (A4)",
    quantity: "500 flyers",
    price: "$90",
    features: ["Vibrant full color", "Single or double-sided", "Multiple paper weights", "Same-day available"],
    popular: true
  }, {
    title: "Posters (24x36\")",
    quantity: "Per poster",
    price: "$20",
    features: ["Large format quality", "Indoor or outdoor", "Bulk discounts", "Roll-up stands available"]
  }];
  const scrollToQuote = () => {
    document.getElementById("quote-form")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section className="py-20 bg-background">
      
    </section>;
};