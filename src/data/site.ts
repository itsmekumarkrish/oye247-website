export interface ShowcaseMetric {
  label: string;
  value: string;
  delta: string;
}

export interface ShowcaseRow {
  title: string;
  meta: string;
  status: string;
}

export interface BentoTile {
  title: string;
  subtitle: string;
  value: string;
  highlighted?: boolean;
}

export interface SoftwareScreen {
  id: "pos" | "master" | "ai";
  tabLabel: string;
  code: string;
  desktopTitle: string;
  desktopBadge: string;
  desktopTiles: BentoTile[];
  desktopStatusLine: string;
  desktopStatusTag: string;
  desktopFooterLeft: string;
  desktopFooterRight: string;
  desktopChips?: string[];
  mobileTitle: string;
  mobileBadge: string;
  mobileHighlightLabel: string;
  mobileHighlightValue: string;
  mobileSubRows: { label: string; value: string }[];
  bottomTitle: string;
  bottomSubtitle: string;
  bottomBadge: string;
  bottomMeta: string[];
}

export interface CapabilityItem {
  number: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  tags: string[];
  icon: "layers" | "server" | "cloud" | "cpu";
}

export type StackCategory = "all" | "pos" | "ordering" | "hardware" | "ai";

export interface TechItem {
  name: string;
  category: Exclude<StackCategory, "all">;
  role: string;
  spec: string;
}

