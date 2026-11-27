import {
  AlertCircle,
  BookOpen,
  Briefcase,
  CalendarClock,
  CalendarRange,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  FileSignature,
  FileText,
  Globe,
  GraduationCap,
  Handshake,
  IndianRupee,
  Info,
  Lightbulb,
  ListChecks,
  Lock,
  Megaphone,
  MessageSquareText,
  Package,
  RefreshCw,
  Rocket,
  ShieldAlert,
  ShoppingBag,
  Store,
  UserCheck,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceIconName } from '@/config/navigation';

const iconMap = {
  AlertCircle,
  BookOpen,
  Briefcase,
  CalendarClock,
  CalendarRange,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  FileSignature,
  FileText,
  Globe,
  GraduationCap,
  Handshake,
  IndianRupee,
  Info,
  Lightbulb,
  ListChecks,
  Lock,
  Megaphone,
  MessageSquareText,
  Package,
  RefreshCw,
  Rocket,
  ShieldAlert,
  ShoppingBag,
  Store,
  UserCheck,
  Wrench,
  Zap,
} satisfies Record<string, LucideIcon>;

export type AppIconName = keyof typeof iconMap;

export function AppIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: AppIconName;
  className?: string;
}) {
  const IconComponent = iconMap[name];
  return <IconComponent className={className} aria-hidden="true" />;
}

export function ServiceTileIcon({
  name,
  size = 'md',
}: {
  name: ServiceIconName;
  size?: 'sm' | 'md';
}) {
  const tileSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 ${tileSize}`}
      aria-hidden="true"
    >
      <AppIcon name={name} className="h-5 w-5" />
    </span>
  );
}
