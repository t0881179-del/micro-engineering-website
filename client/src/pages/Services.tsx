import ItemCard from "@/components/ItemCard";
import { useQuery } from "@tanstack/react-query";
import type { Service } from "@shared/schema";
import { Loader2 } from "lucide-react";

export default function Services() {
  const { data: services, isLoading } = useQuery<Service[]>({ queryKey: ["/api/services"] });
  const hasServices = services && services.length > 0;

  return (
    <div>
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Professional manufacturing services delivered by experienced technicians using state-of-the-art equipment.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div>
          ) : !hasServices ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No services available at the moment.</p>
              <p className="text-sm text-muted-foreground">Please check back later or contact us for more information.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ItemCard key={service.id} title={service.title} description={service.description} imageUrl={service.imageUrl} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
