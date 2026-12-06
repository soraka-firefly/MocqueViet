export type PageId =
  | 'home'
  | 'catalog'
  | 'detail'
  | 'factory'
  | 'sourcing'
  | 'contact';

export type ProductCategory = 'all' | 'cassia' | 'pepper' | 'anise_powder';

export interface ProductSpecRow {
  criterion: string;
  value: string;
  standard: string;
  highlight?: boolean;
}

export interface ProductGalleryItem {
  url: string;
  alt: string;
  caption?: string;
}

export interface PackagingOption {
  title: string;
  description: string;
  icon: 'package' | 'bag';
}

export interface SpiceProduct {
  id: string;
  slug: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  name: string;
  shortName: string;
  englishName: string;
  hsCode: string;
  moq: string;
  moqShort: string;
  origin: string;
  certifications: string[];
  shortSubtitle: string;
  summary: string;
  essentialOilLabel: string;
  essentialOilValue: string;
  essentialOilPercent: number;
  essentialOilComparison: string;
  moistureValue: string;
  moistureLabValue: string;
  moisturePercent: number;
  moistureComparison: string;
  leadTime: string;
  port: string;
  fcl20ft: string;
  fcl40hc: string;
  imageUrl: string;
  imageAlt: string;
  gallery: ProductGalleryItem[];
  specs: ProductSpecRow[];
  packaging: PackagingOption[];
  rfqLabel: string;
}

export interface SourcingRegion {
  id: string;
  regionIndex: string;
  title: string;
  location: string;
  hsCode: string;
  description: string;
  areaOrCoop: string;
  imageUrl: string;
  imageAlt: string;
  featuredProductId: string;
  footerTag: string;
}

export interface HarvestCalendarItem {
  product: string;
  harvestSeason: string;
  coldStorage: string;
  deliveryCapacity: string;
}

export interface FactoryStep {
  step: string;
  title: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  code: string;
  issuer: string;
  validUntil: string;
  scope: string;
  description: string;
  icon: 'shield' | 'eco' | 'public';
  tone: 'primary' | 'secondary';
}

export interface RFQSubmission {
  id: string;
  createdAt: string;
  contactName: string;
  companyName: string;
  email: string;
  destinationPort: string;
  productName: string;
  incoterms: string;
  volumeEstimate: string;
  packagingPreference: string;
  requestSample: boolean;
  notes: string;
  intent?: 'rfq' | 'sample' | 'audit';
}