export interface ProcessStage {
  step: string;
  code: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export const SITE_META = {
  brand: "OyeHQ",
  domain: "oyehq.com",
  department: "POS & Business Software Suite",
  email: "hello@oyehq.com",
  location: "Built in India · Serving Restaurants & SMBs",
  status: "POS · QR · MULTI-OUTLET · AI",
};

export const NAV_LINKS = [
  { href: "#capabilities", code: "01", label: "Products" },
  { href: "#stack", code: "02", label: "Ecosystem" },
  { href: "#process", code: "03", label: "Outlets" },
  { href: "#contact", code: "04", label: "Book Demo" },
] as const;

export const HERO_METRICS = [
  { value: "3-Click POS", label: "Billing & KOT" },
  { value: "Win + Android", label: "Desktop & Mobile" },
  { value: "58 / 80mm", label: "BLE · USB · LAN" },
] as const;

export const HERO_TRUST_STRIP = [
  "Windows Cashier & Owner .exe",
  "Native Android .apk",
  "58/80mm BLE · USB · LAN Print",
  "24/7 WhatsApp & Voice AI",
] as const;

export const SOFTWARE_SCREENS: SoftwareScreen[] = [
  {
    id: "pos",
    tabLabel: "POS & QR Billing",
    code: "SUITE // 01",
    desktopTitle: "Desktop Counter POS",
    desktopBadge: "WINDOWS",
    desktopTiles: [
      { title: "Jaggery Coffee", subtitle: "2× in #418", value: "₹30", highlighted: true },
      { title: "Jaggery Tea", subtitle: "Beverage", value: "₹25" },
      { title: "Masala Maggi", subtitle: "Quick Bite", value: "₹60" },
      { title: "Peri Peri Fries", subtitle: "1× in #418", value: "₹90", highlighted: true },
    ],
    desktopChips: ["CASH", "UPI", "QR", "KDS"],
    desktopStatusLine: "Table 04 QR synced · KOT routed to Kitchen",
    desktopStatusTag: "LIVE",
    desktopFooterLeft: "Bill #418 · Total ₹150",
    desktopFooterRight: "Print 58/80mm →",
    mobileTitle: "Mobile QR & Android",
    mobileBadge: "APK",
    mobileHighlightLabel: "Table 04 QR",
    mobileHighlightValue: "₹55 · 2 Items",
    mobileSubRows: [
      { label: "Menu Language", value: "EN / ಕನ್ನಡ" },
      { label: "Kitchen Routing", value: "Synced" },
    ],
    bottomTitle: "WhatsApp & Voice AI",
    bottomSubtitle: "24/7 bookings & CRM sync",
    bottomBadge: "LIVE",
    bottomMeta: ["Auto Replies", "Table Alerts"],
  },
  {
    id: "master",
    tabLabel: "Master HQ",
    code: "SUITE // 02",
    desktopTitle: "Multi-Outlet Owner Hub",
    desktopBadge: "MASTER HQ",
    desktopTiles: [
      { title: "Cash Collection", subtitle: "POS Drawer", value: "₹18,420", highlighted: true },
      { title: "Online / UPI", subtitle: "Verified", value: "₹24,950", highlighted: true },
      { title: "QR Self-Order", subtitle: "38 Tables", value: "₹12,180" },
      { title: "Active Outlets", subtitle: "Menu Synced", value: "04 Live" },
    ],
    desktopChips: ["DAILY", "GST", "CSV", "PDF"],
    desktopStatusLine: "All 4 outlet terminals & menus reconciled",
    desktopStatusTag: "SYNCED",
    desktopFooterLeft: "Net Sales · ₹55,550",
    desktopFooterRight: "Export Statement →",
    mobileTitle: "Owner Mobile Pulse",
    mobileBadge: "MOBILE",
    mobileHighlightLabel: "All Branches",
    mobileHighlightValue: "312 Orders",
    mobileSubRows: [
      { label: "Flagship Outlet", value: "194 Orders" },
      { label: "Menu Push", value: "2.1s Sync" },
    ],
    bottomTitle: "Role & PIN Security",
    bottomSubtitle: "Cashier, Kitchen & Admin locks",
    bottomBadge: "SYNCED",
    bottomMeta: ["Offline Queue", "Audit Trail"],
  },
  {
    id: "ai",
    tabLabel: "WhatsApp & AI",
    code: "SUITE // 03",
    desktopTitle: "AI Orders, Voice & CRM",
    desktopBadge: "AI ENGINE",
    desktopTiles: [
      { title: "Leads Qualified", subtitle: "+28% this week", value: "412", highlighted: true },
      { title: "Avg Reply", subtitle: "24/7 WhatsApp", value: "1.4s" },
      { title: "Voice Answer", subtitle: "Auto Callbacks", value: "94.2%", highlighted: true },
      { title: "Bookings Sync", subtitle: "Calendar + POS", value: "100%" },
    ],
    desktopChips: ["WHATSAPP", "VOICE", "CRM", "ALERTS"],
    desktopStatusLine: "Table for 4 confirmed via WhatsApp in 1.2s",
    desktopStatusTag: "ACTIVE",
    desktopFooterLeft: "18 Active Automation Flows",
    desktopFooterRight: "Open Console →",
    mobileTitle: "WhatsApp AI Agent",
    mobileBadge: "BOT",
    mobileHighlightLabel: "Table Booking",
    mobileHighlightValue: "Instant",
    mobileSubRows: [
      { label: "Booking", value: "4 Guests · 8 PM" },
      { label: "POS Status", value: "Booked ✓" },
    ],
    bottomTitle: "Biometric & Team Alerts",
    bottomSubtitle: "Attendance logs + Google Chat",
    bottomBadge: "ACTIVE",
    bottomMeta: ["Shift Sync", "Lead Cards"],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: "01",
    code: "PRODUCT // 01",
    title: "OyeHQ Counter POS & Kitchen KDS",
    description:
      "Fast 3-click billing built for peak rush hours. Works offline or online across Windows touchscreens, laptops, and Android tablets.",
    deliverables: [
      "Instant bill & Kitchen Order Ticket (KOT) routing",
      "Cash, UPI, Card & QR payment split reconciliation",
      "Offline order queue with automatic cloud sync",
    ],
    tags: ["3-Click Billing", "Offline Mode", "KDS", "Windows EXE"],
    icon: "layers",
  },
  {
    number: "02",
    code: "PRODUCT // 02",
    title: "QR Self-Ordering & Bilingual Menus",
    description:
      "Turn every table and counter standee into a zero-commission digital ordering channel with multi-language support (English, Kannada & more).",
    deliverables: [
      "Scan-and-order mobile menu with live cart & UPI",
      "Custom outlet branding, Pure Veg badges & QR stands",
      "Real-time menu, pricing & out-of-stock toggles",
    ],
    tags: ["QR Ordering", "EN / ಕನ್ನಡ", "Zero Commission", "PWA"],
    icon: "server",
  },
  {
    number: "03",
    code: "PRODUCT // 03",
    title: "Master HQ, Statements & Printing",
    description:
      "Manage one flagship cafe or twenty branches from a single command hub—complete with daily ledger statements and 58/80mm thermal printing.",
    deliverables: [
      "Multi-outlet Master HQ with branch PIN & role locks",
      "Direct 58mm & 80mm Bluetooth, USB & LAN ESC/POS printing",
      "Day-by-day settlement statements & CSV/PDF exports",
    ],
    tags: ["Multi-Outlet", "58/80mm Print", "Statements", "Role PINs"],
    icon: "cloud",
  },
  {
    number: "04",
    code: "PRODUCT // 04",
    title: "WhatsApp AI, Voice & Staff Ops",
    description:
      "Automate customer support, table bookings, lead qualification, and staff attendance with OyeHQ's connected AI & workforce tools.",
    deliverables: [
      "24/7 WhatsApp & AI voice agents for orders and leads",
      "CRM pipelines with Google Chat & Slack alerts",
      "Biometric attendance & shift tracking integration",
    ],
    tags: ["WhatsApp AI", "Voice Agents", "CRM", "Attendance"],
    icon: "cpu",
  },
];

export const STACK_FILTERS: { id: StackCategory; label: string }[] = [
  { id: "all", label: "All Modules" },
  { id: "pos", label: "POS & Billing" },
  { id: "ordering", label: "QR & Master HQ" },
  { id: "hardware", label: "Apps & Hardware" },
  { id: "ai", label: "AI & Operations" },
];

export const TECH_STACK: TechItem[] = [
  {
    name: "3-Click Counter POS",
    category: "pos",
    role: "Lightning-fast billing terminal",
    spec: "Dine-in · Takeaway · Discounts",
  },
  {
    name: "Kitchen Display (KDS)",
    category: "pos",
    role: "Live prep queue & order alerts",
    spec: "Voice chime · Status sync",
  },
  {
    name: "Payment Reconciliation",
    category: "pos",
    role: "Exact Cash, UPI & QR tracking",
    spec: "Shift close · Audit logs",
  },
  {
    name: "Offline Sync Engine",
    category: "pos",
    role: "Never stop billing if Wi-Fi drops",
    spec: "Local queue · Auto-recovery",
  },
  {
    name: "Bilingual QR Menu",
    category: "ordering",
    role: "Mobile self-order for every table",
    spec: "English · Kannada · Custom UI",
  },
  {
    name: "Menu & Stock Manager",
    category: "ordering",
    role: "Instant item & price overrides",
    spec: "Photo upload · Category icons",
  },
  {
    name: "Master HQ Command",
    category: "ordering",
    role: "Multi-outlet owner dashboard",
    spec: "Clone menus · Outlet switches",
  },
  {
    name: "Settlement Statements",
    category: "ordering",
    role: "Clean day-wise & custom reports",
    spec: "GST-ready · CSV / PDF export",
  },
  {
    name: "Windows Cashier & Owner",
    category: "hardware",
    role: "Standalone Windows .exe apps",
    spec: "Auto-sync · Fullscreen POS",
  },
  {
    name: "Native Android App",
    category: "hardware",
    role: "Dedicated Android APK wrapper",
    spec: "Camera upload · Sound alerts",
  },
  {
    name: "58/80mm Thermal Print",
    category: "hardware",
    role: "Direct ESC/POS receipt & KOT print",
    spec: "Bluetooth · USB · LAN 9100",
  },
  {
    name: "PIN & Role Access",
    category: "hardware",
    role: "Cashier, Kitchen & Admin guards",
    spec: "Per-outlet PINs · Master lock",
  },
  {
    name: "WhatsApp AI Agent",
    category: "ai",
    role: "Automated ordering & lead capture",
    spec: "Meta Cloud API · 24/7 replies",
  },
  {
    name: "AI Voice Caller",
    category: "ai",
    role: "Instant callbacks & reservations",
    spec: "Low latency · Transcripts",
  },
  {
    name: "CRM & Team Alerts",
    category: "ai",
    role: "Lead routing & dispatch cards",
    spec: "Google Chat · Slack · Webhooks",
  },
  {
    name: "Biometric Attendance",
    category: "ai",
    role: "Shift & workforce time tracking",
    spec: "Device sync · Daily summaries",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    code: "CAFES & QSR",
    title: "Cafes, Bakeries & Quick Service",
    duration: "Setup in 24h",
    description:
      "Fast counter billing, 58/80mm KOT printing, bilingual QR menus, and high-speed UPI checkout built for busy rush hours.",
    output: "POS + QR Menu + Thermal Print",
  },
  {
    step: "02",
    code: "DINE-IN",
    title: "Restaurants & Cloud Kitchens",
    duration: "Multi-Station",
    description:
      "Separate Counter POS and Kitchen Display screens with voice order chimes, table QR stands, and accurate day-end reports.",
    output: "Counter + KDS + Daily Ledger",
  },
  {
    step: "03",
    code: "CHAINS",
    title: "Multi-Outlet Brands & Franchises",
    duration: "Master HQ",
    description:
      "Manage multiple branches from one Owner Hub—push menu updates, control cashier permissions, and compare outlet sales live.",
    output: "Centralized Owner Command Hub",
  },
  {
    step: "04",
    code: "GROWTH & AI",
    title: "Hospitality, Stays & SMB Teams",
    duration: "24/7 Automation",
    description:
      "Layer on WhatsApp AI bots, voice callers, CRM lead routing, and biometric staff tracking so every inquiry converts.",
    output: "WhatsApp AI + Voice + CRM",
  },
];

export const ENGAGEMENT_MODELS = [
  {
    code: "PLAN // 01",
    title: "Single Outlet POS + QR",
    detail: "Counter POS, Kitchen Display, Bilingual QR Menu & 58/80mm printer setup.",
  },
  {
    code: "PLAN // 02",
    title: "Multi-Outlet Master HQ",
    detail: "Owner console, Windows & Android apps, daily statements & branch controls.",
  },
  {
    code: "PLAN // 03",
    title: "POS + WhatsApp & Voice AI",
    detail: "Full restaurant/business suite with 24/7 AI lead & booking automation.",
  },
] as const;
