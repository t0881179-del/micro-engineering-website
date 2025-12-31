import ItemCard from "@/components/ItemCard";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";
import { Loader2 } from "lucide-react";
import productsImage from "@assets/generated_images/Products_precision_components_3e92c936.png";

export default function Products() {
  const { data: products, isLoading, isError } = useQuery<Product[]>({ queryKey: ["/api/products"] });
  
  const hasProducts = products && products.length > 0;

  return (
    <div>
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Discover our comprehensive range of precision-manufactured products designed to meet the exacting standards of modern industry.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div>
          ) : !hasProducts ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No products available at the moment.</p>
              <p className="text-sm text-muted-foreground">Please check back later or contact us for more information.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ItemCard
                  key={product.id}
                  title={product.title}
                  description={product.description}
                  imageUrl={product.imageUrl}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
