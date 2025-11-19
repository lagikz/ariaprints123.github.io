import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
export const GallerySection = () => {
  const galleryItems = [{
    image: gallery1,
    title: "Business Card Collection"
  }, {
    image: gallery2,
    title: "Premium Brochures"
  }, {
    image: gallery3,
    title: "Event Posters"
  }, {
    image: gallery4,
    title: "Product Packaging"
  }, {
    image: gallery5,
    title: "Custom Stickers"
  }, {
    image: gallery6,
    title: "Corporate Stationery"
  }];
  return <section className="py-20 bg-muted" id="gallery">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          
          <p className="text-xl text-muted-foreground">
            Real Projects, Real Quality
          </p>
        </div>

        
      </div>
    </section>;
};