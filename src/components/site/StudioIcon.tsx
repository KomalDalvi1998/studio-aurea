import {
  Armchair,
  Building2,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Flower2,
  Gem,
  HardHat,
  Home,
  KeyRound,
  LampDesk,
  Leaf,
  Lightbulb,
  PencilLine,
  PhoneCall,
  Ruler,
  Sofa,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  sofa: Sofa,
  gem: Gem,
  leaf: Leaf,
  clock: Clock,
  lamp: LampDesk,
  building: Building2,
  ruler: Ruler,
  key: KeyRound,
  home: Home,
  armchair: Armchair,
  lightbulb: Lightbulb,
  flower: Flower2,
  users: Users,
  trophy: Trophy,
  phone: PhoneCall,
  clipboard: ClipboardList,
  pencil: PencilLine,
  file: FileText,
  hardhat: HardHat,
  check: CheckCircle2,
};

export function StudioIcon({
  name,
  className,
  strokeWidth = 1.25,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = map[name] ?? Sparkles;
  return <Icon aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}


/** Wordmark monogram used in the navbar and footer. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {/* Main architectural A */}
      <path
        d="M24 4 L5 44"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="square"
      />
      <path
        d="M24 4 L43 44"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="square"
      />

      {/* Stronger crossbar */}
      <path
        d="M13.5 27 H34.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

