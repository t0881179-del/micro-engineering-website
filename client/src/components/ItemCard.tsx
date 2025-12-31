import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ItemCardProps {
  title: string;
  description: string;
  imageUrl: string;
  onLearnMore?: () => void;
}

export default function ItemCard({ title, description, imageUrl, onLearnMore }: ItemCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate h-full flex flex-col" data-testid={`card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <CardHeader className="flex-1">
        <h3 className="text-xl font-semibold">{title}</h3>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
      <CardFooter>
        <Button
          variant="ghost"
          className="w-full justify-between group"
          onClick={onLearnMore}
          data-testid={`button-learn-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}
