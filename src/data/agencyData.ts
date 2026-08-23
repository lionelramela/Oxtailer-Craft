import { ServiceDivision, PackageTier, AddOnService, TestimonialCaseStudy } from '../types';

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappRaw: string;
  whatsappUrl: (customMsg?: string) => string;
}

export const MAIN_CONTACTS: ContactPerson[] = [
  {
    name: 'Madimetja',
    role: 'Lead Business & Compliance Consultant',
    phone: '072 546 9625',
    phoneDisplay: '072 546 9625',
    phoneTel: '+27725469625',
    whatsappRaw: '27725469625',
    whatsappUrl: (customMsg = "Hi Madimetja, I'd like a quick business consultation with Oxtailer Consulting & Marketing.") => 
      `https://wa.me/27725469625?text=${encodeURIComponent(customMsg)}`,
  },
  {
    name: 'Lionel',
    role: 'Lead Growth & Technical Specialist',
    phone: '062 643 0542',
    phoneDisplay: '062 643 0542',
    phoneTel: '+27626430542',
    whatsappRaw: '27626430542',
    whatsappUrl: (customMsg = "Hi Lionel, I'd like a quick business consultation with Oxtailer Consulting & Marketing.") => 
      `https://wa.me/27626430542?text=${encodeURIComponent(customMsg)}`,
  },
  {
    name: 'Refilwe',
    role: 'Business Consultant & Client Relations',
    phone: '078 780 9677',
    phoneDisplay: '078 780 9677',
    phoneTel: '+27787809677',
    whatsappRaw: '27787809677',
    whatsappUrl: (customMsg = "Hi Refilwe, I'd like a quick business consultation with Oxtailer Consulting & Marketing.") => 
      `https://wa.me/27787809677?text=${encodeURIComponent(customMsg)}`,
  },
];

