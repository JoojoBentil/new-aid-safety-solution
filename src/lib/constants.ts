export const BUSINESS = {
  name: "NEW AID SAFETY SOLUTION",
  shortName: "New Aid Safety Solution",
  tagline: "YOUR SAFETY, OUR PRIORITY",
  description:
    "New Aid Safety Solution provides security technology solutions, helping homes, offices, businesses, and other properties improve their safety through modern security installations.",
  phones: [
    { display: "0242559556", href: "tel:+233242559556", label: "Primary Line" },
    { display: "024557775", href: "tel:024557775", label: "Secondary Line" },
  ],
  whatsappNumber: "233242559556",
  whatsappDisplay: "0242559556",
  email: "Newaidsafety@gmail.com",
  emailHref: "mailto:Newaidsafety@gmail.com",
  instagramUrl:
    "https://www.instagram.com/newaidsafety?evlk=MTRqbTcwajRtaTl2dw==",
  instagramHandle: "@newaidsafety",
  address: "Newaid Safety, Amasaman - Accra, Ghana",
  mapsUrl:
    "https://www.google.com/maps/place/5%C2%B042'22.2%22N+0%C2%B018'18.0%22W/@5.7063506,-0.3080295,16.75z/data=!4m4!3m3!8m2!3d5.7061537!4d-0.3049897?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=5.7061537,-0.3049897&z=16&output=embed",
  placeholders: {
    hours: "Service hours to be confirmed",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export type ServiceSlug = "cctv" | "electric-fence" | "automated-gates";

export interface ServiceItem {
  slug: ServiceSlug;
  id: string;
  title: string;
  shortTitle: string;
  cardDescription: string;
  detailedDescription: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  highlights: string[];
  whatsappTopic: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "cctv",
    id: "cctv",
    title: "CCTV Camera Installation",
    shortTitle: "CCTV Camera Installation",
    cardDescription:
      "Professional CCTV surveillance solutions to help monitor and protect your property.",
    detailedDescription:
      "We supply and install dependable CCTV surveillance systems tailored to homes, offices, shops, warehouses, and commercial facilities. Every installation is planned around strategic camera positioning to cover entrances, perimeters, and critical interior zones, with remote viewing capabilities configured where supported by the installed system.",
    image: "/images/service-cctv.jpg",
    imageAlt:
      "Modern high-definition CCTV surveillance camera installed on a building exterior",
    benefits: [
      "Clear visual monitoring of key entry points, driveways, and interior spaces",
      "Thoughtful camera positioning to reduce blind spots around your property",
      "Scalable surveillance setups for both residential and commercial premises",
      "Remote monitoring capabilities where supported by the installed system",
      "Neat cabling and clean hardware mounting for lasting reliability",
    ],
    highlights: [
      "Security Surveillance",
      "Strategic Camera Positioning",
      "Residential & Commercial CCTV",
      "Remote Monitoring Support",
    ],
    whatsappTopic: "CCTV installation",
  },
  {
    slug: "electric-fence",
    id: "electric-fence",
    title: "Electric Fence Installation",
    shortTitle: "Electric Fence Installation",
    cardDescription:
      "Reliable electric fencing solutions designed to strengthen perimeter security.",
    detailedDescription:
      "Strengthen your property's first line of defence with professionally installed electric perimeter fencing. Designed for residential compounds and commercial properties alike, our installations combine clean structural mounting, properly tensioned conductive lines, and dependable energizer integration to deter unauthorized access.",
    image: "/images/service-fence.jpg",
    imageAlt:
      "Multi-strand electric security fence mounted neatly along a modern concrete perimeter wall",
    benefits: [
      "Strong physical and visual deterrence along perimeter walls",
      "Clean, durable bracket and multi-strand wire installation",
      "Suitable for standalone homes, estates, offices, and commercial facilities",
      "Engineered to integrate cleanly with existing boundary structures",
      "Focused on enhancing overall perimeter security and peace of mind",
    ],
    highlights: [
      "Perimeter Protection",
      "Clean Multi-Strand Installation",
      "Residential Properties",
      "Commercial Security Enhancement",
    ],
    whatsappTopic: "electric fence installation",
  },
  {
    slug: "automated-gates",
    id: "automated-gates",
    title: "Automated Gate Installation",
    shortTitle: "Automated Gate Installation",
    cardDescription:
      "Convenient automated gate solutions for improved access control and property security.",
    detailedDescription:
      "Upgrade your entrance with modern automated gate systems that combine everyday convenience with controlled property access. We install dependable gate motors and automation setups for residential driveways and commercial entrances, allowing smooth, secure entry without leaving your vehicle.",
    image: "/images/service-gate.jpg",
    imageAlt:
      "Modern automated sliding entrance gate with motorized access control at a residential driveway",
    benefits: [
      "Smooth, reliable automatic gate operation for everyday convenience",
      "Improved access control at residential and commercial entrances",
      "Professional gate motor installation and alignment",
      "Reduces the need to manually open gates, especially at night or in bad weather",
      "Tailored automation options for different gate types and usage needs",
    ],
    highlights: [
      "Automatic Gate Systems",
      "Gate Motor Installation",
      "Access Convenience",
      "Residential & Commercial Automation",
    ],
    whatsappTopic: "automated gate installation",
  },
];

export type ProjectCategory =
  | "All"
  | "CCTV Installations"
  | "Electric Fencing"
  | "Automated Gates";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  propertyType: "Residential" | "Commercial";
  description: string;
  image: string;
  imageAlt: string;
  isIllustrative: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "CCTV Installations",
  "Electric Fencing",
  "Automated Gates",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "cctv-nvr-warehouse",
    title: "Multi-Channel NVR Surveillance Control",
    category: "CCTV Installations",
    propertyType: "Commercial",
    description:
      "Live 26-channel NVR surveillance monitor covering facility entrances, warehouses, and perimeter access points.",
    image: "/images/projects/WhatsApp Image 2026-12-17 at 3.47.26 PM.jpeg",
    imageAlt:
      "Multi-channel NVR live CCTV monitoring display covering commercial warehouse and security checkpoints",
    isIllustrative: false,
  },
  {
    id: "fence-stone-residence",
    title: "Residential Perimeter Electric Fence",
    category: "Electric Fencing",
    propertyType: "Residential",
    description:
      "High-tension multi-strand electric fence neatly mounted along a residential stone-clad boundary wall.",
    image: "/images/projects/WhatsApp Image 2026-12-16 at 1.45.32 PM (1).jpeg",
    imageAlt:
      "Multi-strand electric security fence installed atop a residential stone perimeter wall",
    isIllustrative: false,
  },
  {
    id: "gate-wood-slat-sliding",
    title: "Automated Sliding Gate & Motor Setup",
    category: "Automated Gates",
    propertyType: "Residential",
    description:
      "Modern wood-slat and steel sliding gate fitted with a heavy-duty motorized gate opener for smooth driveway access.",
    image: "/images/projects/14e143fe223b860f3826df6d66b2228a.jpg",
    imageAlt:
      "Modern wood-slat and steel automated sliding gate with mounted gate motor on a concrete driveway",
    isIllustrative: false,
  },
  {
    id: "cctv-dahua-control-wall",
    title: "Large-Scale CCTV Monitoring Wall",
    category: "CCTV Installations",
    propertyType: "Commercial",
    description:
      "Dual-display commercial security monitoring wall with multi-camera live views and backup power support.",
    image: "/images/projects/d3227972ea2dee89ea5a0ebf89d241c7.jpg",
    imageAlt:
      "Wall-mounted dual-screen commercial CCTV control display showing live building camera feeds",
    isIllustrative: false,
  },
  {
    id: "fence-boundary-wall-warning",
    title: "Concrete Perimeter Electric Fencing",
    category: "Electric Fencing",
    propertyType: "Residential",
    description:
      "Clean multi-strand electric perimeter fence installation with high-visibility warning signage along a boundary wall.",
    image: "/images/projects/1a8b7d283a6f4f228dad6eb36f9d3a42.jpg",
    imageAlt:
      "Multi-strand electric security fence with warning sign mounted along a concrete perimeter wall",
    isIllustrative: false,
  },
  {
    id: "gate-black-steel-sliding",
    title: "Heavy-Duty Steel Sliding Gate Automation",
    category: "Automated Gates",
    propertyType: "Commercial",
    description:
      "Automated black vertical-slat steel sliding gate complete with ground-mounted motor and weatherproof control housing.",
    image: "/images/projects/a1459bb058d55654fa5590db04202ac3.jpg",
    imageAlt:
      "Black vertical-slat automated steel sliding gate with ground motor unit on a paved entrance",
    isIllustrative: false,
  },
  {
    id: "cctv-tablet-remote-view",
    title: "Remote Mobile & Tablet CCTV Viewing",
    category: "CCTV Installations",
    propertyType: "Residential",
    description:
      "Multi-camera remote monitoring configured on mobile and tablet devices for convenient property visibility.",
    image: "/images/projects/41f3ba4dc229d45be8b356f964c83440.jpg",
    imageAlt:
      "Tablet displaying live four-camera CCTV surveillance feeds alongside security camera hardware",
    isIllustrative: false,
  },
  {
    id: "fence-technician-install",
    title: "High-Tension Perimeter Fence Installation",
    category: "Electric Fencing",
    propertyType: "Commercial",
    description:
      "On-site tensioning and insulator mounting for a tall multi-strand perimeter electric fence system.",
    image: "/images/projects/957e159c8b047469095ffcaa11e70d9a.jpg",
    imageAlt:
      "Technician installing and tensioning multi-strand electric perimeter fence wires",
    isIllustrative: false,
  },
  {
    id: "cctv-commercial-control-center",
    title: "Commercial Multi-Zone Surveillance",
    category: "CCTV Installations",
    propertyType: "Commercial",
    description:
      "Comprehensive multi-zone CCTV monitoring covering parking areas, walkways, and interior commercial spaces.",
    image: "/images/projects/be0f453cb615696290e4d18cd6cc36e3.jpg",
    imageAlt:
      "Multi-screen commercial surveillance display monitoring entrances, walkways, and parking garages",
    isIllustrative: false,
  },
  {
    id: "fence-razor-perimeter",
    title: "Perimeter Razor Coil & Security Barrier",
    category: "Electric Fencing",
    propertyType: "Residential",
    description:
      "Reinforced galvanized razor wire coil barrier installed along perimeter walls and gate tops for added deterrence.",
    image: "/images/projects/WhatsApp Image 2026-12-16 at 1.45.32 PM.jpeg",
    imageAlt:
      "Galvanized concertina razor wire security barrier mounted along a property boundary wall",
    isIllustrative: false,
  },
  {
    id: "cctv-smart-ptz-camera",
    title: "Multi-Lens Smart PTZ Security Camera",
    category: "CCTV Installations",
    propertyType: "Residential",
    description:
      "Wide-coverage multi-lens wireless pan-tilt CCTV camera system with night illumination for flexible monitoring.",
    image: "/images/projects/b3c7acb7c2b72f2d478c1a5ac7dad883.jpg",
    imageAlt:
      "Multi-lens smart wireless pan-tilt security camera kit ready for installation",
    isIllustrative: false,
  },
  {
    id: "cctv-camera-range",
    title: "Dome, Bullet & PTZ Surveillance Systems",
    category: "CCTV Installations",
    propertyType: "Commercial",
    description:
      "Selection of indoor dome, outdoor weatherproof bullet, and pan-tilt CCTV cameras tailored to different site needs.",
    image: "/images/projects/da016930de37772d49002dc4be4e96cd.jpg",
    imageAlt:
      "Range of dome, bullet, wireless, and outdoor pan-tilt CCTV security cameras",
    isIllustrative: false,
  },
];

export const SERVICE_SELECT_OPTIONS = [
  "CCTV Camera Installation",
  "Electric Fence Installation",
  "Automated Gate Installation",
  "General Enquiry",
] as const;

export const PROPERTY_TYPE_OPTIONS = [
  "Residential",
  "Commercial",
  "Industrial",
  "Other",
] as const;
