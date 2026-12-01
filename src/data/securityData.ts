export const BRAND_LOGO_URL = '/logo.png';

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
  overview: string;
  shiftCoverage: string;
  verificationMode: string;
  applicableSites: string;
  procedures: { step: string; detail: string }[];
  highlights: string[];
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
    overview:
      'Every main gate and secondary entry checkpoint deployed by VARAHI SECURITY SERVICES follows strict gate-pass control. No contractor, casual worker, delivery partner, or vendor enters or exits the premises without verified identity documents, authorized signatory approval, and an official numbered gate pass.',
    shiftCoverage: '24/7 Perimeter Control',
    verificationMode: 'Photo ID & Authorized Sign-Off',
    applicableSites: 'Factories, Defence Units, Warehouses & Construction Sites',
    procedures: [
      {
        step: 'Identity & Document Screening',
        detail:
          'Security personnel inspect valid government photo ID, work order, or vendor authorization letter before clearing gate access.',
      },
      {
        step: 'Serial-Numbered Pass Issuance',
        detail:
          'Issue an official stamped gate pass recording entry time, destination block, contact person, and authorized validity duration.',
      },
      {
        step: 'Tool & Kit Inspection',
        detail:
          'Declared contractor tools, equipment kits, and bags are checked and noted on the pass to prevent unauthorized site removal.',
      },
      {
        step: 'Exit Clearance & Pass Surrender',
        detail:
          'On departure, guards cross-verify exit stamp signatures from the site supervisor and collect the surrendered pass for audit.',
      },
    ],
    highlights: [
      'Prevents unauthorized entry at industrial and institutional perimeters',
      'Maintains complete shift-wise contractor & vendor headcount on premises',
      'Protects machinery, tools, and materials via returnable/non-returnable pass separation',
      'Ready for daily management audits and safety compliance inspections',
    ],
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
    overview:
      'Reception and lobby security officers serve as both the first line of access control and the welcoming face of your premises. Every guest undergoes courteous yet disciplined verification, host confirmation, and badging so your staff and sensitive zones stay protected without delaying genuine visitors.',
    shiftCoverage: 'Office Hours & 24/7 Shift Cover',
    verificationMode: 'Host Call Confirmation & Badge Tracking',
    applicableSites: 'Corporate Offices, Hospitals, Colleges & Gated Communities',
    procedures: [
      {
        step: 'Visitor Log Registration',
        detail:
          'Record visitor name, phone number, purpose of visit, organization, and verified government ID details at reception.',
      },
      {
        step: 'Host Department Verification',
        detail:
          'Confirm appointment or walk-in authorization directly with the concerned host officer or resident before granting entry.',
      },
      {
        step: 'Visible Visitor Badge Issuance',
        detail:
          'Issue a clearly marked visitor lanyard/badge restricting access strictly to approved floors, lobbies, or meeting rooms.',
      },
      {
        step: 'Sign-Out & Return-Time Audit',
        detail:
          'Verify host sign-off on exit, collect the badge, and log exact departure time before opening the exit gate.',
      },
    ],
    highlights: [
      'Zero unescorted or unannounced walk-ins inside sensitive work zones',
      'Polite, trained front-desk etiquette aligned with corporate hospitality',
      'Instant evacuation headcount tracking during fire or emergency drills',
      'Baggage and parcel screening prior to reception clearance',
    ],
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
    overview:
      'Accurate workforce attendance and after-hours movement records are essential for HR compliance, payroll verification, and workplace security. Our trained gate guards maintain neat, tamper-free hardbound Staff Movement Registers alongside biometric or card-reader checkpoints.',
    shiftCoverage: 'All Shifts (8 Hr / 24x7)',
    verificationMode: 'ID Card Match & Supervisor Sign-Off',
    applicableSites: 'Manufacturing Plants, Offices, Educational Campuses & Hotels',
    procedures: [
      {
        step: 'Shift Arrival & ID Check',
        detail:
          'Verify employee company ID badges at shift changes and record punctual in-times in chronological sequence.',
      },
      {
        step: 'Mid-Shift Exit Permission Log',
        detail:
          'Log any temporary mid-shift step-outs only against signed supervisor permission slips.',
      },
      {
        step: 'Overtime & After-Hours Tracking',
        detail:
          'Maintain dedicated tracking for late-staying personnel and night-shift staff so lone workers remain accounted for.',
      },
      {
        step: 'Daily Shift Handover Reconciliation',
        detail:
          'Incoming and outgoing guard supervisors tally active headcount and sign off register pages at every shift change.',
      },
    ],
    highlights: [
      'Eliminates unauthorized late-night access to offices and workshops',
      'Provides transparent backup records alongside biometric attendance systems',
      'Ensures clear emergency muster roll count during incidents',
      'Chronological, legible physical records audited daily by field officers',
    ],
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
    overview:
      'Every rupee of raw material, spare part, or courier consignment entering your premises is safeguarded at the gate through our Inward Register protocol. Security officers match physical counts and packaging seals against delivery challans and purchase orders before stamping entry clearance.',
    shiftCoverage: '24/7 Receiving Gate Control',
    verificationMode: 'Invoice / DC Verification & Physical Count',
    applicableSites: 'Industries, Warehouses, Logistics Parks & Commercial Complexes',
    procedures: [
      {
        step: 'Challan & Purchase Order Matching',
        detail:
          'Inspect vendor delivery challan, invoice number, GST details, and vehicle waybill prior to unloading clearance.',
      },
      {
        step: 'Physical Quantity & Seal Verification',
        detail:
          'Count cartons, drums, or pallets and inspect seal integrity to catch shortages or transit damage immediately at the gate.',
      },
      {
        step: 'Gate Entry Stamp & Register Entry',
        detail:
          'Assign sequential inward serial number, date/time stamp the invoice, and log supplier and stores department details.',
      },
      {
        step: 'Stores Handover Confirmation',
        detail:
          'Obtain receiving signature from the authorized stores or warehouse keeper to close the inward gate cycle.',
      },
    ],
    highlights: [
      'Stops billing discrepancies and short-delivery disputes at the gate itself',
      'Prevents contraband or unauthorized items from entering industrial sites',
      'Maintains crystal-clear audit trail between security gate and stores team',
      'Zero unrecorded deliveries outside official warehouse hours',
    ],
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
    overview:
      'Outbound material leakage and unverified scrap or finished-goods movement can cause severe financial loss. VARAHI SECURITY SERVICES enforces zero-exception physical inspection at loading docks and exit gates, ensuring every outbound item matches signed management gate passes.',
    shiftCoverage: '24/7 Dispatch Gate Supervision',
    verificationMode: '100% Physical Inspection & RGP/NRGP Check',
    applicableSites: 'Factories, Engineering Units, Warehouses & Godowns',
    procedures: [
      {
        step: 'Authorized Outward Pass Check',
        detail:
          'Verify original Returnable (RGP) or Non-Returnable Gate Pass (NRGP) bearing approved department signatures.',
      },
      {
        step: '100% Vehicle & Cargo Inspection',
        detail:
          'Physically inspect outbound cartons, toolboxes, scrap loads, and vehicle cabins to confirm exact quantity match.',
      },
      {
        step: 'Returnable Material Follow-Up Log',
        detail:
          'Flag returnable repair machinery or calibration tools with expected return dates for timely recovery tracking.',
      },
      {
        step: 'Dispatch Clearance & Seal Verification',
        detail:
          'Log final exit time, driver signature, and container lock/seal number before raising the boom barrier.',
      },
    ],
    highlights: [
      'Prevents pilferage, unauthorized tool removal, and scrap over-loading',
      'Strict control over returnable vs. non-returnable equipment movement',
      'Verified exit timestamps aligned with client dispatch invoices',
      'Trained loading-bay checks supervised by senior field officers',
    ],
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
    overview:
      'The Information Register (Daily Occurrence Book) serves as the legal and operational memory of every security post. From key-room handovers and management special instructions to alarm activations and night-round observations, every critical event is documented clearly and accurately.',
    shiftCoverage: 'Continuous 24/7 Shift Log',
    verificationMode: 'Supervisor Counter-Sign Every Shift',
    applicableSites: 'All Commercial, Industrial, Residential & Institutional Sites',
    procedures: [
      {
        step: 'Shift Takeover & Equipment Check',
        detail:
          'Incoming guards record status of walkie-talkies, torches, keys, CCTV screens, and locks at the start of duty.',
      },
      {
        step: 'Special Instructions & Circulars',
        detail:
          'Log management VIP visit notices, restricted access memos, and temporary contractor schedules for all shifts to follow.',
      },
      {
        step: 'Incident & Anomaly Recording',
        detail:
          'Document unusual perimeter activity, power outages, maintenance alerts, or safety hazards with exact timestamps.',
      },
      {
        step: 'Visiting Officer Inspection Notes',
        detail:
          'Area supervisors inspect and sign the register during day and surprise night rounds to verify post discipline.',
      },
    ],
    highlights: [
      'Creates seamless communication across morning, evening, and night shifts',
      'Tracks asset custody including site master keys and emergency gear',
      'Provides verified incident timelines for management & insurance review',
      'Reinforces guard alertness during surprise night checks',
    ],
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
    overview:
      'Uncontrolled vehicle entry creates congestion, parking disputes, and safety blind spots. Our gate guards manage boom barriers and vehicle lanes systematically—recording registration plates, driver licenses, boot/cabin checks, and company vehicle odometer readings cleanly.',
    shiftCoverage: '24/7 Main Gate & Parking Control',
    verificationMode: 'License, Boot & Odometer Check',
    applicableSites: 'Logistics Yards, Corporate Parks, Apartments & Hospitals',
    procedures: [
      {
        step: 'Registration & Driver Verification',
        detail:
          'Record full license plate number, vehicle type, driver name, and valid driving license at the entry barrier.',
      },
      {
        step: 'Boot, Cabin & Undercarriage Check',
        detail:
          'Conduct mandatory visual trunk and cargo inspection before permitting vehicle clearance inside the compound.',
      },
      {
        step: 'Company Fleet Odometer Logging',
        detail:
          'Note outgoing and incoming kilometer readings and fuel remarks for client pool cars and transport vans.',
      },
      {
        step: 'Parking Bay & Traffic Regulation',
        detail:
          'Direct heavy trucks, vendor vans, and visitor cars into designated bays while keeping fire-tender lanes 100% clear.',
      },
    ],
    highlights: [
      'Keeps emergency routes and fire-fighting vehicle paths clear at all times',
      'Accurate fuel and trip accountability for company transport vehicles',
      'Eliminates unauthorized overnight parking inside gated compounds',
      'Smooth peak-hour traffic marshaling at gates',
    ],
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
    overview:
      'True security goes beyond standing at a gate. VARAHI SECURITY SERVICES guards conduct scheduled hourly and night-time roving safety patrols covering fire extinguishers, hydrant pressure points, electrical rooms, perimeter walls, lighting blind spots, and critical lock seals.',
    shiftCoverage: 'Hourly Day & Night Roving Patrols',
    verificationMode: 'Patrol Checklist & Night Round Audit',
    applicableSites: 'Industrial Plants, Warehouses, Colleges, Hotels & Estates',
    procedures: [
      {
        step: 'Perimeter Wall & Gate Lock Inspection',
        detail:
          'Inspect compound walls, fencing, padlocks, shutters, and emergency exits after close of business hours.',
      },
      {
        step: 'Fire-Fighting & Safety Gear Audit',
        detail:
          'Check fire extinguisher expiry tags, hose reels, sand buckets, and ensure fire exits remain completely unobstructed.',
      },
      {
        step: 'Utility, Lighting & Hazard Watch',
        detail:
          'Monitor generator rooms, water pump switches, fused perimeter lights, and report short-circuits or leaks immediately.',
      },
      {
        step: 'Surprise Night Supervision Verification',
        detail:
          'Field officers conduct unannounced nighttime rounds to ensure alert patrolling and timely morning handovers.',
      },
    ],
    highlights: [
      'Early detection of fire hazards, water leaks, or open shutters after hours',
      'Guards trained in basic fire-fighting response and emergency evacuation',
      'Reduces theft, vandalism, and nighttime boundary breach risks',
      'Clear daily safety audit sign-off for site facility managers',
    ],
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
  imageFit?: 'cover' | 'contain';
  cardBg?: string;
  alt: string;
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Leadership & Command Briefing',
    category: 'Operations Leadership',
    location: 'Visakhapatnam',
    image: '/gallery/gallery-01.jpg',
    imagePosition: 'object-top',
    alt: 'VARAHI SECURITY SERVICES officer Y.V.T.R. Ravi Raju with leadership and client representatives',
    description:
      'Command leadership coordination between senior uniformed officers and management partners.',
  },
  {
    id: 'gal-2',
    title: 'Commanding Officer Profile',
    category: 'Leadership & Discipline',
    location: 'Training Division',
    image: '/gallery/gallery-02.jpg',
    imagePosition: 'object-center',
    imageFit: 'contain',
    cardBg: 'bg-gradient-to-b from-[#033ECC] from-75% to-[#1D2212]',
    alt: 'Senior uniformed commanding officer portrait',
    description:
      'Experienced ex-service leadership guiding drill discipline, supervision, and personnel readiness.',
  },
  {
    id: 'gal-3',
    title: 'Field Inspection & Parade Ground',
    category: 'Field Training',
    location: 'Parade Ground',
    image: '/gallery/gallery-03.jpg',
    imagePosition: 'object-top',
    alt: 'Uniformed officer on duty at an open parade and inspection ground',
    description:
      'Active field inspection and parade-ground readiness supervision for deployed guard units.',
  },
  {
    id: 'gal-4',
    title: 'Industrial Facility Gate Deployment',
    category: 'Industrial Security',
    location: 'Visakhapatnam',
    image: '/gallery/gallery-04.jpg',
    imagePosition: 'object-[center_20%]',
    alt: 'Uniformed security guard standing at attention outside Krasny Defence Technologies gate in Visakhapatnam',
    description:
      'Disciplined uniformed perimeter guard posted at Krasny Defence Technologies Pvt. Ltd., Visakhapatnam.',
  },
  {
    id: 'gal-5',
    title: 'Salute & Uniform Turnout',
    category: 'Guard Discipline',
    location: 'Active Post',
    image: '/gallery/gallery-05.jpg',
    imagePosition: 'object-[center_15%]',
    alt: 'Uniformed security guard giving a smart ceremonial salute',
    description:
      'Crisp uniform turnout, beret standards, and disciplined saluting protocol across duty posts.',
  },
  {
    id: 'gal-6',
    title: 'Lady Security Officer Duty Post',
    category: 'Access Control',
    location: 'Visakhapatnam',
    image: '/gallery/gallery-06.jpg',
    imagePosition: 'object-[center_18%]',
    alt: 'Trained woman security guard standing at attention at a building entrance checkpoint',
    description:
      'Trained female security personnel ensuring vigilant entrance screening and premises safety.',
  },
  {
    id: 'gal-7',
    title: 'Plant Perimeter Gate Guarding',
    category: 'Industrial Security',
    location: 'Pedagantyada, Visakhapatnam',
    image: '/gallery/gallery-07.jpg',
    imagePosition: 'object-[center_15%]',
    alt: 'Security guard on main gate watch at Industrial Estate Pedagantyada, Visakhapatnam',
    description:
      'Full-shift gatehouse vigilance protecting industrial estate entries, staff, and material movement.',
  },
  {
    id: 'gal-8',
    title: 'Police & Battalion Outreach Ceremony',
    category: 'Official Coordination',
    location: 'Andhra Pradesh',
    image: '/gallery/gallery-08.jpg',
    imagePosition: 'object-top',
    alt: 'VARAHI team presenting commemorative material to uniformed battalion and police officers',
    description:
      'Strong coordination and goodwill outreach with uniformed police and battalion leadership.',
  },
  {
    id: 'gal-9',
    title: 'Colours of Courage 2026 Presentation',
    category: 'Official Event',
    location: 'Srikakulam Region',
    image: '/gallery/gallery-09.jpg',
    imagePosition: 'object-top',
    alt: 'Uniformed officers and leadership team holding the Colours of Courage 2026 calendar',
    description:
      'Ceremonial presentation of the Colours of Courage 2026 publication with senior uniformed personnel.',
  },
  {
    id: 'gal-10',
    title: 'Departmental Felicitation Moment',
    category: 'Official Coordination',
    location: 'Command Grounds',
    image: '/gallery/gallery-10.jpg',
    imagePosition: 'object-top',
    alt: 'Management representatives and uniformed officers during a formal presentation outdoors',
    description:
      'Formal community and departmental engagement strengthening trust and operational standards.',
  },
  {
    id: 'gal-11',
    title: 'Security That Protects Your Investment',
    category: 'Service Assurance',
    location: 'Visakhapatnam & Srikakulam',
    image: '/gallery/gallery-11.jpg',
    imagePosition: 'object-center',
    alt: 'Compass graphic pointing toward Investment protection',
    description:
      'Reliable security guarding that safeguards your business assets, premises, and long-term investments.',
  },
  {
    id: 'gal-12',
    title: '100% Satisfaction Guaranteed',
    category: 'Quality Commitment',
    location: 'All Deployments',
    image: '/gallery/gallery-12.jpg',
    imagePosition: 'object-center',
    alt: '100% Satisfaction Guaranteed emblem',
    description:
      'Unwavering commitment to punctual attendance, verified guards, and client satisfaction at every site.',
  },
  {
    id: 'gal-13',
    title: '5th Bn APSP Vizianagaram Meet',
    category: 'Institutional Ties',
    location: 'Vizianagaram',
    image: '/gallery/gallery-13.jpg',
    imagePosition: 'object-top',
    alt: 'Leadership handshake and official courtesy visit at 5th Bn APSP Vizianagaram office',
    description:
      'Official courtesy visit and professional exchange at 5th Bn APSP, Vizianagaram.',
  },
  {
    id: 'gal-14',
    title: 'Ceremonial Parade & Trophy Honour',
    category: 'Honours & Awards',
    location: 'Parade Ceremony',
    image: '/gallery/gallery-14.jpg',
    imagePosition: 'object-[center_22%]',
    alt: 'Decorated uniformed woman officer holding a ceremonial championship trophy on red parade carpet',
    description:
      'Proud heritage of parade excellence, discipline, and ceremonial honours in service.',
  },
  {
    id: 'gal-15',
    title: 'Decorated Officer Commendation',
    category: 'Honours & Awards',
    location: 'Service Archive',
    image: '/gallery/gallery-15.jpg',
    imagePosition: 'object-top',
    alt: 'Portrait of a uniformed woman officer in service cap',
    description:
      'Dedication, courage, and distinguished uniform service inspiring our trained workforce.',
  },
  {
    id: 'gal-16',
    title: 'State Parade Award Presentation',
    category: 'Honours & Awards',
    location: 'Parade Grounds',
    image: '/gallery/gallery-16.jpg',
    imagePosition: 'object-top',
    alt: 'Decorated uniformed woman officer receiving ceremonial citation at official parade',
    description:
      'Honouring exemplary uniform service and distinction during the ceremonial parade.',
  },
  {
    id: 'gal-17',
    title: 'Women Cadet & Officer Squad',
    category: 'Trained Force',
    location: 'Training Wing',
    image: '/gallery/gallery-17.jpg',
    imagePosition: 'object-top',
    alt: 'Group of disciplined women cadets and uniformed officer in khakis',
    description:
      'Disciplined women training squad building readiness, teamwork, and command presence.',
  },
  {
    id: 'gal-18',
    title: '13(A) Battalion NCC Meet',
    category: 'Institutional Ties',
    location: 'Visakhapatnam',
    image: '/gallery/gallery-18.jpg',
    imagePosition: 'object-top',
    alt: 'VARAHI representative presenting keepsake to officer P S Rao at 13(A) Battalion NCC Visakhapatnam',
    description:
      'Official coordination and courtesy exchange with senior personnel at 13(A) Battalion NCC, Visakhapatnam.',
  },
  {
    id: 'gal-19',
    title: 'Field Deployment Strategy Meet',
    category: 'Operations Briefing',
    location: 'Visakhapatnam',
    image: '/gallery/gallery-19.jpg',
    imagePosition: 'object-[center_20%]',
    alt: 'Uniformed personnel and VARAHI management reviewing field deployment plans',
    description:
      'On-ground coordination briefing with veteran instructors and operational leadership.',
  },
  {
    id: 'gal-20',
    title: 'Personnel & Training Review',
    category: 'Operations Briefing',
    location: 'Command Desk',
    image: '/gallery/gallery-20.jpg',
    imagePosition: 'object-[center_25%]',
    alt: 'Management and uniformed instructors discussing training schedules and site documents',
    description:
      'Reviewing training guidelines, duty registers, and site readiness protocols with instructors.',
  },
  {
    id: 'gal-21',
    title: 'Duty Roster & Supervision Session',
    category: 'Operations Briefing',
    location: 'Visakhapatnam',
    image: '/gallery/gallery-21.jpg',
    imagePosition: 'object-[center_20%]',
    alt: 'Security team and uniformed supervisors inspecting shift plans and briefing sheets',
    description:
      'Collaborative planning session aligning guard supervision, shift schedules, and compliance standards.',
  },
  {
    id: 'gal-22',
    title: 'Site Operations Consultation',
    category: 'Operations Briefing',
    location: 'Visakhapatnam',
    image: '/gallery/gallery-22.jpg',
    imagePosition: 'object-[center_20%]',
    alt: 'Leadership and military-trained personnel discussing site protection procedures',
    description:
      'Structured operational discussion with experienced defence-background coordinators.',
  },
  {
    id: 'gal-23',
    title: '13 Andhra Battalion NCC Visit',
    category: 'Institutional Ties',
    location: 'Visakhapatnam',
    image: '/gallery/gallery-23.jpg',
    imagePosition: 'object-top',
    alt: 'Formal office visit with uniformed officer at 13 Andhra Battalion NCC Visakhapatnam',
    description:
      'Formal goodwill and operational coordination visit at 13 Andhra Battalion NCC, Visakhapatnam.',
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
  phoneDisplay: '+91 89194 18447',
  phoneHref: 'tel:+918919418447',
  secondaryPhoneDisplay: '+91 70131 66121',
  secondaryPhoneHref: 'tel:+917013166121',
  whatsappNumber: '918919418447',
  email: 'yedlavtrraviraju@gmail.com',
  addressLine1: 'Dwaraka Nagar, St. Line',
  addressLine2: 'Visakhapatnam - 530016, Andhra Pradesh',
  trainingCenter:
    'Srikakulam Road, Pisini Village, Ranastalam Mandal, Near Sri Durga Varahi Temple',
  hours: '24/7 Control Room · Mon–Sat: 9:00 AM – 7:00 PM',
  mapsUrl: 'https://www.google.com/maps?q=18.15371322631836,83.65909576416016&z=17&hl=en',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=18.15371322631836,83.65909576416016&z=15&output=embed',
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
    '1 Month Training (New Joining Personnel)',
    '10 Days Training',
    'Physical Fitness Drill',
    'Safety Training',
    '10 Days Point of Duty Training',
    'First Day',
  ],
  eligibilityAndCenter: {
    specs: [
      { label: 'Age Limit', value: '20 – 55 Years' },
      { label: 'Minimum Height', value: '5.5 ft' },
      { label: 'New Joining Training', value: '1 Month' },
    ],
    centerAddress:
      'Srikakulam Road, Pisini Village, Ranastalam Mandal, Near Sri Durga Varahi Temple',
  },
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

