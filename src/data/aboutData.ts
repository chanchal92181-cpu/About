export interface HeroNode {
  id: string;
  label: string;
  shortDesc: string;
  x: number;
  y: number;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  summary: string;
  phase: string;
  highlight?: string;
}

export interface GlanceMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface EcosystemServiceNode {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface LifecycleStage {
  step: string;
  title: string;
  summary: string;
  focus: string;
}

export interface BusinessPillar {
  id: string;
  index: string;
  title: string;
  role: string;
}

export interface ClientInstitution {
  id: string;
  name: string;
  shortMark: string;
  city: string;
  logoUrl?: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  designation: string;
  initials: string;
  linkedinUrl: string;
  photoUrl?: string;
  isPlaceholder?: boolean;
}

export interface ExpoPhotoItem {
  id: string;
  title: string;
  year: string;
  category: 'Healthcare Expos' | 'Speaking' | 'Platform Showcase';
  caption: string;
  imageUrl: string;
  aspect: 'wide' | 'tall' | 'square';
}

export interface SocialPlatform {
  id: string;
  name: string;
  handlePlaceholder: string;
  url: string;
  configured: boolean;
  description: string;
}

export interface CommunityChannel {
  id: string;
  name: string;
  description: string;
  actionLabel: string;
  url: string;
  configured: boolean;
}

export const HERO_NODES: HeroNode[] = [
  {
    id: 'equipment',
    label: 'Medical Equipment',
    shortDesc: 'Diagnostic, surgical, and clinical equipment sourced across 27,000+ products.',
    x: 112,
    y: 92,
  },
  {
    id: 'icu',
    label: 'ICU & Patient Monitoring',
    shortDesc: 'Critical care monitors, ventilators, infusion systems, and bedside readiness.',
    x: 340,
    y: 52,
  },
  {
    id: 'ot',
    label: 'Operating Theatre',
    shortDesc: 'Surgical tables, lighting, anaesthesia workstations, and sterile suite systems.',
    x: 548,
    y: 96,
  },
  {
    id: 'biomedical',
    label: 'Biomedical Engineering',
    shortDesc: 'Installation, calibration, preventive maintenance, and equipment lifecycle care.',
    x: 576,
    y: 256,
  },
  {
    id: 'procurement',
    label: 'Hospital Procurement',
    shortDesc: 'Unified sourcing across 1,260+ categories and 4,600+ dealer partners.',
    x: 526,
    y: 414,
  },
  {
    id: 'digital',
    label: 'Digital Healthcare Technology',
    shortDesc: 'EquipTrax MEMS, HospitalCloud.ai, and Hospitrax.ai digital hospital workflows.',
    x: 340,
    y: 454,
  },
  {
    id: 'consulting',
    label: 'Consulting & Infrastructure',
    shortDesc: 'Clinical requirements mapping, facility planning, and technical specification alignment.',
    x: 132,
    y: 410,
  },
  {
    id: 'operations',
    label: 'Hospital Operations',
    shortDesc: 'Day-to-day operational continuity from first blueprint to active clinical care.',
    x: 84,
    y: 254,
  },
];

export const TRADITIONAL_REALITY_ITEMS = [
  {
    title: 'Multiple Vendors',
    detail: 'Separate negotiations, fragmented accountability, and inconsistent timelines across departments.',
  },
  {
    title: 'Disconnected Procurement',
    detail: 'Isolated purchasing decisions without visibility into downstream service or clinical fit.',
  },
  {
    title: 'Complex Equipment Specs',
    detail: 'Dense technical parameters that slow down comparison and hospital decision-making.',
  },
  {
    title: 'Fragmented Coordination',
    detail: 'Gaps between planning, sourcing, installation, biomedical support, and operations.',
  },
];

export const ECOSYSTEM_REALITY_ITEMS = [
  {
    title: 'Unified Sourcing',
    detail: 'Structured access to medical equipment and hospital essentials through one partner.',
  },
  {
    title: 'Technical Expertise',
    detail: 'Biomedical and specification guidance aligned to actual clinical applications.',
  },
  {
    title: 'Operational Support',
    detail: 'Coordinated delivery, commissioning, and ongoing lifecycle engineering.',
  },
  {
    title: 'Seamless Lifecycle Flow',
    detail: 'Products, services, and digital software connected across every stage of hospital growth.',
  },
];

export const JOURNEY_MILESTONES: TimelineMilestone[] = [
  {
    year: '2015',
    title: 'Medsun Founded',
    summary: 'Entered the medical equipment industry, building foundational clinical and supply expertise.',
    phase: 'Foundation',
  },
  {
    year: '2018',
    title: 'HospitalStore.com',
    summary: 'Launched online healthcare sourcing to make medical equipment discovery structured and accessible.',
    phase: 'Digital Commerce',
  },
  {
    year: '2019–2021',
    title: 'Expanding Our Reach',
    summary: 'Scaled into a wider medical product portfolio and built a pan-India dealer network.',
    phase: 'Network Scale',
  },
  {
    year: '2022',
    title: 'First Export',
    summary: 'Entered international markets, extending Indian healthcare sourcing across borders.',
    phase: 'Global Reach',
  },
  {
    year: '2023–2024',
    title: 'Strengthening Our Ecosystem',
    summary: 'Expanded operations, institutional hospital coverage, and multi-disciplinary capabilities.',
    phase: 'Ecosystem Depth',
  },
  {
    year: '2025',
    title: 'EquipTrax',
    summary: 'Launched MEMS (Medical Equipment Management System) and entered healthcare technology.',
    phase: 'Healthcare Tech',
  },
  {
    year: '2026',
    title: 'HospitalCloud.ai & Hospitrax.ai',
    summary: 'Launched digital hospital solutions while reaching ₹32 Crore turnover.',
    phase: 'Intelligent Infrastructure',
    highlight: '₹32 Crore Turnover',
  },
];

export const GLANCE_METRICS: GlanceMetric[] = [
  {
    id: 'products',
    value: 27000,
    suffix: '+',
    label: 'Medical Products',
    sublabel: 'Specialized devices to everyday clinical requirements',
  },
  {
    id: 'categories',
    value: 1260,
    suffix: '+',
    label: 'Product Categories',
    sublabel: 'Structured taxonomy across hospital departments',
  },
  {
    id: 'dealers',
    value: 4600,
    suffix: '+',
    label: 'Dealers Across India',
    sublabel: 'Connected regional distribution and fulfilment partners',
  },
  {
    id: 'hospitals',
    value: 8200,
    suffix: '+',
    label: 'Hospitals Served',
    sublabel: 'Public medical colleges, multi-specialty centres, and clinics',
  },
  {
    id: 'team',
    value: 110,
    suffix: '+',
    label: 'Team Members',
    sublabel: 'Working across sourcing, biomedical, technology, and operations',
  },
  {
    id: 'exports',
    value: 82,
    suffix: '+',
    label: 'Countries Reached Through Exports',
    sublabel: 'Delivering healthcare equipment beyond borders since 2022',
  },
];

export const ECOSYSTEM_NODES: EcosystemServiceNode[] = [
  {
    id: 'medical-equipment',
    index: '01',
    title: 'Medical Equipment',
    description:
      'Diagnostic, ICU, surgical, imaging, and departmental devices matched to clinical specifications and institutional budgets.',
    tags: ['ICU & Critical Care', 'Diagnostics', 'Surgical Suites'],
  },
  {
    id: 'hospital-essentials',
    index: '02',
    title: 'Hospital Essentials',
    description:
      'Everyday clinical furniture, patient care supplies, and operational essentials that keep wards and departments moving smoothly.',
    tags: ['Ward & Patient Care', 'Consumables', 'Facility Essentials'],
  },
  {
    id: 'biomedical-engineering',
    index: '03',
    title: 'Biomedical Engineering',
    description:
      'Technical evaluation, equipment readiness, installation coordination, and ongoing biomedical engineering support.',
    tags: ['Equipment Readiness', 'Technical Evaluation', 'Lifecycle Care'],
  },
  {
    id: 'project-support',
    index: '04',
    title: 'Project Support',
    description:
      'Structured procurement and departmental equipping support for new hospital builds, expansions, and facility upgrades.',
    tags: ['New Facility Setup', 'Department Planning', 'Coordinated Supply'],
  },
  {
    id: 'consulting',
    index: '05',
    title: 'Consulting',
    description:
      'Practical infrastructure guidance helping healthcare providers align clinical requirements, specifications, and equipment choices.',
    tags: ['Specification Mapping', 'Infrastructure Fit', 'Decision Clarity'],
  },
  {
    id: 'digital-solutions',
    index: '06',
    title: 'Digital Solutions',
    description:
      'Connected hospital software including EquipTrax MEMS, HospitalCloud.ai, and Hospitrax.ai for modern asset and facility management.',
    tags: ['EquipTrax MEMS', 'HospitalCloud.ai', 'Hospitrax.ai'],
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: '01',
    title: 'Plan',
    summary: 'Align clinical requirements, departmental layouts, and equipment specifications before sourcing begins.',
    focus: 'Facility & Specification Mapping',
  },
  {
    step: '02',
    title: 'Source',
    summary: 'Navigate 27,000+ products across 1,260+ categories through one structured procurement network.',
    focus: 'Unified Equipment Discovery',
  },
  {
    step: '03',
    title: 'Equip',
    summary: 'Deliver and commission specialized medical equipment and hospital essentials across departments.',
    focus: 'Coordinated Deployment',
  },
  {
    step: '04',
    title: 'Support',
    summary: 'Back clinical operations with responsive biomedical engineering and technical coordination.',
    focus: 'Biomedical Continuity',
  },
  {
    step: '05',
    title: 'Manage',
    summary: 'Bring visibility to medical assets and hospital workflows with EquipTrax, HospitalCloud.ai, and Hospitrax.ai.',
    focus: 'Digital Equipment Management',
  },
  {
    step: '06',
    title: 'Grow',
    summary: 'Scale new departments, expand clinical capacity, and strengthen healthcare infrastructure over time.',
    focus: 'Continuous Infrastructure Scale',
  },
];

export const BUSINESS_PILLARS: BusinessPillar[] = [
  {
    id: 'products',
    index: '01',
    title: 'Medical Equipment & Healthcare Products',
    role: 'Broad product access across clinical specialties and everyday hospital requirements.',
  },
  {
    id: 'procurement',
    index: '02',
    title: 'Hospital Project & Procurement Support',
    role: 'Streamlined multi-category sourcing and coordination for hospital builds and expansions.',
  },
  {
    id: 'biomedical',
    index: '03',
    title: 'Biomedical Engineering Services',
    role: 'Technical capability ensuring equipment stays reliable and ready for patient care.',
  },
  {
    id: 'consulting',
    index: '04',
    title: 'Hospital Consulting & Infrastructure Solutions',
    role: 'Structured guidance connecting clinical needs with practical infrastructure decisions.',
  },
  {
    id: 'technology',
    index: '05',
    title: 'Healthcare Technology & Software',
    role: 'Digital platforms transforming equipment management and hospital operations.',
  },
];

export const CLIENT_INSTITUTIONS: ClientInstitution[] = [
  { id: 'aiims-rishikesh', name: 'AIIMS Rishikesh', shortMark: 'AIIMS R', city: 'Rishikesh' },
  { id: 'positron', name: 'Positron Hospital', shortMark: 'POSITRON', city: 'Multi-Specialty' },
  { id: 'aiims-delhi', name: 'AIIMS Delhi', shortMark: 'AIIMS D', city: 'New Delhi' },
  { id: 'sms-jaipur', name: 'SMS Medical College Jaipur', shortMark: 'SMS MC', city: 'Jaipur' },
  { id: 'jln-ajmer', name: 'JLN Medical College Ajmer', shortMark: 'JLN MC', city: 'Ajmer' },
  { id: 'aiims-patna', name: 'AIIMS Patna', shortMark: 'AIIMS P', city: 'Patna' },
  { id: 'sharda', name: 'Sharda Hospital, Greater Noida', shortMark: 'SHARDA', city: 'Greater Noida' },
  { id: 'gims', name: 'GIMS Greater Noida', shortMark: 'GIMS', city: 'Greater Noida' },
  { id: 'balaji', name: 'Sri Balaji Action Medical Institute', shortMark: 'SBAMI', city: 'New Delhi' },
  { id: 'yashoda', name: 'Yashoda Hospital, Ghaziabad', shortMark: 'YASHODA', city: 'Ghaziabad' },
];

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: 'sonu-kumar',
    name: 'Sonu Kumar',
    designation: 'Founder & CEO',
    initials: 'SK',
    linkedinUrl: '#linkedin-sonu-kumar',
  },
  {
    id: 'sonu-yadav',
    name: 'Sonu Yadav',
    designation: 'Chief Technology Officer',
    initials: 'SY',
    linkedinUrl: '#linkedin-sonu-yadav',
  },
  {
    id: 'gaurav',
    name: 'Gaurav',
    designation: 'Chief Financial Officer',
    initials: 'G',
    linkedinUrl: '#linkedin-gaurav',
  },
  {
    id: 'vinod',
    name: 'Vinod',
    designation: 'Sales Director',
    initials: 'V',
    linkedinUrl: '#linkedin-vinod',
  },
  {
    id: 'anil-raj',
    name: 'Anil Raj',
    designation: 'Sales Director',
    initials: 'AR',
    linkedinUrl: '#linkedin-anil-raj',
  },
  {
    id: 'others',
    name: 'Additional Leadership',
    designation: 'Designation',
    initials: '+',
    linkedinUrl: '#linkedin-placeholder',
    isPlaceholder: true,
  },
];

