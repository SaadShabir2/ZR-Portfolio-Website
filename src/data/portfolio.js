export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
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
      'Clean AutoCAD plans, realistic 3D visuals, and thoughtful material palettes that balance beauty with everyday function.',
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
  { target: 3, suffix: '+', label: 'Years Experience', pct: 75 },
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
    highlights: [],
    note: 'Plot No. 710–711, First Floor, JLPL Industrial Area, Sector 82, Mohali, Punjab — collaborating on interior projects across India and worldwide.',
  },
  {
    current: false,
    period: 'Nov 2024 – Oct 2026',
    role: 'Senior Interior Designer',
    company: 'Livspace – Home Interiors',
    city: 'Chandigarh, India',
    area: 'Residential Interiors',
    badge: 'Performance Champion',
    highlights: [
      'Led end-to-end client journeys from initial brief to functional, aesthetic home interiors.',
      'Delivered detailed 2D AutoCAD drawings and space-efficient layouts for precise execution.',
      'Built 3D visualizations and material boards while coordinating vendors and contractors.',
    ],
    note: '',
  },
  {
    current: false,
    period: 'Jul 2024 – Nov 2024',
    role: 'Interior Design Intern',
    company: 'Laymans Architecture',
    city: 'Srinagar, J&K',
    area: 'Architecture & Interiors',
    highlights: [
      'Produced accurate CAD drawings, detailed sketches, and 3D models for client sign-off.',
      'Tracked project timelines and budgets to maintain quality within scope.',
      'Reviewed and refreshed pricing policies to align with current market benchmarks.',
    ],
    note: '',
  },
  {
    current: false,
    period: 'Jul 2023 – Aug 2023',
    role: 'Interior Design Intern',
    company: 'Tahiliani Homes',
    city: 'Delhi, India',
    area: 'Luxury Design Studio',
    highlights: [
      'Conducted site visits to verify construction progress and updated working CAD drawings.',
      'Contributed spatial concepts and problem-solving ideas during design brainstorming.',
    ],
    note: '',
  },
];

export const EDUCATION = {
  degree: 'Bachelor in Interior Design',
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
      'Tailored homes across 1BHK, 2BHK, 3BHK, studio apartments, and luxury bungalows built around real living.',
    tags: ['Apartments', 'Luxury Bungalows', 'Space Planning'],
  },
  {
    num: '02',
    icon: 'Building2',
    title: 'Commercial Spaces',
    description:
      'Clear, efficient, brand-aligned layouts for medical clinics, hospitals, and hardware showrooms.',
    tags: ['Clinics & Hospitals', 'Showrooms', 'Ergonomic Flow'],
  },
  {
    num: '03',
    icon: 'Box',
    title: '3D Visualization',
    description:
      'Photorealistic SketchUp and Lumion renders that let clients step inside the space before work begins.',
    tags: ['SketchUp 3D', 'Lumion', 'Photorealism'],
  },
  {
    num: '04',
    icon: 'LayoutGrid',
    title: 'Floor Plans & CAD',
    description:
      'Accurate 2D architectural drawings, furniture layouts, and technical documentation built for site execution.',
    tags: ['AutoCAD 2D', 'Working Drawings', 'Furniture Layouts'],
  },
  {
    num: '05',
    icon: 'Sparkles',
    title: 'Concept & Materials',
    description:
      'Cohesive mood boards, finish palettes, lighting intent, and furniture curation tailored to budget.',
    tags: ['Concept Planning', 'Material Selection', 'Furniture'],
  },
  {
    num: '06',
    icon: 'ClipboardList',
    title: 'Site & Client Delivery',
    description:
      'Hands-on client guidance, timeline tracking, budget discipline, and vendor/contractor coordination.',
    tags: ['Site Oversight', 'Budgets', 'Vendor Coordination'],
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'retail', label: 'Showrooms' },
];

export const PROJECTS = [
  {
    id: 'luxury-bungalow',
    title: 'Luxury Bungalow Interiors',
    subtitle: 'Full-Home Concept • Custom Finishes',
    category: 'residential',
    categoryLabel: 'Residential',
    year: '2025',
    alt: 'Luxury Bungalow Living Space',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3bhk-apartment',
    title: '3BHK Contemporary Residence',
    subtitle: 'Warm Minimalism • Space Optimization',
    category: 'residential',
    categoryLabel: 'Residential',
    year: '2025',
    alt: 'Contemporary 3BHK Living Room',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2bhk-studio',
    title: '2BHK & Studio Apartments',
    subtitle: 'Smart Storage • Compact Ergonomics',
    category: 'residential',
    categoryLabel: 'Residential',
    year: '2024',
    alt: 'Modern 2BHK Apartment Interior',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'medical-clinic',
    title: 'Medical Clinic & Hospital Interiors',
    subtitle: 'Calm Wayfinding • Hygienic Materials',
    category: 'healthcare',
    categoryLabel: 'Healthcare',
    year: '2024',
    alt: 'Clean Modern Medical Clinic Space',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hardware-showroom',
    title: 'Hardware & Architectural Showroom',
    subtitle: 'Display Zoning • Customer Flow',
    category: 'retail',
    categoryLabel: 'Showroom',
    year: '2024',
    alt: 'Architectural Retail Showroom',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'commercial-lounge',
    title: 'Commercial Reception & Lounge',
    subtitle: 'Warm Lighting • Brand Presence',
    category: 'commercial',
    categoryLabel: 'Commercial',
    year: '2023',
    alt: 'Modern Commercial Lounge',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  },
];

export const FEATURED_AWARD = {
  issuer: 'Livspace NXT',
  title: 'Performance Champion',
  kind: 'Certificate of Recognition',
  description:
    'Honoured for consistently exceeding expectations through exceptional performance, operational excellence, and industry-leading booking-to-purchase order conversion.',
  signatories: 'Ramakant Sharma (Founder & CEO) • Sonal Tayal (Head – HR)',
};

export const CERTIFICATIONS = [
  {
    tag: 'CERTIFIED',
    title: 'AutoCAD',
    description:
      '2D architectural drafting, working drawings, elevations, and precise spatial documentation.',
  },
  {
    tag: 'CERTIFIED',
    title: 'Photorealism',
    description:
      'Realistic lighting, textures, and visualization pipelines for lifelike client presentations.',
  },
  {
    tag: 'CERTIFIED',
    title: 'Adobe Photoshop',
    description:
      'Post-production rendering enhancement, mood boards, and presentation visuals.',
  },
  {
    tag: 'CERTIFIED',
    title: 'Adobe Illustrator',
    description:
      'Clean vector layouts, spatial diagrams, and visual presentation systems.',
  },
  {
    tag: 'CERTIFIED',
    title: 'Corel',
    description:
      'Graphic drafting, layout composition, and client presentation collateral.',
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
