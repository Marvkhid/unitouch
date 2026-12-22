import { Flower2, Sparkles, Scissors, Wand2, Crown, Droplets } from "lucide-react";
import type { ServiceCategory } from "@/data/services";

const icons = {
  Flower2,
  Sparkles,
  Scissors,
  Wand2,
  Crown,
  Droplets,
};

export function CategoryIcon({
  name,
  size = 20,
  className = "",
}: {
  name: ServiceCategory["icon"];
  size?: number;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon size={size} className={className} />;
}
