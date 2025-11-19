import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
}
export const ServiceCard = ({
  title,
  description,
  image
}: ServiceCardProps) => {
  const scrollToQuote = () => {
    document.getElementById("quote-form")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <Card className="overflow-hidden hover:shadow-elevated transition-all duration-300 cursor-pointer group" onClick={scrollToQuote}>
      
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
          Get Quote
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </CardContent>
    </Card>;
};