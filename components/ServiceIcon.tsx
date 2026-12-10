import {
  Code,
  Settings,
  Smartphone,
  ShoppingBag,
  Megaphone,
  TrendingUp,
  Globe,
  Star,
  Shield,
  Zap,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

const ICON_MAP = {
  code: Code,
  settings: Settings,
  smartphone: Smartphone,
  shopping: ShoppingBag,
  megaphone: Megaphone,
  trending: TrendingUp,
  globe: Globe,
  star: Star,
  shield: Shield,
  zap: Zap,
};

export function ServiceIcon({
  name,
  size = 20,
  className = "text-[#D4AF37]",
}: {
  name: ServiceIconKey;
  size?: number;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Code;
  return <Icon size={size} className={className} />;
}
