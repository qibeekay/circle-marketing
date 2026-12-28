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
  description: string;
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

export interface CampaignPlaybook {
  slug: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  deliverableHighlight: string;
  timeline: string;
  serviceSlugs: ServiceSlug[];
  serviceLabels: string[];
  coverImage: ImageSource;
  coverAlt: string;
  primaryService: ServiceSlug;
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