export const AGENCY_INFO = {
  name: 'OXTAILER CONSULTING & MARKETING',
  tagline: 'From Registration to Revenue',
  positioning: 'Business Consulting, Marketing & Digital Growth Agency',
  subheading: 'Serving Mapela • Ga-Sekhaolelo • Mokopane • Mahwelereng, Limpopo',
  contacts: MAIN_CONTACTS,
  phone: '072 546 9625 / 062 643 0542 / 078 780 9677',
  whatsappDisplay: 'Madimetja: 072 546 9625 • Lionel: 062 643 0542 • Refilwe: 078 780 9677',
  whatsappRaw: '27725469625',
  whatsappLionelRaw: '27626430542',
  whatsappRefilweRaw: '27787809677',
  email: 'info@oxtailer.co.za',
  address: 'Suite 4, Mining Business Corridor, Mokopane / Mapela, Limpopo',
  serviceHours: 'Monday – Friday: 08:00 – 17:30 | Saturday: 08:30 – 13:00',
  auditScanCount: 82,
};

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'div-1',
    number: 1,
    title: 'Business Registration & Compliance',
    subtitle: 'Administrative assistance for CIPC, SARS, B-BBEE, CSD, CIDB, NHBRC & COID',
    tag: 'Consulting + Technical',
    description: 'We help local entrepreneurs and established contractors become formally registered, tax-compliant and tender-ready for private mining contracts and municipal tenders.',
    iconName: 'FileCheck',
    startingPrice: 'From R650',
    bestSuitedFor: 'New startups, informal businesses formalising, and contractors preparing for tenders.',
    targetPackages: ['Starter (R1,499)', 'Business Compliance (R3,499)', 'Government & Tender Ready (R7,500)', 'Contractor Ready (R9,500)', 'Mining Supplier Ready (R12,500)'],
    deliverables: [
      'CIPC Company Registration (Pty Ltd, NPC, standard MOI)',
      'SARS Income Tax profile activation & eFiling setup',
      'Tax Compliance Status (TCS / Tax Clearance PIN) assistance',
      'B-BBEE Sector-Code Assessment & Sworn Affidavit preparation',
      'CSD (Central Supplier Database) full registration & renewal',
      'CIDB Contractor grading (Grades 1 to 9) & class-of-works submission',
      'NHBRC home-builder registration & compliance renewals',
      'UIF, PAYE, SDL & Compensation Fund (COID Letter of Good Standing)',
      'Tender-readiness audit & structured digital compliance folder'
    ]
  },
  {
    id: 'div-2',
    number: 2,
    title: 'Branding & Corporate Documents',
    subtitle: 'Established, trustworthy presentation both on paper and on screen',
    tag: 'Technical',
    description: 'Everything your enterprise needs to win trust with procurement officers, corporate mining supply chains, and demanding customers.',
    iconName: 'Palette',
    startingPrice: 'From R350',
    bestSuitedFor: 'Businesses wanting to look established, professional and tender-credible.',
    targetPackages: ['Starter Plus (R2,499)', 'Professional Business (R4,999)', 'Contractor Ready (R9,500)', 'Mining Supplier Ready (R12,500)'],
    deliverables: [
      'Corporate Logo Design, brand colours, typography & style guide',
      'Print-ready Business Cards, Letterheads & Email Signatures',
      'Official Invoices, Quotations, and Purchase Order templates',
      '8–12 Page Corporate Company Profile & Capability Statement',
      'Key Staff CV Formatting, Director Profiles & Org Charts',
      'Project Portfolios, Equipment/Asset Schedules & Reference Lists',
      'Company Stamp Artwork & Certified Document Covers'
    ]
  },
  {
    id: 'div-3',
    number: 3,
    title: 'Website, Digital Presence & CRM',
    subtitle: 'Fast, mobile-responsive web development, Google Business & CRM setup',
    tag: 'Technical',
    description: 'Build your primary digital storefront with local search dominance on Google Maps, WhatsApp Business integration, and a centralized lead CRM.',
    iconName: 'Globe',
    startingPrice: 'From R500',
    bestSuitedFor: 'Any local business losing walk-ins or calls due to thin Google listings and missing websites.',
    targetPackages: ['Professional Business (R4,999)', 'Digital Growth (R5,500+)', 'Lead Generation Pro (R7,500+)', 'Full Business Launch (R15,000)'],
    deliverables: [
      'Modern, high-speed, mobile-optimised business website or landing page',
      'Google Business Profile setup, category optimization & 5-star review system',
      'WhatsApp Business setup, product catalogues & quick enquiry flows',
      'Local SEO keyword targeting (Mapela, Mokopane, Mahwelereng ranking)',
      'Zoho CRM (or equivalent) setup with customer database & pipeline stages',
      'Custom lead-capture forms, Google Maps embeds & click-to-WhatsApp links'
    ]
  },
  {
    id: 'div-4',
    number: 4,
    title: 'Marketing & Lead Generation',
    subtitle: 'Targeted Google Ads, Meta advertising, and organic social media management',
    tag: 'Technical',
    description: 'Turn cold traffic into qualified enquiries with predictable lead funnels across Facebook, Instagram, TikTok and Google Search.',
    iconName: 'Megaphone',
    startingPrice: 'From R2,500/mo',
    bestSuitedFor: 'Businesses with established compliance looking for consistent inbound customer enquiries.',
    targetPackages: ['Digital Growth (R2,500/mo)', 'Lead Generation Pro (R4,500/mo)', 'Business Growth Premium (R7,500/mo)'],
    deliverables: [
      'Google Search & Local Ads setup with high-intent keyword targeting',
      'Meta (Facebook & Instagram) targeted lead generation campaigns',
      'Monthly social media content calendars with caption writing & hashtag research',
      'Lead pipeline tracking: New → Contacted → Qualified → Quote → Won',
      'Monthly performance reporting: Cost per lead, reach, and conversion rate'
    ]
  },
  {
    id: 'div-5',
    number: 5,
    title: 'Content Production',
    subtitle: 'Commercial photography, project videography, social reels & digital catalogues',
    tag: 'Technical',
    description: 'Showcase your real projects, fleet, team, dishes, and premises with crisp photography and short-form video that commands trust.',
    iconName: 'Camera',
    startingPrice: 'From R1,500',
    bestSuitedFor: 'Restaurants, guest lodges, construction sites, farms, auto detailers, and retail.',
    targetPackages: ['Mining Supplier Ready (R12,500)', 'Business Growth Premium (R7,500/mo)', 'Complete Business Partner (R12,500/mo)'],
    deliverables: [
      'Commercial premises, fleet, equipment, and staff photography',
      'Construction & civil site progress photography for company portfolios',
      'Short-form promotional video & social reels (TikTok / Instagram)',
      'Corporate intro videos & client testimonial recordings',
      'Promotional banners, pull-up banners, flyers, menus & price lists'
    ]
  },
  {
    id: 'div-6',
    number: 6,
    title: 'Workflow Automation (n8n)',
    subtitle: 'Instant WhatsApp acknowledgements, automated reminders & CRM sync',
    tag: 'Technical',
    description: 'Connect WhatsApp, Google Sheets, CRM, calendars, and Facebook lead forms into automated workflows so no customer enquiry is ever dropped.',
    iconName: 'Zap',
    startingPrice: 'From R2,500 + R500/mo',
    bestSuitedFor: 'Every business running marketing that wants 24/7 instant lead responses without manual work.',
    targetPackages: ['Automation Starter (R2,500+R500/mo)', 'Automation Growth (R6,000+R1,200/mo)', 'Complete Business Partner (R12,500/mo)'],
    deliverables: [
      'New Lead Trigger → Instant WhatsApp greeting + automatic CRM database sync',
      'Booking & Appointment automatic SMS / WhatsApp reminders (cuts no-shows)',
      'Automated Google Review request sequences following completed projects',
      'Compliance renewal reminder engine (CIPC Annual Returns, CIDB, Tax)',
      'WhatsApp catalogue auto-replies for pricing, operating hours & delivery queries',
      'Cross-platform lead aggregation (Facebook + Google + Website into 1 dashboard)'
    ]
  }
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 'R1,499',
    numericPrice: 1499,
    category: 'Registration & Setup',
    bestFor: 'New entrepreneurs and informal businesses taking their first formal step',
    features: [
      'CIPC Company Registration assistance & name reservation',
      'Official registration certificate & standard MOI documents',
      'SARS Income Tax profile & eFiling setup assistance',
      'B-BBEE Sworn Affidavit preparation assistance',
      'CSD (Central Supplier Database) registration assistance',
      'WhatsApp Business setup & professional email configuration',
      'Google Business Profile setup & structured compliance folder'
    ]
  },
  {
    id: 'starter-plus',
    name: 'Starter Plus',
    price: 'R2,499',
    numericPrice: 2499,
    category: 'Registration & Setup',
    bestFor: 'Newly registered business wanting an immediate professional presentation',
    features: [
      'Everything in Starter package included',
      'Professional logo design, business card & letterhead',
      'Digital quotation & invoice templates with company details',
      'Google Business Profile optimisation with hours & categories',
      'Facebook & Instagram business pages setup',
      'WhatsApp Business catalogue + 5 branded social-media posts',
      'Basic company profile & services introduction sheet'
    ]
  },
  {
    id: 'business-compliance',
    name: 'Business Compliance',
    price: 'R3,499',
    numericPrice: 3499,
    category: 'Registration & Setup',
    bestFor: 'Existing business needing its compliance paperwork fully audited and organised',
    features: [
      'Full compliance audit: CIPC status, SARS profile, B-BBEE, CSD, UIF, COID',
      'SARS/eFiling assistance & Tax Compliance Status (TCS PIN) assistance',
      'CSD supplier profile update and verification check',
      'Structured Business Compliance Master Folder (digital & print ready)',
      'Comprehensive Business Compliance Report with action status matrix',
      'Annual returns & renewal timeline tracking plan'
    ]
  },
  {
    id: 'professional-business',
    name: 'Professional Business',
    price: 'R4,999',
    numericPrice: 4999,
    badge: 'Most Popular First Step',
    highlight: true,
    category: 'Registration & Setup',
    bestFor: 'Business wanting to look fully established and authoritative online and offline',
    features: [
      'Everything in Starter Plus included',
      'Premium brand identity: Logo, color palette, typography guidelines',
      'Full stationery suite: Business card, letterhead, invoice, quote, email sign-off',
      '8–12 Page Executive Company Profile with services & staff bios',
      '1-Page high-speed professional website with WhatsApp direct chat',
      'Complete social presence: Facebook, Instagram, LinkedIn, Google Business',
      'Capability statement ready for RFQs and local procurement'
    ]
  },
  {
    id: 'government-tender-ready',
    name: 'Government & Tender Ready',
    price: 'R7,500',
    numericPrice: 7500,
    category: 'Tender & Sector Ready',
    bestFor: 'SME aiming to become procurement-ready for municipal and state contracts',
    features: [
      'Full CIPC, SARS eFiling, Tax Clearance (TCS PIN) assistance',
      'CSD registration/update, B-BBEE affidavit, UIF and COID assessment',
      'Comprehensive Tender-Formatted Corporate Company Profile',
      'Capability statement, organogram chart, staff CV formatting',
      'Equipment & plant assets schedule, verified references section',
      'Professional 1-page website, Google Business Profile & LinkedIn',
      'Structured Digital Tender Vault (pre-organized for rapid RFQ submission)'
    ]
  },
  {
    id: 'contractor-ready',
    name: 'Contractor Ready',
    price: 'R9,500',
    numericPrice: 9500,
    badge: 'Contractor Special',
    highlight: true,
    category: 'Tender & Sector Ready',
    bestFor: 'Construction, electrical, civil engineering, and plumbing contractors',
    features: [
      'Complete CIPC, SARS, B-BBEE, CSD, UIF and COID compliance pack',
      'CIDB grading application assistance (class-of-works assessment)',
      'NHBRC home-builders registration support where applicable',
      'Contractor-grade corporate identity, logo, and stationery suite',
      'Civil/Construction capability statement with project track record',
      'Professional contractor website with project portfolio showcase',
      '10 Social media graphics, 5 project case posts, and content plan'
    ]
  },
  {
    id: 'mining-supplier-ready',
    name: 'Mining Supplier Ready',
    price: 'R12,500',
    numericPrice: 12500,
    badge: 'Mogalakwena Mining Tier',
    category: 'Tender & Sector Ready',
    bestFor: 'Suppliers and service providers targeting the Mogalakwena platinum mining economy',
    features: [
      'Full CIPC review, SARS compliance, Tax PIN, B-BBEE, CSD, CIDB, COID',
      'Mining-grade company profile, supplier profile, and capability booklet',
      'Professional on-site photography of premises, machinery, and fleet',
      'Corporate website, business email, Google Business, and LinkedIn page',
      '10 Social-media graphics, 5 professional industry posts & lead strategy',
      'Equipment schedules, safety compliance placeholder, and director profiles',
      'Complete Digital Procurement Vault ready for mine vendor onboarding'
    ]
  },
  {
    id: 'full-business-launch',
    name: 'Full Business Launch',
    price: 'R15,000',
    numericPrice: 15000,
    category: 'Tender & Sector Ready',
    bestFor: 'Complete idea-to-market setup in one turnkey, all-inclusive engagement',
    features: [
      'Turnkey legal formalisation: CIPC, SARS, B-BBEE, CSD setup',
      'Complete brand package: Logo, style guide, full business stationery suite',
      '8–12 Page company profile and glossy services brochure',
      'High-performance multi-page website with lead forms and WhatsApp chat',
      'Full digital presence: Google Business, WhatsApp Business, Social pages',
      '10 Branded social posts, 5 launch ads, CRM setup, and launch marketing campaign'
    ]
  },
  {
    id: 'digital-growth',
    name: 'Digital Growth Retainer',
    price: 'R2,500',
    priceSubtext: '/month',
    setupFee: 'R5,500 once-off setup',
    numericPrice: 2500,
    isMonthly: true,
    category: 'Growth & Retainer',
    bestFor: 'Established businesses with compliance sorted that need a steady flow of customers',
    features: [
      'Setup includes: Website, Google Business optimization, WhatsApp CRM, lead form',
      'Monthly social media management (12 branded posts + 4 short reels)',
      'Google Business Profile weekly posts & review management',
      'WhatsApp promotional campaigns & customer broadcast management',
      'Lead pipeline tracking & comprehensive monthly ROI reporting'
    ]
  },
  {
    id: 'lead-generation-pro',
    name: 'Lead Generation Pro',
    price: 'R4,500',
    priceSubtext: '/month',
    setupFee: 'R7,500 once-off setup',
    numericPrice: 4500,
    isMonthly: true,
    category: 'Growth & Retainer',
    bestFor: 'Businesses serious about an automated, high-volume inbound customer pipeline',
    features: [
      'Setup includes: High-conversion landing page, Google Analytics & conversion tracking',
      'Active Google Ads & Meta Ads (Facebook/Instagram) campaign management',
      'WhatsApp instant lead capture system & CRM lead pipeline tracking',
      'Weekly ad spend optimization, A/B testing & cost-per-lead reduction',
      'Monthly executive performance reports with actionable insights'
    ]
  },
  {
    id: 'automation-starter',
    name: 'Automation Starter (n8n)',
    price: 'R500',
    priceSubtext: '/month',
    setupFee: 'R2,500 once-off setup',
    numericPrice: 500,
    isMonthly: true,
    category: 'Workflow Automation',
    bestFor: 'Any business wanting to stop losing leads sitting unanswered in inboxes',
    features: [
      'One dedicated automated workflow built, hosted and maintained on n8n',
      'Instant Lead Capture → WhatsApp Welcome message + CRM/Sheets auto-entry',
      'Zero manual data entry required for inbound website/social leads',
      'Ongoing server hosting, error monitoring, and connection maintenance included'
    ]
  },
  {
    id: 'automation-growth',
    name: 'Automation Growth (n8n)',
    price: 'R1,200',
    priceSubtext: '/month',
    setupFee: 'R6,000 once-off setup',
    numericPrice: 1200,
    isMonthly: true,
    category: 'Workflow Automation',
    bestFor: 'Growing businesses needing connected systems across bookings, leads & reviews',
    features: [
      '3 to 5 Connected automated workflows on high-performance n8n infrastructure',
      'Instant WhatsApp lead acknowledgement + multi-channel inbox sync',
      'Automated booking & appointment SMS/WhatsApp reminders',
      'Automated post-job Google Review request campaign',
      'Compliance renewal alert triggers (CIPC, CIDB, Tax Clearance)',
      'Automated weekly performance data aggregation & management email'
    ]
  },
  {
    id: 'business-growth-premium',
    name: 'Business Growth Premium',
    price: 'R7,500',
    priceSubtext: '/month',
    numericPrice: 7500,
    isMonthly: true,
    category: 'Growth & Retainer',
    bestFor: 'Established SMEs wanting full-service marketing and automation management',
    features: [
      'Full monthly management of Facebook, Instagram, TikTok, LinkedIn & Google Business',
      '16 Social posts + 8 short videos/reels + professional graphic design monthly',
      'Hands-on Google Ads & Meta Ads campaign management',
      'WhatsApp enquiry routing, CRM lead tracking & conversion optimization',
      'Monthly strategic review meeting & website/Google listing updates'
    ]
  },
  {
    id: 'complete-business-partner',
    name: 'Complete Business Partner',
    price: 'R12,500',
    priceSubtext: '/month',
    numericPrice: 12500,
    isMonthly: true,
    highlight: true,
    badge: 'All-In Outsourced Partner',
    category: 'Growth & Retainer',
    bestFor: 'Businesses wanting an outsourced digital, marketing & business-support department',
    features: [
      'Compliance administration: CIPC, SARS, CSD, CIDB, COID renewal tracking',
      'Full digital management: Website updates, email systems, Google Business Profile',
      'Complete marketing: Social media, photography, videography, Google & Meta Ads',
      'CRM management, follow-up automation, and customer database segmentation',
      'Full n8n Workflow Automation technical backbone included with NO setup fee',
      'Monthly executive board-ready report covering revenue leads, marketing ROI & advice'
    ]
  }
];

