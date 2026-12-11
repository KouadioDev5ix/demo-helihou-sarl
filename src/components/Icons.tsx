import { Construction, Droplets, HardHat, Layers, Mountain, UtilityPole } from "lucide-react";
import type { ServiceIcon } from "@/lib/site";

const map = {
  road: Construction,
  pole: UtilityPole,
  brick: Layers,
  drain: Droplets,
  earth: Mountain,
  helmet: HardHat,
} satisfies Record<ServiceIcon, unknown>;

export function ServiceGlyph({ name, className }: { name: ServiceIcon; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} strokeWidth={1.8} />;
}
