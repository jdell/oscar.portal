import {
  Building2,
  Users,
  HeartPulse,
  Stethoscope,
  Shield,
  MapPin,
  Lock,
  BarChart3,
  Settings,
  ClipboardList,
  LayoutDashboard,
  Map,
  Tag,
  PhoneCall,
  Hash,
  Send,
  KeyRound,
  LineChart,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  matches?: (pathname: string) => boolean;
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    matches: (p) => p === "/" || p.startsWith("/dashboard"),
  },
  {
    label: "Agencies",
    href: "/agencies",
    icon: Building2,
    matches: (p) => p.startsWith("/agencies"),
  },
  {
    label: "Staff",
    href: "/staff",
    icon: Users,
    matches: (p) => p.startsWith("/staff"),
  },
  {
    label: "Resources",
    href: "/resources",
    icon: HeartPulse,
    matches: (p) => p.startsWith("/resources"),
  },
  {
    label: "Providers",
    href: "/providers",
    icon: Stethoscope,
    matches: (p) => p.startsWith("/providers"),
  },
  {
    label: "Insurers",
    href: "/insurers",
    icon: Shield,
    matches: (p) => p.startsWith("/insurers"),
  },
  {
    label: "Locations",
    href: "/locations",
    icon: MapPin,
    matches: (p) => p.startsWith("/locations"),
  },
  {
    label: "Counties",
    href: "/counties",
    icon: Map,
    matches: (p) => p.startsWith("/counties"),
  },
  {
    label: "Surveys",
    href: "/surveys",
    icon: ClipboardList,
    matches: (p) => p.startsWith("/surveys"),
  },
  {
    label: "Referral reasons",
    href: "/referral-reasons",
    icon: Tag,
    matches: (p) => p.startsWith("/referral-reasons"),
  },
  {
    label: "Client referrals",
    href: "/client-referrals",
    icon: Send,
    matches: (p) => p.startsWith("/client-referrals"),
  },
  {
    label: "Follow-up reasons",
    href: "/follow-up-reasons",
    icon: PhoneCall,
    matches: (p) => p.startsWith("/follow-up-reasons"),
  },
  {
    label: "Counters",
    href: "/counters",
    icon: Hash,
    matches: (p) => p.startsWith("/counters"),
  },
  {
    label: "Permissions",
    href: "/permissions",
    icon: Lock,
    matches: (p) => p.startsWith("/permissions"),
  },
  {
    label: "API keys",
    href: "/api-keys",
    icon: KeyRound,
    matches: (p) => p.startsWith("/api-keys"),
  },
  {
    label: "Reports",
    href: "/reports",
    icon: BarChart3,
    matches: (p) => p.startsWith("/reports"),
    children: [
      {
        label: "Outcomes",
        href: "/reports/outcomes",
        icon: LineChart,
        matches: (p) => p.startsWith("/reports/outcomes"),
      },
      {
        label: "Equity & reach",
        href: "/reports/equity-reach",
        icon: Users,
        matches: (p) => p.startsWith("/reports/equity-reach"),
      },
      {
        label: "Operations & quality",
        href: "/reports/operations",
        icon: Wrench,
        matches: (p) => p.startsWith("/reports/operations"),
      },
    ],
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    matches: (p) => p.startsWith("/settings"),
  },
];