export const ADD_ON_SERVICES: AddOnService[] = [
  { id: 'add-cipc', divisionId: 'div-1', name: 'CIPC Registration Assistance', price: 'R650', numericPrice: 650, category: 'Compliance', description: 'Company name reservation, registration documents and standard MOI' },
  { id: 'add-sars', divisionId: 'div-1', name: 'SARS / eFiling Setup Assistance', price: 'R650', numericPrice: 650, category: 'Compliance', description: 'Tax profile creation, eFiling activation, and business tax check' },
  { id: 'add-csd', divisionId: 'div-1', name: 'CSD Supplier Registration', price: 'R750', numericPrice: 750, category: 'Compliance', description: 'Full Central Supplier Database registration with commodity codes' },
  { id: 'add-bbbee', divisionId: 'div-1', name: 'B-BBEE Sworn Affidavit Support', price: 'R750', numericPrice: 750, category: 'Compliance', description: 'EME/QSE sector code assessment and compliant affidavit preparation' },
  { id: 'add-tcs', divisionId: 'div-1', name: 'Tax Compliance Status (TCS PIN)', price: 'R850', numericPrice: 850, category: 'Compliance', description: 'TCS PIN generation and supporting document organisation' },
  { id: 'add-uif', divisionId: 'div-1', name: 'UIF Registration Assistance', price: 'R750', numericPrice: 750, category: 'Compliance', description: 'Employer registration, uFiling profile, and setup guidance' },
  { id: 'add-coid', divisionId: 'div-1', name: 'COID / Compensation Fund Support', price: 'R850', numericPrice: 850, category: 'Compliance', description: 'Return of Earnings & Letter of Good Standing admin support' },
  { id: 'add-paye', divisionId: 'div-1', name: 'PAYE / SDL Setup Assistance', price: 'R750', numericPrice: 750, category: 'Compliance', description: 'Employer tax registration for businesses with staff' },
  { id: 'add-cidb', divisionId: 'div-1', name: 'CIDB Application Assistance', price: 'From R1,500', numericPrice: 1500, category: 'Contractors', description: 'Grade and class-of-works assessment and application dossier' },
  { id: 'add-cidb-up', divisionId: 'div-1', name: 'CIDB Grade Upgrade Preparation', price: 'From R2,500', numericPrice: 2500, category: 'Contractors', description: 'Financial track record compilation & higher grade application' },
  { id: 'add-nhbrc', divisionId: 'div-1', name: 'NHBRC Application Assistance', price: 'From R1,500', numericPrice: 1500, category: 'Contractors', description: 'Home-builder registration dossier and annual renewal setup' },
  { id: 'add-tender-audit', divisionId: 'div-1', name: 'Tender-Readiness Full Audit', price: 'From R1,500', numericPrice: 1500, category: 'Compliance', description: 'Complete compliance-gap check across all statutory requirements' },
  { id: 'add-logo', divisionId: 'div-2', name: 'Custom Logo Design & Brand Assets', price: 'From R750', numericPrice: 750, category: 'Branding', description: 'Vector logo, colour palette, font pairing & high-res files' },
  { id: 'add-bcard', divisionId: 'div-2', name: 'Business Card & Stationery Design', price: 'From R350', numericPrice: 350, category: 'Branding', description: 'Print-ready corporate business cards with QR code' },
  { id: 'add-profile', divisionId: 'div-2', name: 'Corporate Company Profile (8-12pg)', price: 'From R1,500', numericPrice: 1500, category: 'Branding', description: 'Tender-standard company profile with executive layout' },
  { id: 'add-cap-stmt', divisionId: 'div-2', name: 'Capability Statement Document', price: 'From R1,250', numericPrice: 1250, category: 'Branding', description: 'High-impact 2-4 page capability statement for mine procurement' },
  { id: 'add-email', divisionId: 'div-3', name: 'Professional Domain Email Setup', price: 'From R350', numericPrice: 350, category: 'Digital', description: 'Custom @yourcompany.co.za email accounts setup' },
  { id: 'add-gmb', divisionId: 'div-3', name: 'Google Business Profile Setup & SEO', price: 'From R650', numericPrice: 650, category: 'Digital', description: 'Google Maps verification, category ranking, photos & review system' },
  { id: 'add-wa-biz', divisionId: 'div-3', name: 'WhatsApp Business Catalogue Setup', price: 'From R500', numericPrice: 500, category: 'Digital', description: 'Product catalogue, quick replies, and greeting workflows' },
  { id: 'add-site-1pg', divisionId: 'div-3', name: '1-Page High Speed Website', price: 'From R2,500', numericPrice: 2500, category: 'Digital', description: 'Mobile responsive, SEO ready with WhatsApp contact buttons' },
  { id: 'add-site-multi', divisionId: 'div-3', name: 'Multi-Page Business Website', price: 'From R5,500', numericPrice: 5500, category: 'Digital', description: 'Full showcase website with service pages, gallery & CRM integration' },
  { id: 'add-crm', divisionId: 'div-3', name: 'CRM & Pipeline Setup (Zoho/Hubspot)', price: 'From R1,500', numericPrice: 1500, category: 'Digital', description: 'Customer database, deal pipeline, and lead tracking stages' },
  { id: 'add-social-mgmt', divisionId: 'div-4', name: 'Monthly Social Media Management', price: 'From R2,500/mo', numericPrice: 2500, isMonthly: true, category: 'Marketing', description: '12 Posts, captions, hashtags & performance analytics' },
  { id: 'add-google-ads', divisionId: 'div-4', name: 'Google Ads Search Campaign Mgmt', price: 'From R2,500/mo', numericPrice: 2500, isMonthly: true, category: 'Marketing', description: 'Keyword research, ad copy, conversion tracking & weekly tuning' },
  { id: 'add-meta-ads', divisionId: 'div-4', name: 'Meta Ads (FB/IG) Lead Generation', price: 'From R2,500/mo', numericPrice: 2500, isMonthly: true, category: 'Marketing', description: 'High-converting ad creatives, targeted local audiences & lead forms' },
  { id: 'add-photo', divisionId: 'div-5', name: 'On-Site Commercial Photography', price: 'From R1,500', numericPrice: 1500, category: 'Content', description: 'Fleet, equipment, premises, team & project photography' },
  { id: 'add-video', divisionId: 'div-5', name: 'Promotional Video / Social Reels', price: 'From R1,500', numericPrice: 1500, category: 'Content', description: 'Edited 4K short-form videos for social media & website' },
  { id: 'add-automation-single', divisionId: 'div-6', name: 'Custom n8n Workflow Automation', price: 'R2,000 + R400/mo', numericPrice: 2000, category: 'Automation', description: 'Single custom automated trigger (e.g. Lead → WhatsApp → CRM)' }
];

