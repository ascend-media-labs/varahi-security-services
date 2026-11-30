export const BRAND_LOGO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-11-28_at_9.35.47_AM_26eb4d6e.jpeg';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
];

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  focusLabel: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'corporate-guard',
    image: '/src/assets/images/hero_corporate_security_1795848130459.jpg',
    alt: 'Uniformed corporate security officer stationed at a modern office tower lobby',
    focusLabel: 'Corporate Security',
    caption: 'Disciplined lobby access control and executive tower protection',
  },
  {
    id: 'industrial-facility',
    image: '/src/assets/images/hero_industrial_security_1795848131712.jpg',
    alt: 'Industrial logistics and manufacturing gate monitored by uniformed security personnel',
    focusLabel: 'Industrial & Commercial Security',
    caption: '24/7 perimeter gate checks, fleet verification, and plant protection',
  },
  {
    id: 'residential-estate',
    image: '/src/assets/images/hero_residential_security_1795848131907.jpg',
    alt: 'Uniformed residential security guard welcoming a vehicle at a gated community entrance',
    focusLabel: 'Residential Security',
    caption: 'Courteous gated community vigilance and round-the-clock visitor screening',
  },
  {
    id: 'event-management',
    image: '/src/assets/images/hero_event_security_1795848132442.jpg',
    alt: 'Event security team managing VIP guest entry at a formal corporate conference',
    focusLabel: 'Event Security Management',
    caption: 'Coordinated crowd management, VIP screening, and venue safety',
  },
];