export const TEAM_FUNCTIONS = [
  'Product Sourcing',
  'Customer Relationships',
  'Biomedical Expertise',
  'Technology',
  'Operations & Logistics',
];

const publicAsset = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const EXPO_GALLERY_ITEMS: ExpoPhotoItem[] = [
  {
    id: 'hpie-2025',
    title: 'HPIE 4th Edition Conference & Awards',
    year: '2025',
    category: 'Speaking',
    caption: 'Panel dialogue on healthcare planning, medical infrastructure, and hospital readiness at HPIE 2025.',
    imageUrl: publicAsset('assets/company/expo_hpie_2025.jpg'),
    aspect: 'square',
  },
  {
    id: 'booth-team',
    title: 'HospitalStore Exhibition Pavilion',
    year: '2024',
    category: 'Healthcare Expos',
    caption: 'The HospitalStore cross-functional team engaging hospital buyers and equipment manufacturers on the expo floor.',
    imageUrl: publicAsset('assets/company/expo_booth_team.jpg'),
    aspect: 'wide',
  },
  {
    id: 'medicall-mumbai',
    title: 'Medicall 36th Edition — NESCO Mumbai',
    year: '2024',
    category: 'Speaking',
    caption: 'Addressing healthcare decision-makers on product specifications, transparent comparisons, and procurement clarity.',
    imageUrl: publicAsset('assets/company/expo_medicall_mumbai.jpg'),
    aspect: 'tall',
  },
  {
    id: 'hospitalcloud-booth',
    title: 'HospitalStore.com & HospitalCloud.ai Showcase',
    year: '2025',
    category: 'Platform Showcase',
    caption: 'Presenting India’s B2B medical equipment ecosystem alongside HospitalCloud.ai digital hospital solutions.',
    imageUrl: publicAsset('assets/company/expo_hospitalcloud_booth.jpg'),
    aspect: 'tall',
  },
  {
    id: 'medicall-stage',
    title: 'Medicall Brainstorm Keynote — Clinical Needs',
    year: '2024',
    category: 'Speaking',
    caption: 'Session on mapping clinical needs of labs and hospitals from end-user requirements to specification sheets.',
    imageUrl: publicAsset('assets/company/expo_medicall_stage.jpg'),
    aspect: 'wide',
  },
  {
    id: 'hpie-2023',
    title: 'HPIE 3.0 Healthcare Infrastructure Summit',
    year: '2023',
    category: 'Healthcare Expos',
    caption: 'Contributing industry perspective at the 3rd Edition Healthcare Planning and Infrastructure Expo & Awards.',
    imageUrl: publicAsset('assets/company/expo_hpie_2023.jpg'),
    aspect: 'wide',
  },
];

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handlePlaceholder: 'Official Instagram URL pending configuration',
    url: '#social-instagram-placeholder',
    configured: false,
    description: 'Behind-the-scenes team moments, exhibition highlights, and medical equipment spotlights.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handlePlaceholder: 'Official LinkedIn URL pending configuration',
    url: '#social-linkedin-placeholder',
    configured: false,
    description: 'Healthcare infrastructure perspectives, company milestones, and leadership updates.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handlePlaceholder: 'Official Facebook URL pending configuration',
    url: '#social-facebook-placeholder',
    configured: false,
    description: 'Community updates, healthcare industry news, and product announcements.',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    handlePlaceholder: 'Official Pinterest URL pending configuration',
    url: '#social-pinterest-placeholder',
    configured: false,
    description: 'Visual guides on medical equipment categories, hospital setups, and clinical infrastructure.',
  },
];

