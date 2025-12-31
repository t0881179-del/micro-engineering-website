import ItemCard from "@/components/ItemCard";
import { useQuery } from "@tanstack/react-query";
import type { Solution } from "@shared/schema";
import { Loader2 } from "lucide-react";

export default function Solutions() {
  const { data: solutions, isLoading } = useQuery<Solution[]>({ queryKey: ["/api/solutions"] });
  const hasSolutions = solutions && solutions.length > 0;

  return (
    <div>
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Custom Solutions</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Tailored manufacturing solutions designed to address your unique challenges and optimize your production processes.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div>
          ) : !hasSolutions ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No solutions available at the moment.</p>
              <p className="text-sm text-muted-foreground">Please check back later or contact us for more information.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutions.map((solution) => (
                <ItemCard key={solution.id} title={solution.title} description={solution.description} imageUrl={solution.imageUrl} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