export type ServiceCategory =
  | 'All'
  | 'Gate & Access'
  | 'Movement & Logs'
  | 'Material & Dispatch'
  | 'Safety & Check';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  description: string;
  image: string;
  imagePosition?: string;
  alt: string;
  iconName:
    | 'Building2'
    | 'Factory'
    | 'Home'
    | 'Store'
    | 'Users'
    | 'UserCheck'
    | 'Briefcase'
    | 'ShieldCheck'
    | 'ClipboardCheck'
    | 'Truck';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'gate-pass',
    number: '01',
    title: 'Gate Pass',
    category: 'Gate & Access',
    description:
      'Strict gate pass issuance, identity verification, and entry authorizations for contractors, vendors, and personnel at perimeter entry points.',
    image: '/src/assets/images/service_gate_pass.jpg',
    imagePosition: 'object-center',
    alt: 'Uniformed security guard inspecting and stamping official gate pass at facility entrance checkpoint',
    iconName: 'ClipboardCheck',
  },
  {
    id: 'visitor-pass',
    number: '02',
    title: 'Visitor Pass',
    category: 'Gate & Access',
    description:
      'Structured visitor registration, photo ID screening, host department confirmation, and return-time tracking to ensure zero unescorted access.',
    image: '/src/assets/images/service_visitor_pass.jpg',
    imagePosition: 'object-center',
    alt: 'Uniformed security officer issuing visitor pass badge lanyard at corporate reception desk',
    iconName: 'UserCheck',
  },
  {
    id: 'staff-movement-register',
    number: '03',
    title: 'Staff Movement Register',
    category: 'Movement & Logs',
    description:
      'Continuous shift-wise logging of employee entries, exits, duty handovers, and after-hours authorizations to maintain total workplace accountability.',
    image: '/src/assets/images/service_staff_movement_register.jpg',
    imagePosition: 'object-center',
    alt: 'Uniformed security officer recording employee entry in hardbound staff movement register logbook',
    iconName: 'Users',
  },
  {
    id: 'inward-register',
    number: '04',
    title: 'Inward Register',
    category: 'Material & Dispatch',
    description:
      'Systematic recording of all incoming raw materials, packages, vendor consignments, and delivery invoices with stamp and gate clearances.',
    image: '/src/assets/images/service_inward_register.jpg',
    imagePosition: 'object-center',
    alt: 'Security officer verifying delivery challan invoice and recording incoming cargo in inward register',
    iconName: 'Building2',
  },
  {
    id: 'outward-register',
    number: '05',
    title: 'Outward Register',
    category: 'Material & Dispatch',
    description:
      'Mandatory physical inspection and gate-pass clearance verification before any site machinery, tools, or outbound goods leave the facility.',
    image: '/src/assets/images/service_outward_register.jpg',
    imagePosition: 'object-center',
    alt: 'Security officer inspecting outgoing cargo and outward register at loading dock dispatch gate',
    iconName: 'Store',
  },
  {
    id: 'information-register',
    number: '06',
    title: 'Information Register',
    category: 'Movement & Logs',
    description:
      'Official daily occurrence book (DOB) capturing emergency alerts, security briefings, supervisor remarks, and key operational notices.',
    image: '/src/assets/images/service_information_register.jpg',
    imagePosition: 'object-center',
    alt: 'Uniformed security supervisor writing in the official daily occurrence book and information register',
    iconName: 'Briefcase',
  },
  {
    id: 'vehicle-movement-register',
    number: '07',
    title: 'Vehicle Movement Register',
    category: 'Gate & Access',
    description:
      'Detailed log of commercial and private vehicle license plates, driver credentials, odometer readings, and designated parking bay movements.',
    image: '/src/assets/images/service_vehicle_movement_register.jpg',
    imagePosition: 'object-center',
    alt: 'Security officer logging vehicle details and driver credentials at boom barrier entrance gate',
    iconName: 'Truck',
  },
  {
    id: 'complete-safety-check',
    number: '08',
    title: 'Complete Safety Check',
    category: 'Safety & Check',
    description:
      'Scheduled patrols covering fire-fighting equipment readiness, emergency exit clearances, perimeter fence integrity, and nighttime door locks.',
    image: '/src/assets/images/about_command_center_1795848133012.jpg',
    imagePosition: 'object-[75%_35%]',
    alt: 'Control room supervisor and field patrol conducting complete site safety checks',
    iconName: 'ShieldCheck',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  imagePosition?: string;
  alt: string;
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Corporate Atrium Duty',
    category: 'Corporate Security',
    location: 'Business District',
    image: '/src/assets/images/hero_corporate_security_1795848130459.jpg',
    imagePosition: 'object-center',
    alt: 'Uniformed security officer on duty in a glass corporate tower lobby',
    description:
      'Alert uniformed officer overseeing main atrium entry and visitor desk protocols during peak business hours.',
  },
  {
    id: 'gal-2',
    title: 'Industrial Gatehouse Checkpoint',
    category: 'Industrial Security',
    location: 'Logistics Park',
    image: '/src/assets/images/hero_industrial_security_1795848131712.jpg',
    imagePosition: 'object-center',
    alt: 'Security team verifying vehicle credentials at a manufacturing plant gate',
    description:
      'Evening vehicle inspection and automated boom-barrier control at a high-throughput industrial warehouse.',
  },
  {
    id: 'gal-3',
    title: 'Gated Community Entrance Watch',
    category: 'Residential Security',
    location: 'Private Estates',
    image: '/src/assets/images/hero_residential_security_1795848131907.jpg',
    imagePosition: 'object-center',
    alt: 'Residential security guard assisting an arriving resident at a stone guardhouse',
    description:
      'Welcoming yet thorough perimeter screening at a gated residential enclave.',
  },
  {
    id: 'gal-4',
    title: 'Conference & VIP Credential Desk',
    category: 'Event Security',
    location: 'Convention Hall',
    image: '/src/assets/images/hero_event_security_1795848132442.jpg',
    imagePosition: 'object-center',
    alt: 'Formal event security officers checking VIP badges at a summit entrance',
    description:
      'Tailored-suit event security team coordinating smooth entry and discreet radio communication.',
  },
  {
    id: 'gal-5',
    title: '24/7 Surveillance Command Room',
    category: 'Operations Control',
    location: 'Central Dispatch',
    image: '/src/assets/images/about_command_center_1795848133012.jpg',
    imagePosition: 'object-center',
    alt: 'Security supervisors monitoring multi-screen perimeter CCTV feeds',
    description:
      'Trained supervisors tracking live perimeter cameras, access logs, and field guard check-ins around the clock.',
  },
  {
    id: 'gal-6',
    title: 'Executive Close Protection',
    category: 'Personal Security',
    location: 'Financial Corridor',
    image: '/src/assets/images/service_personal_protection_1795848133241.jpg',
    imagePosition: 'object-top',
    alt: 'Personal security specialist accompanying an executive near a transport vehicle',
    description:
      'Dedicated close-protection specialist maintaining continuous situational awareness during transit.',
  },
  {
    id: 'gal-7',
    title: 'Lobby Reception Screening',
    category: 'Office Security',
    location: 'Corporate Hub',
    image: '/src/assets/images/hero_corporate_security_1795848130459.jpg',
    imagePosition: 'object-[18%_45%]',
    alt: 'Corporate lobby reception desk and visitor management station',
    description:
      'Seamless coordination between front-desk reception staff and uniformed lobby security officers.',
  },
  {
    id: 'gal-8',
    title: 'Night Perimeter Patrol',
    category: 'Guard Services',
    location: 'Industrial Zone',
    image: '/src/assets/images/hero_industrial_security_1795848131712.jpg',
    imagePosition: 'object-[78%_35%]',
    alt: 'Security officer conducting evening patrol along an industrial gate perimeter',
    description:
      'High-visibility dusk and night perimeter rounds protecting outer gates and loading bays.',
  },
  {
    id: 'gal-9',
    title: 'Multi-Site Access Analytics',
    category: 'Commercial Security',
    location: 'Control Console',
    image: '/src/assets/images/about_command_center_1795848133012.jpg',
    imagePosition: 'object-[85%_40%]',
    alt: 'Operations supervisor reviewing site access logs and dispatch map',
    description:
      'Real-time verification of entry records and rapid escalation readiness for commercial properties.',
  },
];

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  iconName:
    | 'Award'
    | 'Shield'
    | 'Clock'
    | 'CheckCircle2'
    | 'HeartHandshake'
    | 'Lock';
  accentColor: 'blue' | 'red' | 'gold';
}

