export type ProductCategory = 'oils' | 'powders' | 'traditional' | 'hydrosols' | 'haircare' | 'gourmet';

export interface ProductBenefit {
  title: string;
  desc: string;
}

export interface ProductFaq {
  q: string;
  a: string;
}

export interface ProductLocalizedContent {
  /** Optional SEO <title> (≈60 chars). Falls back to name + suffix. */
  seoTitle?: string;
  /** Optional meta description (≈155 chars). Falls back to shortDesc. */
  metaDescription?: string;
  name: string;
  subtitle: string;
  badge: string;
  shortDesc: string;
  headline: string;
  description: string[];
  keyBenefits: ProductBenefit[];
  applications: string[];
  bulkPackaging: string[];
  privateLabelOptions: string[];
  faqs: ProductFaq[];
}

export interface ProductItem {
  id: string;
  slug: string;
  image: string;
  category: ProductCategory;
  botanicalName: string;
  inciName: string;
  casNumber?: string;
  origin: string;
  extraction: string;
  shelfLife: string;
  moq: string;
  certifications: string[];
  en: ProductLocalizedContent;
  fr: ProductLocalizedContent;
  ar: ProductLocalizedContent;
}