export const TESTIMONIALS: TestimonialCaseStudy[] = [
  {
    id: 'test-1',
    clientName: 'Tebogo Maluleke',
    businessName: 'Mogalakwena Civils & Plant Hire',
    sector: 'Contractors & Mining',
    location: 'Mapela / Ga-Sekhaolelo',
    rating: 5,
    packageUsed: 'Mining Supplier Ready (R12,500)',
    quote: 'We were operating for 4 years on informal subcontracts with no Google listing and an expired tax clearance. Oxtailer Crafts organised our entire CSD, B-BBEE, CIDB 3CE upgrade, and formatted our mining capability statement. Within 3 weeks of submitting our tender folder, we qualified for a major plant-hire vendor list at the mine.',
    verifiedResult: 'Qualified for Anglo/Mogalakwena contractor vendor database with CIDB 3CE certification.',
    metricLabel: 'Tender Readiness Score',
    metricValue: '100% Compliant',
    date: 'July 2026',
    avatarSeed: 'Tebogo'
  },
  {
    id: 'test-2',
    clientName: 'Mmaphefo Seleka',
    businessName: 'Waterberg Horizon Lodge & Spa',
    sector: 'Property & Accommodation',
    location: 'Mokopane Outskirts',
    rating: 5,
    packageUsed: 'Digital Growth + Automation Starter',
    quote: 'Before Oxtailer Crafts, we were missing phone calls after hours and had only 3 Google reviews. They built our website, optimized our Google Business Profile, and installed an n8n WhatsApp booking bot. Now guests get instant quotes and room availability even at midnight. Our direct bookings increased dramatically!',
    verifiedResult: 'Cut reservation drop-offs by 60% with instant automated WhatsApp response.',
    metricLabel: 'Direct Bookings Increase',
    metricValue: '+185%',
    date: 'August 2026',
    avatarSeed: 'Mmaphefo'
  },
  {
    id: 'test-3',
    clientName: 'Kagiso Chokoe',
    businessName: 'Mahwelereng Express Auto Detailing & Wash',
    sector: 'Restaurants & Car Washes',
    location: 'Mahwelereng Zone 1',
    rating: 5,
    packageUsed: 'Professional Business + Content Production',
    quote: 'Most marketing people give you generic flyers. Oxtailer Crafts came to our wash with cameras, filmed crisp before-and-after reels, setup our Google Maps location, and created an automated review request. We jumped from unlisted to the #1 ranked car detailing service on Google in Mahwelereng!',
    verifiedResult: 'Gathered 47 five-star Google reviews in 45 days through automated review triggers.',
    metricLabel: 'Google Maps Rank',
    metricValue: '#1 in Mahwelereng',
    date: 'June 2026',
    avatarSeed: 'Kagiso'
  },
  {
    id: 'test-4',
    clientName: 'Sipho Ndlovu',
    businessName: 'Sekhaolelo Agri Poultry & Fresh Feeds',
    sector: 'Agriculture & Poultry',
    location: 'Ga-Sekhaolelo',
    rating: 5,
    packageUsed: 'Starter Plus + WhatsApp Catalogue',
    quote: 'We supply broiler chickens and fresh farm eggs. Handling manual phone orders was overwhelming. Oxtailer Crafts created our brand identity, registered our CIPC and CSD, and set up our WhatsApp Business product catalogue with price lists. Local supermarkets and community caterers now order direct with zero friction.',
    verifiedResult: 'Onboarded 14 local spaza shops and 3 guest lodges as standing weekly poultry clients.',
    metricLabel: 'Weekly Direct Volume',
    metricValue: '450+ Trays / Wk',
    date: 'August 2026',
    avatarSeed: 'Sipho'
  },
  {
    id: 'test-5',
    clientName: 'Dumisani Radebe',
    businessName: 'Limpopo Core Mining Electrical Solutions',
    sector: 'Contractors & Mining',
    location: 'Mokopane Industrial Area',
    rating: 5,
    packageUsed: 'Government & Tender Ready (R7,500)',
    quote: 'The difference between winning and losing tenders is having all your paperwork in one airtight digital folder. Oxtailer Crafts structured our organogram, staff CVs, CIDB 2EB certificates, and SARS PIN into a clean presentation. The municipal procurement officers commented on how professional our submission was.',
    verifiedResult: 'Successfully secured municipal electrical maintenance term contract.',
    metricLabel: 'Procurement Turnaround',
    metricValue: '10 Days to File',
    date: 'May 2026',
    avatarSeed: 'Dumisani'
  },
  {
    id: 'test-6',
    clientName: 'Lerato Phasha',
    businessName: 'Mapela Build & Timber Hardware',
    sector: 'Retail & Hardware',
    location: 'Mapela Crossroads',
    rating: 5,
    packageUsed: 'Lead Generation Pro',
    quote: 'People in Mapela and surrounding villages used to travel all the way to Mokopane town for building materials because they did not know our stock levels. Oxtailer Crafts put us on Google Maps, ran localized Meta ads, and automated quote replies on WhatsApp. Our walk-in revenue has doubled.',
    verifiedResult: 'Generated over 220 local WhatsApp pricing enquiries in month 1.',
    metricLabel: 'Monthly Inbound Leads',
    metricValue: '220+ Enquiries',
    date: 'July 2026',
    avatarSeed: 'Lerato'
  }
];