export const STRENGTHS: StrengthItem[] = [
  {
    id: 'trained-personnel',
    title: 'Professional & Trained Security Personnel',
    description:
      'Every guard completes police verification, physical fitness screening, emergency drill training, and etiquette instruction before deployment.',
    metric: '100% Vetted',
    iconName: 'Award',
    accentColor: 'blue',
  },
  {
    id: 'reliable-solutions',
    title: 'Reliable Security Solutions',
    description:
      'Custom post orders and shift schedules tailored to the exact layout, footfall, and risk profile of your premises.',
    metric: 'Site-Specific',
    iconName: 'Shield',
    accentColor: 'red',
  },
  {
    id: 'support-24-7',
    title: '24/7 Security Support',
    description:
      'Round-the-clock control room monitoring and field patrol officers ready for immediate backup or shift replacement.',
    metric: '24/7 Active',
    iconName: 'Clock',
    accentColor: 'gold',
  },
  {
    id: 'discipline-responsibility',
    title: 'Discipline & Responsibility',
    description:
      'Strict uniform turnout, punctual shift handovers, and transparent daily occurrence logs maintained at every post.',
    metric: 'Daily Audits',
    iconName: 'CheckCircle2',
    accentColor: 'blue',
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction',
    description:
      'Dedicated account managers conduct regular site reviews and act swiftly on client feedback to maintain consistent quality.',
    metric: 'Direct Oversight',
    iconName: 'HeartHandshake',
    accentColor: 'gold',
  },
  {
    id: 'commitment-safety',
    title: 'Commitment to Safety',
    description:
      'Proactive hazard identification, fire-safety awareness, and calm incident response protect lives, property, and business continuity.',
    metric: 'Zero Compromise',
    iconName: 'Lock',
    accentColor: 'red',
  },
];

export const CONTACT_INFO = {
  companyName: 'VARAHI SECURITY SERVICES',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  email: 'contact@varahisecurity.example.com',
  addressLine1: 'Plot No. 42, 2nd Floor, Madhapur Main Road',
  addressLine2: 'Hyderabad, Telangana 500081, India',
  hours: '24/7 Control Room · Mon–Sat Office: 9:00 AM – 7:00 PM',
  mapsUrl: 'https://maps.google.com/?q=Madhapur+Hyderabad+Telangana+500081',
};

export const OPERATIONAL_STANDARDS = {
  securityRecords: [
    'Gate Pass',
    'Visitor Pass',
    'Staff Movement Register',
    'Inward Register',
    'Outward Register',
    'Information Register',
    'Vehicle Movement Register',
    'Complete Safety Check',
  ],
  trainingModules: [
    '10 Days Training',
    'Physical Fitness Drill',
    'Safety Training',
    '10 Days Point of Duty Training',
    'First Day',
  ],
  certification: {
    duration: '45 Days',
    outcome: 'Certificate',
    description:
      'Personnel completing 45 days of verified field service and training evaluation receive an official certification.',
  },
  dutyAndHours: [
    { label: 'Shift Duration', value: '8 Hours Duty' },
    { label: 'Monthly Schedule', value: '26 Working Days' },
    { label: 'Standard Shift', value: 'General Shift' },
  ],
  physicalActivities: [
    { stage: 'OJT', activity: 'Trail Run' },
    { stage: '2 Days', activity: 'Freetrail Run' },
  ],
  manpower: {
    highlight: '4 Additional Manpower',
    description:
      'Dedicated standby manpower allocation of 4 additional personnel to cover leave relief, peak operational loads, and urgent site requirements.',
  },
  statutoryCompliance: [
    { code: 'Labour Welfare', detail: 'Employee Welfare & Benefits Compliance' },
    { code: 'GST', detail: 'Goods & Services Tax Registered Billing' },
    { code: 'PASAPA', detail: 'Private Security Agency Regulation Compliance' },
    { code: 'ESI', detail: 'Employees’ State Insurance Coverage' },
    { code: 'PF', detail: 'Provident Fund Statutory Contribution' },
  ],
};

