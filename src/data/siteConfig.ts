import agencyTeamAvif from '@/assets/images/agency-team.avif';
import agencyTeamJpg from '@/assets/images/agency-team.jpg';
import agencyTeamSmAvif from '@/assets/images/agency-team-sm.avif';
import agencyTeamSmWebp from '@/assets/images/agency-team-sm.webp';
import agencyTeamWebp from '@/assets/images/agency-team.webp';

import brandCampaignAvif from '@/assets/images/brand-campaign.avif';
import brandCampaignJpg from '@/assets/images/brand-campaign.jpg';
import brandCampaignSmAvif from '@/assets/images/brand-campaign-sm.avif';
import brandCampaignSmWebp from '@/assets/images/brand-campaign-sm.webp';
import brandCampaignWebp from '@/assets/images/brand-campaign.webp';

import liveEventAvif from '@/assets/images/live-event.avif';
import liveEventJpg from '@/assets/images/live-event.jpg';
import liveEventSmAvif from '@/assets/images/live-event-sm.avif';
import liveEventSmWebp from '@/assets/images/live-event-sm.webp';
import liveEventWebp from '@/assets/images/live-event.webp';

import podcastStudioAvif from '@/assets/images/podcast-studio.avif';
import podcastStudioJpg from '@/assets/images/podcast-studio.jpg';
import podcastStudioSmAvif from '@/assets/images/podcast-studio-sm.avif';
import podcastStudioSmWebp from '@/assets/images/podcast-studio-sm.webp';
import podcastStudioWebp from '@/assets/images/podcast-studio.webp';

import socialCreativeAvif from '@/assets/images/social-creative.avif';
import socialCreativeJpg from '@/assets/images/social-creative.jpg';
import socialCreativeSmAvif from '@/assets/images/social-creative-sm.avif';
import socialCreativeSmWebp from '@/assets/images/social-creative-sm.webp';
import socialCreativeWebp from '@/assets/images/social-creative.webp';

import { IMAGE_META } from '@/data/imagePlaceholders';
import type {
  ActDefinition,
  CampaignPlaybook,
  OfficeLocation,
  OptimizedImageSource,
  ServiceDefinition,
  StudioPrinciple,
  StudioRole,
} from '@/types/site';

export type {
  ActDefinition,
  CampaignPlaybook,
  ImageSource,
  OfficeLocation,
  OptimizedImageSource,
  ServiceAct,
  ServiceDefinition,
  ServicePreviewType,
  ServiceProcessStep,
  ServiceSlug,
  StudioPrinciple,
  StudioRole,
} from '@/types/site';

/**
 * Official brand logo URL served from /public.
 */
export const BRAND_LOGO_URL: string | null = '/circle_logo.png';

export const BRAND_INFO = {
  shortName: 'CircleHq',
  legalName: 'CircleHQCompany',
  tagline: 'Seen, heard and remembered.',
  descriptor: 'Strategy, production, promotion and live events under one roof.',
  email: 'hello@circlehq.example',
  phone: '+234 (0) 1 453 0821',
  studioLocation: 'Lagos, Nigeria',
  hours: 'Mon – Fri · 09:00 – 18:00 WAT',
  socialLinks: [
    { label: 'Instagram', href: '#contact' },
    { label: 'LinkedIn', href: '#contact' },
    { label: 'YouTube', href: '#contact' },
    { label: 'Spotify', href: '#contact' },
  ],
};

function buildResponsiveAsset(
  key: keyof typeof IMAGE_META,
  jpg: string,
  avifFull: string,
  avifSm: string,
  webpFull: string,
  webpSm: string
): OptimizedImageSource {
  const m = IMAGE_META[key];
  return {
    src: jpg,
    avifSrcSet: `${avifSm} ${m.smWidth}w, ${avifFull} ${m.width}w`,
    webpSrcSet: `${webpSm} ${m.smWidth}w, ${webpFull} ${m.width}w`,
    placeholder: m.placeholder,
    width: m.width,
    height: m.height,
  };
}