export const TARGET_SECTORS = [
  {
    id: 'contractors-mining',
    name: 'Contractors & Mining Suppliers',
    eyebrow: 'SECTOR 01 • HIGH VALUE',
    description: 'Civil, electrical, mechanical, PPE suppliers, and plant-hire operators serving the Mogalakwena Platinum Mine and municipal infrastructure.',
    painPoints: ['No CIDB grading or outdated class-of-works', 'Missing or amateur capability statement', 'No verified Google presence for corporate procurement', 'Disorganised tender compliance documents'],
    recommendedPackage: 'Contractor Ready (R9,500) or Mining Supplier Ready (R12,500)',
    stat: '84% of local contractor listings lack a capability statement.'
  },
  {
    id: 'property-accommodation',
    name: 'Property & Accommodation',
    eyebrow: 'SECTOR 02 • HIGH VISUAL IMPACT',
    description: 'Lodges, guest houses, B&Bs, conference venues, and rental properties in and around Mokopane.',
    painPoints: ['High OTA commissions (Booking.com/Airbnb) due to weak direct booking channels', 'Declining review sentiment on Google Maps', 'Unanswered after-hours booking requests on WhatsApp', 'Outdated low-resolution photography'],
    recommendedPackage: 'Professional Business (R4,999) + Automation Starter (R2,500)',
    stat: 'Over 65% of lodge enquiries occur between 18:00 and 23:00.'
  },
  {
    id: 'restaurants-car-washes',
    name: 'Restaurants, Pubs & Car Washes',
    eyebrow: 'SECTOR 03 • HIGH FOOT TRAFFIC',
    description: 'Fast-paced, visual walk-in businesses across Mapela, Mahwelereng and Mokopane.',
    painPoints: ['Zero photos on Google Maps pin', 'No digital menu or WhatsApp ordering link', 'No automated system to request customer reviews after service', 'Losing walk-ins to competing spots with better photos'],
    recommendedPackage: 'Starter Plus (R2,499) + Content Production (R1,500)',
    stat: '90% of diners & car wash patrons check Google Maps photos before visiting.'
  },
  {
    id: 'agriculture-poultry',
    name: 'Agriculture & Poultry Farms',
    eyebrow: 'SECTOR 04 • DIRECT TO MARKET',
    description: 'Poultry producers, egg suppliers, vegetable farmers, and livestock traders selling direct to community and retail.',
    painPoints: ['Reliance on slow word-of-mouth with no digital reach', 'No WhatsApp catalogue showing current batch stock & pricing', 'Missing CSD registration preventing school/hospital supply', 'No delivery enquiry pipeline'],
    recommendedPackage: 'Starter Plus (R2,499) + WhatsApp Catalogue',
    stat: 'Spaza shops and local catering businesses prefer ordering via WhatsApp catalogue.'
  },
  {
    id: 'retail-hardware',
    name: 'Retail, Hardware & Village SMEs',
    eyebrow: 'SECTOR 05 • HIGH VOLUME',
    description: 'Building material suppliers, motor spares, hair studios, electronics, and neighborhood retailers.',
    painPoints: ['Constant repetitive manual questions on WhatsApp ("Do you have stock?")', 'Missing phone numbers on Google Maps listing', 'No product cataloguing or local price promotion', 'Informal paper bookkeeping with no CRM'],
    recommendedPackage: 'Digital Growth (R5,500 setup + R2,500/mo)',
    stat: 'Businesses with automated WhatsApp FAQ answer queries 12x faster.'
  }
];

