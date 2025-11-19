import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin } from "lucide-react";
export const ContactForm = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }
    toast({
      title: "Quote Request Received!",
      description: "We'll get back to you within 24 hours with your custom quote."
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };
  return <section className="py-20 bg-background" id="quote-form">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Ready to Make Your Print Stand Out?
            </h2>
            <p className="text-xl text-muted-foreground">
              Get your free custom quote in minutes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary rounded-full p-3 mt-1">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-foreground">Phone</h3>
                  <p className="text-muted-foreground">Call us anytime</p>
                  <a href="tel:+18005551234" className="text-primary font-semibold hover:underline">592-649-6619

















                </a>
                </div>
              </div>

              

              <div className="flex items-start gap-4">
                <div className="bg-primary rounded-full p-3 mt-1">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-foreground">Address</h3>
                  <p className="text-muted-foreground">Visit our showroom</p>
                  <p className="text-foreground">Guyana, East Bank Demerara, Grove, Market Street                 </p>
                </div>
              </div>

              
            </div>

            
          </div>
        </div>
      </div>
    </section>;
};