import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director, TechStart Inc.",
      content: "PrintWorks transformed our conference materials! The banners were stunning and ready the same day. Their attention to detail and customer service is unmatched.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Small Business Owner",
      content: "I've tried 5 different print shops, and PrintWorks is by far the best. The color accuracy is perfect, and their prices are incredibly fair. Highly recommend!",
      rating: 5
    },
    {
      name: "Emma Davis",
      role: "Event Coordinator",
      content: "Fast, professional, and affordable. PrintWorks has become our go-to for all event materials. The preflight check saved us from a costly mistake!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground">
            Don't just take our word for it
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-card">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