export const EIGHT_STOP_ROUTE = [
  { step: '01', title: 'Register', desc: 'CIPC company registration, official MOI, and legal structuring to make your enterprise legitimate.' },
  { step: '02', title: 'Comply', desc: 'SARS eFiling, Tax Clearance PIN, B-BBEE affidavits, CSD, CIDB, NHBRC, and COID Letter of Good Standing.' },
  { step: '03', title: 'Brand', desc: 'Distinctive logo, brand guidelines, stationery, and 8–12 page executive capability statements.' },
  { step: '04', title: 'Digitalise', desc: 'High-speed website, Google Business Profile #1 local ranking, WhatsApp Business catalogue, and Zoho CRM.' },
  { step: '05', title: 'Automate', desc: 'n8n workflow engine: instant WhatsApp lead capture, booking reminders, and automated Google review requests.' },
  { step: '06', title: 'Market', desc: 'Hyper-targeted Google Search Ads, Meta lead generation campaigns, and regular high-converting social content.' },
  { step: '07', title: 'Generate Leads', desc: 'A transparent pipeline turning raw search traffic and social clicks into signed contracts and paying clients.' },
  { step: '08', title: 'Grow', desc: 'Monthly performance reports, retainer execution, and proactive compliance renewal tracking.' }
];

export const AUDIT_QUESTIONS = [
  { id: 'hasCipc', label: 'Is your company formally registered with CIPC as a Pty Ltd, NPC, or formal legal entity?' },
  { id: 'hasTaxClearance', label: 'Do you have an active SARS Tax Compliance Status (TCS PIN) without outstanding tax debt?' },
  { id: 'hasCsd', label: 'Is your business registered on the government Central Supplier Database (CSD)?' },
  { id: 'hasCidbOrNhbrc', label: 'Do you have active CIDB contractor grading or NHBRC registration (if applicable to your industry)?' },
  { id: 'hasGoogleMapsWithReviews', label: 'Does your business show up on Google Maps with verified address, phone number, and at least 10 positive reviews?' },
  { id: 'hasWebsite', label: 'Do you have a dedicated, mobile-optimised professional website with working contact forms?' },
  { id: 'hasWhatsAppAutomatedReplies', label: 'Do you have automated WhatsApp Business greetings, catalogues, and instant lead capture?' },
  { id: 'hasSocialContentActive', label: 'Are you running consistent monthly social media posts and paid targeted lead campaigns?' }
];

