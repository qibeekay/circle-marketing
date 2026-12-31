export type ServiceSlug =
  | 'social-media-management'
  | 'branding-and-strategy'
  | 'media-buying'
  | 'video-and-audio-production'
  | 'podcast-production'
  | 'event-marketing'
  | 'event-coverage';

export type ServiceAct = 'See' | 'Hear' | 'Remember';

export type ServicePreviewType =
  | 'social-grid'
  | 'brand-system'
  | 'media-split'
  | 'reel-frame'
  | 'audio-wave'
  | 'rsvp-funnel'
  | 'gallery-strip';

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface OptimizedImageSource {
  src: string;
  avifSrcSet: string;
  webpSrcSet: string;
  placeholder: string;
  width: number;
  height: number;
}

export type ImageSource = OptimizedImageSource | string;

export interface ServiceDefinition {
  id: string;
  index: string;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  act: ServiceAct;
  headline: string;
  summary: string;
  homeSummary: string;
  description: string;
  objective: string;
  image: ImageSource;
  imageAlt: string;
  accentLabel: string;
  deliverables: string[];
  process: ServiceProcessStep[];
  typicalCadence: string;
  previewType: ServicePreviewType;
}

export interface ActDefinition {
  index: string;
  act: string;
  title: string;
  subtitle: string;
  description: string;
  serviceSlugs: ServiceSlug[];
  image: ImageSource;
}

export interface StudioPrinciple {
  index: string;
  title: string;
  copy: string;
}

export interface OfficeLocation {
  city: string;
  address: string;
  note: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  industry: string;
  webpSrc: string;
  pngSrc: string;
  darkSurface?: boolean;
}

export interface CaseStudyGalleryItem {
  id: string;
  category:
    | 'Podcast & Studio'
    | 'Social & Platform Growth'
    | 'Industry Events & Speaking'
    | 'Publication Features';
  title: string;
  caption: string;
  image: ImageSource;
  aspect?: 'landscape' | 'portrait' | 'wide';
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudyStrategyPillar {
  title: string;
  description: string;
}

export interface CaseStudyResultHighlight {
  title: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  client: string;
  title: string;
  tagline: string;
  industry: string;
  location: string;
  heroImage: ImageSource;
  heroAlt: string;
  summary: string;
  challenge: string[];
  strategyIntro: string;
  strategyPillars: CaseStudyStrategyPillar[];
  involvement: string[];
  metrics: CaseStudyMetric[];
  resultHighlights: CaseStudyResultHighlight[];
  mediaPlacements: string[];
  serviceSlugs: ServiceSlug[];
  serviceLabels: string[];
  gallery: CaseStudyGalleryItem[];
}

export interface OtherPortfolioProject {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
  highlights: string[];
  serviceSlugs: ServiceSlug[];
  serviceLabels: string[];
  primaryService: ServiceSlug;
  coverImage: ImageSource;
  coverAlt: string;
  proofImages?: { image: ImageSource; caption: string }[];
}

export interface StudioRole {
  index: string;
  unit: string;
  focus: string;
  detail: string;
}

export interface StudioNote {
  slug: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  author: string;
}
