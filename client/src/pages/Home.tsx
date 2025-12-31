import Hero from "@/components/Hero";
import IndustriesSection from "@/components/IndustriesSection";
import ItemCard from "@/components/ItemCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import productsImage from "@assets/generated_images/Products_precision_components_3e92c936.png";
import solutionsImage from "@assets/generated_images/Custom_solutions_tooling_447de716.png";
import servicesImage from "@assets/generated_images/CNC_machining_services_4cf99256.png";
import galleryImage from "@assets/generated_images/Gallery_precision_parts_6216fed0.png";

export default function Home() {
  const featuredProducts = [
    {
      title: "Precision Components",
      description: "High-tolerance machined parts for critical applications with superior quality control.",
      imageUrl: productsImage,
    },
    {
      title: "Custom Tooling",
      description: "Specialized tools designed and manufactured to your exact specifications.",
      imageUrl: solutionsImage,
    },
    {
      title: "CNC Machining",
      description: "Advanced multi-axis CNC machining for complex geometries and tight tolerances.",
      imageUrl: servicesImage,
    },
  ];

  return (
    <>
      <Hero />
      <IndustriesSection />
      
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">Our Capabilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive manufacturing solutions backed by decades of experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((item, index) => (
              <ItemCard
                key={index}
                title={item.title}
                description={item.description}
                imageUrl={item.imageUrl}
                onLearnMore={() => console.log(`Learn more: ${item.title}`)}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" data-testid="button-view-all">
                View All Products & Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                Why Choose ToolRoom?
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">25+ Years of Excellence</h3>
                  <p className="text-muted-foreground">
                    Trusted partner for precision manufacturing across multiple industries.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">ISO Certified Quality</h3>
                  <p className="text-muted-foreground">
                    Rigorous quality control processes ensuring consistent, reliable results.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Advanced Technology</h3>
                  <p className="text-muted-foreground">
                    State-of-the-art CNC equipment and modern manufacturing techniques.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Custom Solutions</h3>
                  <p className="text-muted-foreground">
                    Tailored manufacturing solutions designed to meet your specific needs.
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <Link href="/about">
                  <Button variant="outline" size="lg" data-testid="button-about">
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-md">
              <img
                src={galleryImage}
                alt="Manufacturing capabilities"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Get in touch with our team to discuss your manufacturing needs
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" data-testid="button-cta-contact">
              Request a Quote Today
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