export const FAQS = [
  {
    question: 'Why does Oxtailer Crafts separate agency service fees from government/third-party fees?',
    answer: 'We believe in complete transparency. Third-party disbursements (such as CIPC statutory fees, CIDB annual fees, or official domain renewals) go directly to the respective authorities. Our fee covers professional application preparation, document formatting, submission administration, and compliance follow-through.'
  },
  {
    question: 'Do you guarantee government tender awards or statutory approvals?',
    answer: 'No legitimate agency can guarantee a tender award or government approval because final decisions rest with state procurement committees and statutory bodies (CIPC, SARS, CIDB, etc.). What we guarantee is 100% flawless document preparation, verified compliance folders, and eliminating all administrative disqualification risks.'
  },
  {
    question: 'How does the n8n Workflow Automation work for my WhatsApp and leads?',
    answer: 'We build and host custom automated workflows on n8n. When a potential client submits an enquiry on your website, Facebook Ad, or Google Maps, n8n instantly triggers a personalised WhatsApp acknowledgement within seconds, logs the lead into your CRM or Google Sheet, and notifies your phone so you never lose a paying lead.'
  },
  {
    question: 'Can you visit our business in Mapela, Ga-Sekhaolelo, Mokopane, or Mahwelereng in person?',
    answer: 'Yes! Unlike national call-centre agencies, we are locally based in the Mogalakwena region. We conduct on-site consultations, premises photography, and face-to-face strategy sessions across Mapela, Ga-Sekhaolelo, Mokopane town, and Mahwelereng.'
  },
  {
    question: 'How quickly can my business profile and website be ready?',
    answer: 'Standard Starter and Professional Business packages are delivered within 5 to 7 working days upon receipt of initial business documents. Fast-track compliance audits and company profiles can be completed in as little as 48 hours for urgent tender submission deadlines.'
  }
];
