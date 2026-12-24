import {
  Brush,
  Crown,
  Droplets,
  Eye,
  Flower2,
  Footprints,
  Gem,
  Hand,
  Heart,
  Scissors,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const map: Record<ServiceIconName, LucideIcon> = {
  Flower2,
  Droplets,
  Footprints,
  Hand,
  Scissors,
  Eye,
  Brush,
  Gem,
  Crown,
  Sparkles,
  Heart,
  Stethoscope,
};

export function CategoryIcon({
  name,
  size = 18,
  className = "",
}: {
  name: ServiceIconName;
  size?: number;
  className?: string;
}) {
  const Icon = map[name] ?? Sparkles;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
