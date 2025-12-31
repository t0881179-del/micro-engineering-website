import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import type { GalleryImage } from "@shared/schema";
import { Loader2 } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: galleryItems, isLoading } = useQuery<GalleryImage[]>({ queryKey: ["/api/gallery"] });
  const hasItems = galleryItems && galleryItems.length > 0;

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "aerospace", label: "Aerospace" },
    { id: "automotive", label: "Automotive" },
    { id: "medical", label: "Medical" },
    { id: "industrial", label: "Industrial" },
    { id: "electronics", label: "Electronics" },
  ];

  const filteredItems = !hasItems ? [] : activeFilter === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div>
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Project Gallery</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mb-8">
              Explore our portfolio of completed projects showcasing our precision manufacturing capabilities across various industries.
            </p>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeFilter === category.id ? "default" : "outline"}
                  onClick={() => setActiveFilter(category.id)}
                  data-testid={`button-filter-${category.id}`}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div>
          ) : !hasItems ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No gallery images available at the moment.</p>
              <p className="text-sm text-muted-foreground">Please check back later to see our work.</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden cursor-pointer hover-elevate"
                  onClick={() => setSelectedImage(item.imageUrl)}
                  data-testid={`card-gallery-${item.id}`}
                >
                  <div className="aspect-square overflow-hidden relative group">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "/placeholder.jpg")} />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <p className="text-white text-sm font-medium">{item.title}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          {selectedImage && <img src={selectedImage} alt="Gallery item" className="w-full h-auto rounded-md" />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
