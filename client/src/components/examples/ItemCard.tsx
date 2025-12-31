import ItemCard from "../ItemCard";
import heroImage from "@assets/generated_images/Products_precision_components_3e92c936.png";

export default function ItemCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ItemCard
        title="Precision Components"
        description="High-quality machined parts manufactured to exact specifications with tight tolerances."
        imageUrl={heroImage}
        onLearnMore={() => console.log("Learn more clicked")}
      />
    </div>
  );
}
