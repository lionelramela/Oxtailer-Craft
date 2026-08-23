export interface ServiceDivision {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  tag: 'Consulting' | 'Technical' | 'Consulting + Technical';
  description: string;
  iconName: string;
  deliverables: string[];
  bestSuitedFor: string;
  targetPackages: string[];
  startingPrice: string;
}

export interface PackageTier {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  priceSubtext?: string;
  isMonthly?: boolean;
  setupFee?: string;
  badge?: string;
  bestFor: string;
  category: 'Registration & Setup' | 'Tender & Sector Ready' | 'Growth & Retainer' | 'Workflow Automation';
  features: string[];
  highlight?: boolean;
}

export interface AddOnService {
  id: string;
  divisionId: string;
  name: string;
  price: string;
  numericPrice: number;
  category: string;
  isMonthly?: boolean;
  description: string;
}

export interface TestimonialCaseStudy {
  id: string;
  clientName: string;
  businessName: string;
  sector: 'Contractors & Mining' | 'Property & Accommodation' | 'Restaurants & Car Washes' | 'Agriculture & Poultry' | 'Retail & Hardware';
  location: string;
  rating: number;
  packageUsed: string;
  quote: string;
  verifiedResult: string;
  metricLabel: string;
  metricValue: string;
  date: string;
  avatarSeed: string;
}

export interface BookingAppointment {
  id: string;
  bookingCode: string;
  consultationType: string;
  serviceCategory?: string;
  selectedPackage?: string;
  date: string;
  timeSlot: string;
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  locationArea: string;
  notes: string;
  meetingMode: 'WhatsApp Video' | 'Phone Call' | 'In-Person (Mapela / Mokopane)' | 'Google Meet';
  preferredMeetingMode?: 'WhatsApp Video' | 'Phone Call' | 'In-Person (Mapela / Mokopane)' | 'Google Meet';
  createdAt: string;
  status: 'Confirmed' | 'Pending Review';
}

export interface AuditAnswer {
  hasCipc: boolean;
  hasTaxClearance: boolean;
  hasCsd: boolean;
  hasCidbOrNhbrc: boolean;
  hasGoogleMapsWithReviews: boolean;
  hasWebsite: boolean;
  hasWhatsAppAutomatedReplies: boolean;
  hasSocialContentActive: boolean;
}