export const MEDIA_ASSETS: Record<
  'brandCampaign' | 'podcastStudio' | 'liveEvent' | 'socialCreative' | 'agencyTeam',
  OptimizedImageSource
> = {
  brandCampaign: buildResponsiveAsset(
    'brand-campaign',
    brandCampaignJpg,
    brandCampaignAvif,
    brandCampaignSmAvif,
    brandCampaignWebp,
    brandCampaignSmWebp
  ),
  podcastStudio: buildResponsiveAsset(
    'podcast-studio',
    podcastStudioJpg,
    podcastStudioAvif,
    podcastStudioSmAvif,
    podcastStudioWebp,
    podcastStudioSmWebp
  ),
  liveEvent: buildResponsiveAsset(
    'live-event',
    liveEventJpg,
    liveEventAvif,
    liveEventSmAvif,
    liveEventWebp,
    liveEventSmWebp
  ),
  socialCreative: buildResponsiveAsset(
    'social-creative',
    socialCreativeJpg,
    socialCreativeAvif,
    socialCreativeSmAvif,
    socialCreativeWebp,
    socialCreativeSmWebp
  ),
  agencyTeam: buildResponsiveAsset(
    'agency-team',
    agencyTeamJpg,
    agencyTeamAvif,
    agencyTeamSmAvif,
    agencyTeamWebp,
    agencyTeamSmWebp
  ),
};

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'srv-social',
    index: '01',
    slug: 'social-media-management',
    title: 'Social media management',
    shortTitle: 'Social Media',
    act: 'See',
    headline: 'A daily rhythm people actually stop scrolling for.',
    summary: 'Content planning, posting, community engagement and reporting.',
    description:
      'We run social channels like editorial publications, not scheduling checklists. From monthly content calendars and native short-form hooks to real-time community voice and clear monthly reporting, your feed builds momentum week after week.',
    image: MEDIA_ASSETS.socialCreative,
    imageAlt: 'Art-directed minimalist studio still life for social campaign production',
    accentLabel: 'Always-On Channels',
    deliverables: [
      'Editorial content strategy and monthly calendars',
      'Copywriting, native design and short-form video scheduling',
      'Active community management and comment engagement',
      'Creator seeding coordination and rapid trend response',
      'Clear monthly performance and growth reporting',
    ],
    process: [
      { step: '01', title: 'Audit & voice calibration', detail: 'Map what audiences save, share, and ignore across every active channel.' },
      { step: '02', title: 'Format architecture', detail: 'Build repeatable content series that keep production agile and recognizable.' },
      { step: '03', title: 'Daily publishing & care', detail: 'Post at peak attention windows and reply like humans, never canned scripts.' },
      { step: '04', title: 'Monthly iteration', detail: 'Cut dead weight, double down on breakout formats, and tie reach to pipeline.' },
    ],
    typicalCadence: 'Monthly retainer · Weekly sprints',
    previewType: 'social-grid',
  },
  {
    id: 'srv-branding',
    index: '02',
    slug: 'branding-and-strategy',
    title: 'Branding and strategy',
    shortTitle: 'Brand & Strategy',
    act: 'See',
    headline: 'Sharp positioning that clears a room before you speak.',
    summary: 'Positioning, messaging, visual identity and campaign roadmaps.',
    description:
      'Before spending money on film or ads, we define why your brand deserves space in people’s minds. We align leadership, sharpen your message, build strong visual identities, and turn strategy into a clear campaign plan.',
    image: MEDIA_ASSETS.brandCampaign,
    imageAlt: 'High-contrast portrait against deep crimson backdrop showcasing brand direction',
    accentLabel: 'Core Positioning',
    deliverables: [
      'Category mapping, audience research and positioning blueprint',
      'Verbal identity, tone of voice and messaging hierarchy',
      'Logo systems, typography, color direction and brand guidelines',
      'Quarterly and annual integrated campaign roadmaps',
      'Launch playbooks built for internal and external teams',
    ],
    process: [
      { step: '01', title: 'Immersion & interviews', detail: 'Speak with founders, buyers, and front-line teams to surface hidden friction.' },
      { step: '02', title: 'Strategic thesis', detail: 'Lock down the single sharp angle competitors cannot credibly claim.' },
      { step: '03', title: 'Visual & verbal craft', detail: 'Translate strategy into identity marks, typography, art direction, and copy.' },
      { step: '04', title: 'Roadmap rollout', detail: 'Sequence launch phases so every touchpoint speaks with one voice.' },
    ],
    typicalCadence: '4 – 8 week sprint · Optional advisory',
    previewType: 'brand-system',
  },
  {
    id: 'srv-media',
    index: '03',
    slug: 'media-buying',
    title: 'Media buying (paid media)',
    shortTitle: 'Paid Media',
    act: 'Remember',
    headline: 'Every impression placed with commercial intent.',
    summary: 'Channel planning, paid social, search and display, optimisation.',
    description:
      'Great creative wastes away without smart distribution. Our media planners pair sharp audience segmentation with disciplined testing across paid social, search, video and display—optimising budgets weekly toward measurable return.',
    image: MEDIA_ASSETS.socialCreative,
    imageAlt: 'Sculptural minimalist campaign creative representing precision paid media',
    accentLabel: 'Performance Reach',
    deliverables: [
      'Cross-channel media planning and budget pacing models',
      'Paid social campaigns (Meta, TikTok, LinkedIn, YouTube)',
      'High-intent search, shopping and programmatic display buys',
      'Creative split-testing matrices and landing page alignment',
      'Live attribution dashboards and weekly optimisation reviews',
    ],
    process: [
      { step: '01', title: 'Economics & funnel audit', detail: 'Define target acquisition cost, payback window, and tracking integrity.' },
      { step: '02', title: 'Channel mix & flights', detail: 'Balance awareness reach with high-intent capture across active markets.' },
      { step: '03', title: 'Structured creative testing', detail: 'Rotate hooks, lengths, and offers before ad fatigue eats efficiency.' },
      { step: '04', title: 'Weekly reallocation', detail: 'Shift spend ruthlessly toward winning placements and compounding cohorts.' },
    ],
    typicalCadence: 'Ongoing management · Weekly pacing',
    previewType: 'media-split',
  },
  {
    id: 'srv-video-audio',
    index: '04',
    slug: 'video-and-audio-production',
    title: 'Video and audio production',
    shortTitle: 'Video & Audio',
    act: 'Hear',
    headline: 'Frames that stay with you. Sound people hum all day.',
    summary: 'Adverts, brand films, short-form content, voice-overs and jingles.',
    description:
      'Our in-house directors, editors and sound designers produce broadcast-grade films alongside fast, punchy social cuts—plus bespoke voice-overs, sonic logos and memorable jingles tailored to how audiences watch and listen today.',
    image: MEDIA_ASSETS.brandCampaign,
    imageAlt: 'High-contrast crimson editorial portrait framed for commercial film and audio production',
    accentLabel: 'Film & Sound',
    deliverables: [
      'Commercial adverts and flagship brand films (4K cinema pipeline)',
      'Vertical short-form edit suites built for social retention',
      'Original jingles, sonic branding and music supervision',
      'Voice-over casting, direction and studio mastering',
      'Multi-ratio cutdowns tailored for TV, out-of-home, web and paid',
    ],
    process: [
      { step: '01', title: 'Treatment & script', detail: 'Storyboards, pacing notes, casting direction, and sonic references.' },
      { step: '02', title: 'Pre-production', detail: 'Locations, lighting plots, set build, audio capture specs, and schedules.' },
      { step: '03', title: 'Principal shoot & record', detail: 'Lean, cinema-grade crews capturing main film and social stills together.' },
      { step: '04', title: 'Post, grade & mix', detail: 'Offline edit, color grading, sound design, voice mix, and master exports.' },
    ],
    typicalCadence: 'Project-based · 2 – 6 weeks end to end',
    previewType: 'reel-frame',
  },
  {
    id: 'srv-podcast',
    index: '05',
    slug: 'podcast-production',
    title: 'Podcast production and promotion',
    shortTitle: 'Podcasts',
    act: 'Hear',
    headline: 'Turn industry conversations into a loyal weekly habit.',
    summary: 'Recording, editing, distribution and audience growth.',
    description:
      'We handle the entire show lifecycle so hosts simply show up and speak well. Multi-camera video capture, crisp broadcast editing, multi-platform distribution, show notes, short-form video clips and targeted listener growth campaigns.',
    image: MEDIA_ASSETS.podcastStudio,
    imageAlt: 'Modern acoustic podcast studio with matte black microphones and warm lighting',
    accentLabel: 'Audio & Video Shows',
    deliverables: [
      'Show concept, format guide, cover artwork and theme music',
      'Remote or studio multi-cam recording and engineer direction',
      'Dialogue editing, noise cleanup, mastering and ID3 metadata',
      'Distribution to Spotify, Apple Podcasts, YouTube and RSS',
      'Clip factories, audiograms and paid/organic audience growth',
    ],
    process: [
      { step: '01', title: 'Show bible & pilot', detail: 'Clarify the listener promise, episode structure, and guest criteria.' },
      { step: '02', title: 'Guided recording', detail: 'Capture studio-grade audio and multi-angle 4K video in tight sessions.' },
      { step: '03', title: 'Post & packaging', detail: 'Edit tightly for pacing, mix for headphones, and craft clickable titles.' },
      { step: '04', title: 'Syndication & clips', detail: 'Push full episodes plus 6–10 vertical video hooks across social feeds.' },
    ],
    typicalCadence: 'Seasonal or weekly production retainers',
    previewType: 'audio-wave',
  },
  {
    id: 'srv-event-marketing',
    index: '06',
    slug: 'event-marketing',
    title: 'Event marketing and promotion',
    shortTitle: 'Event Marketing',
    act: 'Remember',
    headline: 'Pack the room with the exact people who matter.',
    summary: 'Launch campaigns, invitations, ticketing and RSVP support.',
    description:
      'A brilliant event falls flat if seats stay empty. We design anticipation arcs from first teaser to final reminder—handling creative campaigns, VIP invitations, landing pages, ticketing flows, guest comms and post-event follow-through.',
    image: MEDIA_ASSETS.liveEvent,
    imageAlt: 'Minimalist concrete gallery filled with guests beneath a red circular light ring',
    accentLabel: 'Fill the Room',
    deliverables: [
      'Event naming, teaser creative and countdown campaign arcs',
      'Digital and printed VIP invitation design and dispatch',
      'Custom RSVP landing pages and ticketing flow setup',
      'Automated reminder sequences, QR check-in prep and concierge support',
      'Partner amplification kits and post-event nurture funnels',
    ],
    process: [
      { step: '01', title: 'Positioning & save-the-date', detail: 'Give invitees an unmistakable reason to protect the date.' },
      { step: '02', title: 'Registration architecture', detail: 'Friction-free RSVP, tiered ticketing, and automated confirmations.' },
      { step: '03', title: 'Momentum promotion', detail: 'Blend paid geo-targeting, creator teasers, and personal outreach waves.' },
      { step: '04', title: 'Show-week conversion', detail: 'Close the attendance gap with smart reminders and seamless arrival cues.' },
    ],
    typicalCadence: '4 – 10 weeks pre-event runway',
    previewType: 'rsvp-funnel',
  },
  {
    id: 'srv-event-coverage',
    index: '07',
    slug: 'event-coverage',
    title: 'Event coverage',
    shortTitle: 'Event Coverage',
    act: 'Remember',
    headline: 'Keep the energy alive long after the lights come up.',
    summary: 'Photography, video, live social updates and highlight reels.',
    description:
      'Our rapid-deployment event crews blend invisibly into the room to capture candid energy, keynote clarity, press stills, same-hour social updates, and cinematic next-morning highlight reels ready for sponsors and press.',
    image: MEDIA_ASSETS.agencyTeam,
    imageAlt: 'Circle creative crew portrait inside converted loft production studio',
    accentLabel: 'Live Capture',
    deliverables: [
      'Editorial event photography (keynotes, crowd, brand details)',
      'Multi-camera video capture and backstage interviews',
      'On-site editors posting live stories and rapid social cuts',
      'Same-day press selects delivered during the event window',
      'Cinematic 60–90 second highlight reels and sponsor recap decks',
    ],
    process: [
      { step: '01', title: 'Run-of-show shot list', detail: 'Lock every speaker cue, hero installation, and VIP moment in advance.' },
      { step: '02', title: 'Live floor capture', detail: 'Photographers, camera ops, and social producers move in sync.' },
      { step: '03', title: 'Real-time publishing', detail: 'Deliver edited stills and reels while the room is still buzzing.' },
      { step: '04', title: 'Archive & aftermovie', detail: 'Full curated library plus broadcast-ready recap film within 72 hours.' },
    ],
    typicalCadence: 'Single-day · Multi-day festival crews',
    previewType: 'gallery-strip',
  },
];

