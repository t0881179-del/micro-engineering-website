import { Card, CardContent } from "@/components/ui/card";
import { Plane, Car, Heart, Cpu, Shield, Zap, Cog, Factory } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Industry } from "@shared/schema";

const iconMap: Record<string, any> = { Car, Plane, Heart, Cpu, Shield, Zap, Cog, Factory };

export default function IndustriesSection() {
  const { data: industries } = useQuery<Industry[]>({ queryKey: ["/api/industries"] });
  const hasIndustries = industries && industries.length > 0;

  if (!hasIndustries) {
    return null;
  }

  return (
    <section className="py-16 md:py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">Industries We Serve</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our precision manufacturing solutions serve diverse industries with exacting standards
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {industries.map((industry, index) => {
            const IconComponent = iconMap[industry.icon] || Cog;
            return (
              <Card key={industry.id} className="hover-elevate" data-testid={`card-industry-${index}`}>
                <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                  <div className="h-12 w-12 bg-primary/10 rounded-md flex items-center justify-center">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{industry.name}</h3>
                    <p className="text-sm text-muted-foreground">{industry.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
