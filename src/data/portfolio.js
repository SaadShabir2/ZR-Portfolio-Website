export const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Studios' },
  { href: '#certifications', label: 'Credentials' },
];

export const CONTACT_INFO = {
  location: 'Mohali & Chandigarh, India',
  locationSub: 'Available for projects worldwide',
  email: 'z.rafiqi02@gmail.com',
  phone: '+91 82648 31899',
  languages: ['English', 'Hindi', 'Urdu', 'Kashmiri'],
};

export const PHILOSOPHY_ITEMS = [
  {
    num: '01',
    title: 'Listen First',
    description:
      'Every room begins with how you live or work — turning real routines and taste into a clear spatial brief.',
  },
  {
    num: '02',
    title: 'Design With Precision',
    description:
      'Clean layouts, realistic 3D visuals, and thoughtful material palettes that balance beauty with everyday function.',
  },
  {
    num: '03',
    title: 'Execute to Standard',
    description:
      'Close vendor, contractor, and site coordination so the finished space stays faithful to the approved design.',
  },
];

export const STATS = [
  { target: 4, suffix: '', label: 'Design Firms & Studios', pct: 80 },
  { target: 15, suffix: '', label: 'Curated Projects', pct: 88 },
  { target: 100, suffix: '%', label: 'Client Focus', pct: 100 },
  { target: 5, suffix: '', label: 'Design Certifications', pct: 100 },
];

