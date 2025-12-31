import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Hero_manufacturing_floor_image_0665f254.png";

export default function Hero() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern tool room manufacturing facility"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Precision Tool Room Manufacturing
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Delivering excellence in precision manufacturing and custom tooling solutions for over 25 years. ISO certified with cutting-edge technology.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-primary border border-primary-border" data-testid="button-hero-quote">
                Request a Quote
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="backdrop-blur-sm bg-white/10 border-white/20 text-white hover:bg-white/20" data-testid="button-hero-learn">
                Learn More
              </Button>
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-sm">
            <div>
              <span className="font-bold text-2xl block">25+</span>
              <span className="text-white/80">Years Experience</span>
            </div>
            <div>
              <span className="font-bold text-2xl block">ISO</span>
              <span className="text-white/80">Certified</span>
            </div>
            <div>
              <span className="font-bold text-2xl block">500+</span>
              <span className="text-white/80">Projects Completed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
