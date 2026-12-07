export type SectionKey =
  | 'home'
  | 'shop'
  | 'forms'
  | 'discoveries'
  | 'order'
  | 'culture'
  | 'contact'
  | 'admin';

export type CurrencyCode = 'NGN' | 'USD' | 'GBP';

export type ProductCategory =
  | 'Apparel'
  | 'Outerwear'
  | 'Footwear'
  | 'Accessories';

export type ProductSilhouette =
  | 'trench'
  | 'tee'
  | 'trouser'
  | 'hoodie'
  | 'boot'
  | 'cap'
  | 'tote';

export interface ColorVariant {
  name: string;
  hex: string;
  stockBySize: Record<string, number>;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  collection: string;
  priceNgn: number;
  silhouette: ProductSilhouette;
  imageUrl?: string;
  description: string;
  formNotes: string;
  materialSpec: string;
  sizes: string[];
  colors: ColorVariant[];
  featured: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  collection: string;
  silhouette: ProductSilhouette;
  imageUrl?: string;
  colorName: string;
  colorHex: string;
  size: string;
  unitPriceNgn: number;
  quantity: number;
}

export type ShippingZoneId = 'lagos' | 'nigeria_nationwide' | 'international';

export interface ShippingZone {
  id: ShippingZoneId;
  label: string;
  eta: string;
  feeNgn: number;
  freeThresholdNgn: number | null;
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  active: boolean;
  description: string;
}

export type PaymentProvider = 'paystack' | 'flutterwave' | 'pod_lagos';

export type OrderStatus =
  | 'Confirmed'
  | 'Preparing Shipment'
  | 'In Transit'
  | 'Delivered';

export interface OrderItemSnapshot {
  productId: string;
  productName: string;
  colorName: string;
  size: string;
  unitPriceNgn: number;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  stateOrRegion: string;
  country: string;
}

export interface OrderRecord {
  id: string;
  reference: string;
  customer: CustomerDetails;
  items: OrderItemSnapshot[];
  shippingZone: ShippingZoneId;
  paymentProvider: PaymentProvider;
  promoCode?: string;
  subtotalNgn: number;
  discountNgn: number;
  shippingFeeNgn: number;
  totalNgn: number;
  currencyPaid: CurrencyCode;
  status: OrderStatus;
  createdAt: string;
}

export interface FormBlueprint {
  id: string;
  code: string;
  name: string;
  linkedProductId: string;
  silhouette: ProductSilhouette;
  architectureSummary: string;
  constructionDetails: string[];
  materialBreakdown: string;
  gsmWeight: string;
  fitProfile: string;
  primaryColorHex: string;
}

export type DiscoveryCategory = 'Concepts' | 'Campaigns' | 'Materials' | 'Stories';

export interface DiscoveryArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: DiscoveryCategory;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  body: string[];
  relatedVenture: string;
  relatedProductId?: string;
  accentHex: string;
  featured: boolean;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  enquiryType: 'Business' | 'Collaboration' | 'Customer Support';
  message: string;
  createdAt: string;
}

export interface NewsletterRecord {
  id: string;
  email: string;
  createdAt: string;
}