export const COMMUNITY_CHANNELS: CommunityChannel[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp Community',
    description: 'Direct updates on medical equipment sourcing, new launches, and healthcare industry alerts.',
    actionLabel: 'Channel Link Slot',
    url: '#community-whatsapp-placeholder',
    configured: false,
  },
  {
    id: 'linkedin-community',
    name: 'LinkedIn Community',
    description: 'Connect with hospital planners, biomedical engineers, and healthcare procurement leaders.',
    actionLabel: 'Group Link Slot',
    url: '#community-linkedin-placeholder',
    configured: false,
  },
];

export const OFFICE_LOCATIONS = [
  {
    id: 'delhi',
    city: 'Delhi Office',
    entity: 'Medsun Biomedical Technologies Pvt. Ltd.',
    addresses: ['Building No. 49, Hasanpur, IP Extension, Delhi 110092'],
    phone: '+91-98715-08509',
    note: 'Registered headquarters & institutional operations hub.',
  },
  {
    id: 'noida',
    city: 'Noida Office',
    entity: 'HospitalStore Operations & Technology',
    addresses: [
      '1st Floor, E-53, Sector-63, Noida, Gautam Budh Nagar, UP-201309',
      'Building No. 49, Udhyog Marg, Block A, Sector 2, Noida, Uttar Pradesh 201301',
    ],
    addressFlag:
      'Both Noida addresses appear in the supplied company documentation and are preserved here as provided pending final address confirmation.',
  },
  {
    id: 'dubai',
    city: 'Dubai',
    entity: 'International & Export Presence',
    addresses: ['Dubai Office — Address & actual office photograph slot ready for insertion'],
    hasPhotoPlaceholder: true,
    note: 'Supporting international healthcare procurement and export operations across 82+ countries.',
  },
];