export const ACTS: ActDefinition[] = [
  {
    index: '01',
    act: 'Act One',
    title: 'Seen.',
    subtitle: 'Clear positioning that earns attention before you spend on ads.',
    description:
      'Strategy, identity and daily social storytelling built to break pattern—so your audience recognises your brand in half a second without reading the logo.',
    serviceSlugs: ['branding-and-strategy', 'social-media-management'],
    image: MEDIA_ASSETS.brandCampaign,
  },
  {
    index: '02',
    act: 'Act Two',
    title: 'Heard.',
    subtitle: 'Film, voice, music and weekly conversations with weight.',
    description:
      'From flagship commercials and earworm jingles to multi-camera podcasts, we give brands an unmistakable voice across every screen and pair of headphones.',
    serviceSlugs: ['video-and-audio-production', 'podcast-production'],
    image: MEDIA_ASSETS.podcastStudio,
  },
  {
    index: '03',
    act: 'Act Three',
    title: 'Remembered.',
    subtitle: 'Media precision and live rooms people talk about for months.',
    description:
      'Paid media places your craft in front of ready buyers. Event marketing fills the venue. On-the-ground coverage turns one night into a year of proof.',
    serviceSlugs: ['media-buying', 'event-marketing', 'event-coverage'],
    image: MEDIA_ASSETS.liveEvent,
  },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    index: '01',
    title: 'Keep only what matters',
    copy: 'We cut out long talk and filler so every step moves your brand forward.',
  },
  {
    index: '02',
    title: 'Talk straight to the team',
    copy: 'Our strategists, filmmakers and media leads work directly with you—no long chains of middlemen.',
  },
  {
    index: '03',
    title: 'Pay attention to the details',
    copy: 'Whether mixing a thirty-second jingle or lighting an event hall, small details build big trust.',
  },
  {
    index: '04',
    title: 'Grow stronger over time',
    copy: 'Most clients stay with us after launch because every campaign helps the next one do even better.',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Lagos',
    address: 'Plot 12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria',
    note: 'Strategy, Production, Media & Live Events HQ',
  },
];

