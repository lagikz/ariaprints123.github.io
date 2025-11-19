import { ServiceCard } from "./ServiceCard";
import businessCardsImg from "@/assets/service-business-cards.jpg";
import flyersImg from "@/assets/service-flyers.jpg";
import postersImg from "@/assets/service-posters.jpg";
import stickersImg from "@/assets/service-stickers.jpg";
import bookletsImg from "@/assets/service-booklets.jpg";
import packagingImg from "@/assets/service-packaging.jpg";

export const ServicesSection = () => {
  const services = [
    {
      title: "Business Cards",
      description: "Matte, glossy, premium stocks – make your first impression count",
      image: businessCardsImg
    },
    {
      title: "Flyers & Brochures",
      description: "Single/double-sided, tri-fold, perfect for promotions and events",
      image: flyersImg
    },
    {
      title: "Posters & Banners",
      description: "Indoor/outdoor, vinyl, roll-up stands for maximum visibility",
      image: postersImg
    },
    {
      title: "Stickers & Labels",
      description: "Kiss-cut, waterproof, custom shapes for any application",
      image: stickersImg
    },
    {
      title: "Booklets & Manuals",
      description: "Saddle-stitched, perfect bound for professional documentation",
      image: bookletsImg
    },
    {
      title: "Custom Packaging",
      description: "Boxes, sleeves, retail-ready packaging for your products",
      image: packagingImg
    }
  ];

  return (
    <section className="py-20 bg-background" id="services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Printing Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whatever You Need, We've Got You Covered
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};