export const EXPERIENCES = [
  {
    current: true,
    period: 'Oct 2026 – Present',
    role: 'Senior Interior Designer',
    company: 'Spacewood',
    city: 'Mohali, Punjab',
    area: 'Sector 82, JLPL Industrial Area',
  },
  {
    current: false,
    period: 'Nov 2024 – Oct 2026',
    role: 'Senior Interior Designer',
    company: 'Livspace – Home Interiors',
    city: 'Chandigarh, India',
    area: 'Residential Interiors',
    badge: 'Performance Champion',
  },
  {
    current: false,
    period: 'Jul 2024 – Nov 2024',
    role: 'Interior Design Intern',
    company: "Layman's Architecture",
    city: 'Srinagar, J&K',
    area: 'Architecture & Interiors',
  },
  {
    current: false,
    period: 'Jul 2023 – Aug 2023',
    role: 'Interior Design Intern',
    company: 'Tahiliani Homes',
    city: 'Delhi, India',
    area: 'Luxury Design Studio',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science (B.Sc.) – Interior Design',
  institution: 'Chandigarh University, Mohali, India',
  period: '2021 – 2024',
};

export const TICKER_ITEMS = [
  'AutoCAD 2D',
  'SketchUp 3D',
  'Lumion',
  'Space Planning',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Corel',
  '3D Visualization',
];

export const SERVICES = [
  {
    num: '01',
    icon: 'Home',
    title: 'Residential Interiors',
    description:
      'Tailored homes across 1BHK, 2BHK, 3BHK, studio apartments, and luxury bungalows.',
    tags: ['Apartments', 'Bungalows', 'Space Planning'],
  },
  {
    num: '02',
    icon: 'Building2',
    title: 'Commercial Spaces',
    description:
      'Brand-aligned interiors for boutiques, offices, hospitality spaces, and showrooms.',
    tags: ['Boutiques', 'Showrooms', 'Offices'],
  },
  {
    num: '03',
    icon: 'Box',
    title: '3D Visualization',
    description:
      'Photorealistic SketchUp and Lumion renders before execution begins.',
    tags: ['SketchUp 3D', 'Lumion', 'Photorealism'],
  },
  {
    num: '04',
    icon: 'LayoutGrid',
    title: 'Space Planning',
    description:
      'Ergonomic layouts, circulation flow, and furniture zoning tailored to every room.',
    tags: ['Layouts', 'Circulation', 'Furniture'],
  },
  {
    num: '05',
    icon: 'Sparkles',
    title: 'Concept & Materials',
    description:
      'Cohesive finish palettes, lighting intent, and custom furniture curation.',
    tags: ['Concepts', 'Materials', 'Styling'],
  },
  {
    num: '06',
    icon: 'ClipboardList',
    title: 'Site & Client Delivery',
    description:
      'Timeline discipline, budget control, and close vendor coordination.',
    tags: ['Oversight', 'Budgets', 'Vendors'],
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'residential', label: 'Residential' },
  { id: 'retail', label: 'Retail & Showrooms' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'hospitality', label: 'Hospitality' },
];

export const PROJECT_STUDIOS = [
  { id: 'all', label: 'All Studios' },
  { id: 'Tahiliani Homes', label: 'Tahiliani Homes' },
  { id: "Layman's Architecture", label: "Layman's Architecture" },
  { id: 'Chandigarh University', label: 'Chandigarh University' },
];

const workList = (slug, count) =>
  Array.from({ length: count }, (_, i) => `/work/${slug}/${String(i + 1).padStart(2, '0')}.jpg`);

/* 15 curated photo & 3D render projects (79 original full-res PDF images — zero CAD/drawings) */
export const PROJECTS = [
  {
    id: 'buchpora-house',
    title: 'Buchpora House',
    category: 'residential',
    categoryLabel: 'Residential',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'Buchpora House interior 3D render',
    image: '/work/buchpora-house/01.jpg',
    images: workList('buchpora-house', 16),
  },
  {
    id: 'thesis-boutique',
    title: 'Branding in Clothing Boutiques',
    category: 'retail',
    categoryLabel: 'Thesis',
    studio: 'Chandigarh University',
    firm: 'Chandigarh University',
    year: '2024',
    alt: 'Clothing boutique thesis 3D render',
    image: '/work/thesis-boutique/01.jpg',
    images: workList('thesis-boutique', 8),
  },
  {
    id: 'tt-qutab-garden',
    title: 'Tarun Tahiliani – Qutab Garden',
    category: 'retail',
    categoryLabel: 'Retail',
    studio: 'Tahiliani Homes',
    firm: 'Tahiliani Homes · New Delhi',
    year: '2023',
    alt: 'Tarun Tahiliani Qutab Garden flagship store',
    image: '/work/tt-qutab-garden/01.jpg',
    images: workList('tt-qutab-garden', 5),
  },
  {
    id: 'tt-factory',
    title: 'Tarun Tahiliani – Factory',
    category: 'commercial',
    categoryLabel: 'Commercial',
    studio: 'Tahiliani Homes',
    firm: 'Tahiliani Homes · Gurugram',
    year: '2023',
    alt: 'Tarun Tahiliani Factory Gurugram interior',
    image: '/work/tt-factory/01.jpg',
    images: workList('tt-factory', 5),
  },
  {
    id: 'araya-bagh',
    title: 'Araya Bagh',
    category: 'residential',
    categoryLabel: 'Residential',
    studio: 'Tahiliani Homes',
    firm: 'Tahiliani Homes · Delhi',
    year: '2023',
    alt: 'Araya Bagh Delhi completed space',
    image: '/work/araya-bagh/01.jpg',
    images: workList('araya-bagh', 5),
  },
  {
    id: 'house-in-the-woods',
    title: 'House in the Woods',
    category: 'residential',
    categoryLabel: 'Residential',
    studio: 'Tahiliani Homes',
    firm: 'Tahiliani Homes',
    year: '2023',
    alt: 'House in the Woods interior view',
    image: '/work/house-in-the-woods/01.jpg',
    images: workList('house-in-the-woods', 2),
  },
  {
    id: 'hotel-khanyaar',
    title: 'Hotel Khanyaar',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'Hotel Khanyaar 3D reception render',
    image: '/work/hotel-khanyaar/01.jpg',
    images: workList('hotel-khanyaar', 4),
  },
  {
    id: 'bhat-implex',
    title: 'Bhat Implex Hardware Store',
    category: 'retail',
    categoryLabel: 'Showroom',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'Bhat Implex hardware showroom 3D view',
    image: '/work/bhat-implex/01.jpg',
    images: workList('bhat-implex', 4),
  },
  {
    id: 'kashmir-garh',
    title: 'Kashmir Garh',
    category: 'retail',
    categoryLabel: 'Retail',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'Kashmir Garh retail 3D render',
    image: '/work/kashmir-garh/01.jpg',
    images: workList('kashmir-garh', 4),
  },
  {
    id: 'shahjee-store',
    title: 'ShahJee Paper Mache Store',
    category: 'retail',
    categoryLabel: 'Retail',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'ShahJee Paper Mache Store 3D view',
    image: '/work/shahjee-store/01.jpg',
    images: workList('shahjee-store', 4),
  },
  {
    id: 'dr-house',
    title: 'DR. House',
    category: 'residential',
    categoryLabel: 'Residential',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'DR. House residential 3D interior',
    image: '/work/dr-house/01.jpg',
    images: workList('dr-house', 4),
  },
  {
    id: 'dr-shoaib-attic',
    title: 'Dr. Shoaib Khanday Attic',
    category: 'residential',
    categoryLabel: 'Residential',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'Dr. Shoaib Khanday attic room 3D view',
    image: '/work/dr-shoaib-attic/01.jpg',
    images: workList('dr-shoaib-attic', 7),
  },
  {
    id: 'wooden-kitchen-bath',
    title: 'Wooden Kitchen & Bathroom',
    category: 'residential',
    categoryLabel: 'Residential',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'Wooden kitchen 3D render',
    image: '/work/wooden-kitchen-bath/01.jpg',
    images: workList('wooden-kitchen-bath', 6),
  },
  {
    id: 'mr-mohsin-office',
    title: 'Mr. Mohsin Office',
    category: 'commercial',
    categoryLabel: 'Commercial',
    studio: "Layman's Architecture",
    firm: "Layman's Architecture · Srinagar",
    year: '2024',
    alt: 'Mr. Mohsin Office completed photo',
    image: '/work/mr-mohsin-office/01.jpg',
    images: workList('mr-mohsin-office', 4),
  },
  {
    id: 'cafe-sketchup',
    title: 'Café Concept',
    category: 'commercial',
    categoryLabel: 'Commercial',
    studio: 'Chandigarh University',
    firm: 'Chandigarh University · Mohali',
    year: '2023',
    alt: '3D SketchUp café render',
    image: '/work/cafe-sketchup/01.jpg',
    images: workList('cafe-sketchup', 1),
  },
];

export const FEATURED_AWARD = {
  issuer: 'Livspace NXT',
  title: 'Performance Champion',
  kind: 'Certificate of Recognition',
  description:
    'Honoured for consistently exceeding expectations through exceptional performance, operational excellence, and industry-leading booking-to-purchase order conversion.',
  signatories: 'Ramakant Sharma (Founder & CEO) • Sonal Tayal (Head – HR)',
  postUrl: 'https://lnkd.in/p/gU2nNtQb',
};

export const CERTIFICATIONS = [
  {
    tag: 'CERTIFIED',
    title: 'AutoCAD',
    description: '2D drafting, elevations, and working documentation.',
  },
  {
    tag: 'CERTIFIED',
    title: 'Photorealism',
    description: 'Realistic lighting, textures, and visualization pipelines.',
  },
  {
    tag: 'CERTIFIED',
    title: 'Adobe Photoshop',
    description: 'Rendering post-production and presentation visuals.',
  },
  {
    tag: 'CERTIFIED',
    title: 'Adobe Illustrator',
    description: 'Vector diagrams and clean presentation systems.',
  },
  {
    tag: 'CERTIFIED',
    title: 'Corel',
    description: 'Layout composition and presentation collateral.',
  },
];

export const SKILL_GROUPS = [
  {
    label: 'Design & 3D Software',
    chips: ['AutoCAD 2D', 'SketchUp 3D', 'Lumion', 'Corel', 'MS Office'],
  },
  {
    label: 'Graphics & Visuals',
    chips: ['Adobe Photoshop', 'Adobe Illustrator'],
  },
  {
    label: 'Core Competencies',
    chips: [
      'Concept Planning & Development',
      'Floor Plan Development',
      'Space Planning',
      'Furniture Selection',
    ],
  },
  {
    label: 'Languages',
    chips: ['English', 'Hindi', 'Urdu', 'Kashmiri'],
  },
];