export const CAMPAIGN_PLAYBOOKS: CampaignPlaybook[] = [
  {
    slug: 'launch-night-blueprint',
    index: '01',
    title: 'Product Launch Night',
    category: 'Events & Coverage',
    summary:
      'From teaser videos and RSVP pages to live photography, real-time posts, and a same-week highlight film.',
    deliverableHighlight: 'Full launch + live capture',
    timeline: '4 – 6 weeks prep',
    serviceSlugs: ['event-marketing', 'event-coverage', 'video-and-audio-production'],
    serviceLabels: ['Event Marketing', 'Event Coverage', 'Video & Audio'],
    coverImage: MEDIA_ASSETS.liveEvent,
    coverAlt: 'Guests gathered under a circular red light ring at a launch event',
    primaryService: 'event-marketing',
  },
  {
    slug: 'brand-identity-refresh',
    index: '02',
    title: 'Brand Identity & Story',
    category: 'Brand & Strategy',
    summary:
      'Clear positioning, fresh visual identity, simple messaging guides, and a launch roadmap everyone can follow.',
    deliverableHighlight: 'Identity + messaging guide',
    timeline: '4 – 8 week sprint',
    serviceSlugs: ['branding-and-strategy', 'social-media-management'],
    serviceLabels: ['Branding & Strategy', 'Social Media'],
    coverImage: MEDIA_ASSETS.brandCampaign,
    coverAlt: 'Bold crimson portrait showing modern brand art direction',
    primaryService: 'branding-and-strategy',
  },
  {
    slug: 'weekly-podcast-engine',
    index: '03',
    title: 'Weekly Brand Podcast',
    category: 'Audio & Video Shows',
    summary:
      'Multi-camera recording, crisp audio editing, full episode publishing, and short video clips built to grow listeners.',
    deliverableHighlight: 'Full episodes + social clips',
    timeline: 'Monthly or seasonal',
    serviceSlugs: ['podcast-production', 'video-and-audio-production'],
    serviceLabels: ['Podcast Production', 'Video & Audio'],
    coverImage: MEDIA_ASSETS.podcastStudio,
    coverAlt: 'Warm acoustic podcast recording studio with microphones',
    primaryService: 'podcast-production',
  },
  {
    slug: 'always-on-social-feed',
    index: '04',
    title: 'Always-On Social Feed',
    category: 'Social Media',
    summary:
      'Monthly content planning, clean visuals, short-form videos, active comment replies, and clear growth reports.',
    deliverableHighlight: 'Planning, posting & care',
    timeline: 'Ongoing monthly',
    serviceSlugs: ['social-media-management', 'video-and-audio-production'],
    serviceLabels: ['Social Media', 'Short-Form Video'],
    coverImage: MEDIA_ASSETS.socialCreative,
    coverAlt: 'Clean minimalist studio art direction for social content',
    primaryService: 'social-media-management',
  },
  {
    slug: 'full-circle-paid-growth',
    index: '05',
    title: 'Paid Media & Launch Ads',
    category: 'Media Buying',
    summary:
      'Smart budget planning across social, search, and display with weekly ad testing and honest, easy-to-read reporting.',
    deliverableHighlight: 'Targeting + weekly tuning',
    timeline: 'Campaign or monthly',
    serviceSlugs: ['media-buying', 'branding-and-strategy'],
    serviceLabels: ['Paid Media', 'Strategy'],
    coverImage: MEDIA_ASSETS.agencyTeam,
    coverAlt: 'CircleHq creative studio space in Lagos',
    primaryService: 'media-buying',
  },
];

export const STUDIO_ROLES: StudioRole[] = [
  {
    index: '01',
    unit: 'Strategy & Brand',
    focus: 'Positioning, messaging, visual identity & campaign plans',
    detail: 'Helps your brand say something clear, stand out visually, and know what to do next.',
  },
  {
    index: '02',
    unit: 'Social & Paid Media',
    focus: 'Content calendars, community care, paid ads & clear reports',
    detail: 'Keeps your channels active every week and puts ad spend where real customers are looking.',
  },
  {
    index: '03',
    unit: 'Video, Audio & Podcasts',
    focus: 'Adverts, brand films, short cuts, voice-overs, jingles & podcasts',
    detail: 'Creates sights and sounds people enjoy watching, listening to, and sharing with friends.',
  },
  {
    index: '04',
    unit: 'Events & Live Coverage',
    focus: 'Launch promotions, RSVPs, photography, live posts & recap reels',
    detail: 'Fills your room with the right guests and captures the energy while it is happening.',
  },
];
