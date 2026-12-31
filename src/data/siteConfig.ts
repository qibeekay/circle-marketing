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
import { PORTFOLIO_IMAGES } from '@/data/portfolioAssets';
import type {
  ActDefinition,
  CaseStudy,
  OfficeLocation,
  OptimizedImageSource,
  OtherPortfolioProject,
  ServiceDefinition,
  StudioPrinciple,
  StudioRole,
} from '@/types/site';

export type {
  ActDefinition,
  CaseStudy,
  ClientLogo,
  ImageSource,
  OfficeLocation,
  OptimizedImageSource,
  OtherPortfolioProject,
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
  shortName: 'Circle HQ Marketing',
  brandMark: 'Circle HQ',
  legalName: 'Circle HQ Company',
  founder: 'Flora Nnamaka',
  tagline: 'Well-rounded results.',
  heroHeadline: 'We help brands get seen, heard and remembered.',
  descriptor:
    'Circle HQ Marketing is a Lagos-based marketing company helping brands connect with their audiences through strategy, content, advertising, media production and live events.',
  email: 'hello@circlehqcompany.com',
  phone: 'Available on enquiry · Lagos, Nigeria',
  studioLocation: 'Lagos, Nigeria',
  hours: 'Mon – Fri · 09:00 – 18:00 WAT',
  socialLinks: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/circlehq.company?igsh=MWl3cXFtaWk4bGV2dw%3D%3D&utm_source=qr',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/circlehq-company',
    },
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

export const MEDIA_ASSETS = {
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
} as const;

export const INDUSTRIES_SERVED = [
  'Energy / Oil & Gas',
  'Media & Entertainment',
  'Hospitality',
  'Real Estate',
  'Beauty & Lifestyle',
  'Technology',
  'Finance',
  'Importation & Trade',
  'Professional Training',
] as const;

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'srv-social',
    index: '01',
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    act: 'See',
    headline: 'Your brand should show up consistently and with purpose.',
    summary: 'Strategic planning, content development, publishing and audience engagement.',
    homeSummary:
      'We manage your brand’s social media presence from content planning and creation to publishing, community engagement and performance tracking. We help you stay visible, relevant and connected to your audience.',
    description:
      'We manage your social media presence through strategic planning, content development, publishing and audience engagement—building a consistent, recognisable digital presence that supports your business goals.',
    objective:
      'A consistent, recognisable and engaging digital presence that supports your business goals.',
    image: PORTFOLIO_IMAGES.ehInstagramGrowth,
    imageAlt: 'Instagram growth and social media management results by Circle HQ Marketing',
    accentLabel: 'Consistent Presence',
    deliverables: [
      'Social media strategy and account management',
      'Content planning and monthly calendars',
      'Creative direction and content development',
      'Graphic design and visual content',
      'Copywriting and caption development',
      'Short-form video content and editing',
      'Publishing and scheduling',
      'Community management and audience engagement',
      'Performance monitoring and reporting',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Understand your business goals, audience, previous efforts and what success looks like.' },
      { step: '02', title: 'Audit', detail: 'Review existing channels, content and performance data to see what is working.' },
      { step: '03', title: 'Plan', detail: 'Build monthly calendars, content pillars, visual direction and publishing schedules.' },
      { step: '04', title: 'Create & Launch', detail: 'Publish consistently, engage your community daily and track monthly growth.' },
    ],
    typicalCadence: 'Monthly management · Ongoing publishing',
    previewType: 'social-grid',
  },
  {
    id: 'srv-branding',
    index: '02',
    slug: 'branding-and-strategy',
    title: 'Branding & Strategy',
    shortTitle: 'Branding & Strategy',
    act: 'See',
    headline: 'Build a brand people can recognise and understand.',
    summary: 'Positioning, messaging, visual direction and marketing strategy.',
    homeSummary:
      'We help brands define how they look, sound and position themselves in the market. From brand positioning and messaging to visual direction and marketing strategy, we build a clear foundation for consistent communication.',
    description:
      'We help businesses establish a clear brand direction and communicate their value to the right audience—combining audience research, sharp positioning and clear communication guidelines.',
    objective:
      'A clear brand identity and marketing direction that guide how your business communicates and shows up.',
    image: MEDIA_ASSETS.brandCampaign,
    imageAlt: 'Brand positioning and visual direction by Circle HQ Marketing',
    accentLabel: 'Clear Positioning',
    deliverables: [
      'Brand positioning and differentiation',
      'Brand messaging and communication',
      'Marketing strategy and planning',
      'Audience and market research',
      'Content strategy',
      'Campaign direction',
      'Brand voice and communication guidelines',
      'Visual direction and creative briefs',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Listen to your business story, market realities, audience needs and growth targets.' },
      { step: '02', title: 'Audit', detail: 'Assess current brand perception, competitor positioning and communication gaps.' },
      { step: '03', title: 'Plan', detail: 'Define positioning, messaging hierarchy, brand voice and visual direction.' },
      { step: '04', title: 'Create & Launch', detail: 'Deliver practical brand guidelines and campaign direction ready for execution.' },
    ],
    typicalCadence: 'Strategy sprint · Ongoing brand direction',
    previewType: 'brand-system',
  },
  {
    id: 'srv-media',
    index: '03',
    slug: 'media-buying',
    title: 'Media Buying (Paid Advertising)',
    shortTitle: 'Paid Advertising',
    act: 'Remember',
    headline: 'Put your brand in front of the right people.',
    summary: 'Meta, Google, LinkedIn & YouTube campaigns built for measurable outcomes.',
    homeSummary:
      'We plan, launch and manage paid advertising campaigns across platforms including Meta, Google, LinkedIn and YouTube. Our focus is on reaching the right audience, generating interest and driving measurable actions.',
    description:
      'We plan, manage and optimise paid advertising campaigns designed to increase visibility, generate leads, promote offers and drive customer acquisition across the platforms where your buyers spend time.',
    objective:
      'Make advertising spend work towards a defined business outcome, whether that is awareness, enquiries, leads or sales.',
    image: PORTFOLIO_IMAGES.paidAdsDashboard,
    imageAlt: 'Meta Ads Manager lead generation campaign dashboard managed by Circle HQ Marketing',
    accentLabel: 'Measurable Acquisition',
    deliverables: [
      'Advertising strategy and campaign planning',
      'Audience research and targeting',
      'Meta advertising (Facebook and Instagram)',
      'Google advertising',
      'LinkedIn advertising',
      'YouTube advertising',
      'Campaign creative and copy',
      'Lead generation campaigns',
      'Landing page and conversion funnel coordination',
      'Campaign monitoring, optimisation and performance reporting',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Clarify your target outcome—awareness, qualified enquiries, leads or direct sales.' },
      { step: '02', title: 'Audit', detail: 'Review past ad accounts, landing pages, conversion funnels and audience data.' },
      { step: '03', title: 'Plan', detail: 'Map platform mix, targeting segments, ad creative angles and budget allocation.' },
      { step: '04', title: 'Create & Launch', detail: 'Launch campaigns, monitor cost-per-result closely and optimise continuously.' },
    ],
    typicalCadence: 'Campaign flights · Ongoing optimisation',
    previewType: 'media-split',
  },
  {
    id: 'srv-video-audio',
    index: '04',
    slug: 'video-and-audio-production',
    title: 'Video & Audio Production',
    shortTitle: 'Video & Audio',
    act: 'Hear',
    headline: 'Good stories deserve good production.',
    summary: 'Visual and audio content from concept development and filming to final delivery.',
    homeSummary:
      'We produce visual and audio content for brands, businesses, and campaigns. From concept development and filming to editing and final delivery, we create content designed for its intended audience and platform.',
    description:
      'We create visual and audio content that helps brands communicate, educate, promote and connect with their audiences—crafted specifically for the platforms and viewers that matter.',
    objective:
      'Quality media content that communicates your message and is ready for the platforms and audiences that matter.',
    image: PORTFOLIO_IMAGES.ehStudioSession,
    imageAlt: 'Multi-camera studio video and audio production session for The Energy Hack Podcast',
    accentLabel: 'Film & Sound',
    deliverables: [
      'Creative concept development',
      'Production planning',
      'Video recording and filming',
      'Interviews and brand features',
      'Promotional videos',
      'Corporate and brand documentaries',
      'Social media video content',
      'Audio recording',
      'Video and audio editing',
      'Post-production and final delivery',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Define the story, audience, distribution platform and production scope.' },
      { step: '02', title: 'Audit', detail: 'Align visual style, format requirements and talking points with your brand.' },
      { step: '03', title: 'Plan', detail: 'Prepare creative concepts, production schedules, locations and recording setup.' },
      { step: '04', title: 'Create & Launch', detail: 'Film, record, edit and deliver polished masters and platform-ready cutdowns.' },
    ],
    typicalCadence: 'Project-based · Retainer production',
    previewType: 'reel-frame',
  },
  {
    id: 'srv-podcast',
    index: '05',
    slug: 'podcast-production',
    title: 'Podcast Production & Promotion',
    shortTitle: 'Podcasts',
    act: 'Hear',
    headline: 'From the first recording to audience growth.',
    summary: 'Concept, recording, packaging, multi-platform publishing and listener growth.',
    homeSummary:
      'We help brands and individuals develop, produce, and grow podcasts. This covers production planning, recording, editing, episode packaging, distribution, audience development and promotional campaigns.',
    description:
      'We help businesses, organisations and individuals develop podcasts into structured media platforms with a clear identity and promotional strategy—from studio coordination to YouTube, LinkedIn, Instagram and press visibility.',
    objective:
      'Build a podcast that consistently delivers valuable content, reaches its intended audience and grows into a recognisable media platform.',
    image: PORTFOLIO_IMAGES.ehYoutubeProof,
    imageAlt: 'The Energy Hack Podcast YouTube channel grown to 14,400+ subscribers by Circle HQ Marketing',
    accentLabel: 'Podcast Growth',
    deliverables: [
      'Podcast concept and format development',
      'Podcast branding and creative direction',
      'Recording and production coordination',
      'Video and audio editing',
      'Episode titles, descriptions, and packaging',
      'Thumbnails and promotional graphics',
      'Short-form episode clips',
      'YouTube and podcast platform publishing',
      'Social media management and promotion',
      'Paid episode promotion',
      'Audience development and performance tracking',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Shape the show concept, niche positioning, target listeners and episode format.' },
      { step: '02', title: 'Audit', detail: 'Evaluate channel setup, branding assets and distribution opportunities.' },
      { step: '03', title: 'Plan', detail: 'Coordinate recording, episode packaging, clip strategy and promotional calendar.' },
      { step: '04', title: 'Create & Launch', detail: 'Edit, publish, run targeted episode promotion and track subscriber growth.' },
    ],
    typicalCadence: 'Seasonal · Ongoing episode management',
    previewType: 'audio-wave',
  },
  {
    id: 'srv-event-marketing',
    index: '06',
    slug: 'event-marketing',
    title: 'Event Marketing & Promotion',
    shortTitle: 'Event Marketing',
    act: 'Remember',
    headline: 'Get people interested. Give them a reason to show up.',
    summary: 'Promotional campaigns, digital publicity, partner visibility and attendance growth.',
    homeSummary:
      'We develop and execute promotional campaigns that build awareness and drive attendance for events. From digital campaigns and audience engagement to event publicity and partner visibility, we help get people talking and showing up.',
    description:
      'We plan and execute marketing campaigns that build awareness, generate interest and drive attendance for industry conferences, brand launches and live sessions.',
    objective:
      'Put your event in front of the right audience and build momentum before the doors open.',
    image: PORTFOLIO_IMAGES.ehSpeakingNigeriaEnergy,
    imageAlt: 'Nigeria Energy conference speaking promotion and event publicity',
    accentLabel: 'Drive Attendance',
    deliverables: [
      'Event marketing strategy',
      'Campaign planning and rollout',
      'Event branding and promotional direction',
      'Digital advertising',
      'Social media publicity',
      'Promotional content and graphics',
      'Event announcements and audience engagement',
      'Partner and sponsor visibility',
      'Registration and attendance campaigns',
      'Pre-event publicity and reminders',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Understand the event theme, target attendees, partners and registration targets.' },
      { step: '02', title: 'Audit', detail: 'Review audience channels, ticketing touchpoints and promotional timeline.' },
      { step: '03', title: 'Plan', detail: 'Design the campaign rollout, graphics, speaker spotlights and ad targeting.' },
      { step: '04', title: 'Create & Launch', detail: 'Execute pre-event publicity, registration ads and countdown reminders.' },
    ],
    typicalCadence: 'Pre-event runway · Launch campaigns',
    previewType: 'rsvp-funnel',
  },
  {
    id: 'srv-event-coverage',
    index: '07',
    slug: 'event-coverage',
    title: 'Event Coverage',
    shortTitle: 'Event Coverage',
    act: 'Remember',
    headline: 'The event ends. The content keeps working.',
    summary: 'Photography, videography, interviews, live social updates and highlight reels.',
    homeSummary:
      'We document events through photography, videography, interviews, live social media updates and post-event content. We capture the important moments and turn them into content that extends the life of your event.',
    description:
      'We provide event coverage that documents important moments and creates content your brand can continue using long after the event—from keynote panels and behind-the-scenes stories to polished recap reels.',
    objective:
      'Capture the experience, preserve the important moments and extend your event’s visibility beyond the venue.',
    image: PORTFOLIO_IMAGES.ehConferencePanel,
    imageAlt: 'Live conference panel session and event media coverage by Circle HQ Marketing',
    accentLabel: 'Live Capture',
    deliverables: [
      'Event photography',
      'Videography',
      'Interviews and attendee testimonials',
      'Behind-the-scenes coverage',
      'Real-time social media updates',
      'Speaker and session highlights',
      'Short-form event recap videos',
      'Post-event content development',
      'Event highlight reels',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Align on the run-of-show, key speakers, brand moments and content deliverables.' },
      { step: '02', title: 'Audit', detail: 'Map venue setup, interview moments and real-time social publishing channels.' },
      { step: '03', title: 'Plan', detail: 'Prepare shot lists, coverage crew coordination and live posting cadence.' },
      { step: '04', title: 'Create & Launch', detail: 'Capture live moments, post real-time updates and deliver recap films & galleries.' },
    ],
    typicalCadence: 'Single-day · Multi-day conferences & dinners',
    previewType: 'gallery-strip',
  },
];

export const ACTS: ActDefinition[] = [
  {
    index: '01',
    act: 'Act One',
    title: 'Seen.',
    subtitle: 'Clear brand direction and consistent social presence.',
    description:
      'We help brands define how they look, sound and position themselves—then show up consistently across social platforms with purposeful content that reaches the right audience.',
    serviceSlugs: ['branding-and-strategy', 'social-media-management'],
    image: PORTFOLIO_IMAGES.ehInstagramGrowth,
  },
  {
    index: '02',
    act: 'Act Two',
    title: 'Heard.',
    subtitle: 'Good stories backed by quality video, audio and podcast production.',
    description:
      'From concept development, filming and editing to structured podcasts and promotional clips, we produce media content that builds authority and industry voice.',
    serviceSlugs: ['video-and-audio-production', 'podcast-production'],
    image: PORTFOLIO_IMAGES.ehStudioSession,
  },
  {
    index: '03',
    act: 'Act Three',
    title: 'Remembered.',
    subtitle: 'Targeted paid advertising, packed events and lasting coverage.',
    description:
      'Paid campaigns across Meta, Google, LinkedIn and YouTube drive measurable actions, while event marketing and live coverage extend your brand’s reach far beyond the room.',
    serviceSlugs: ['media-buying', 'event-marketing', 'event-coverage'],
    image: PORTFOLIO_IMAGES.ehConferencePanel,
  },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    index: '01',
    title: 'Strategy before execution',
    copy: 'We take the time to understand the objective before deciding what to create or where to spend.',
  },
  {
    index: '02',
    title: 'Creativity with direction',
    copy: 'Good creative work should capture attention and serve a clear business purpose.',
  },
  {
    index: '03',
    title: 'Execution that delivers',
    copy: 'Ideas only become valuable when they are properly implemented across the channels that matter.',
  },
  {
    index: '04',
    title: 'Results that can be measured',
    copy: 'We pay attention to performance, learn from the numbers and continually improve our approach.',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Lagos',
    address: 'Lagos, Nigeria',
    note: 'Strategy, Content, Advertising, Media Production & Live Events',
  },
];

export const FEATURED_CASE_STUDY: CaseStudy = {
  slug: 'the-energy-hack-podcast',
  index: '01',
  client: 'The Energy Hack Podcast',
  title: 'The Energy Hack Podcast',
  tagline: 'Building a recognisable digital media brand in Nigeria’s oil and gas industry.',
  industry: 'Energy / Oil & Gas Media',
  location: 'Lagos, Nigeria',
  heroImage: PORTFOLIO_IMAGES.ehStudioSession,
  heroAlt: 'The Energy Hack Podcast studio recording session in Lagos',
  summary:
    'The Energy Hack Podcast entered a specialised media market with the goal of building a credible digital presence, growing its audience and becoming a recognised voice in Nigeria’s oil and gas industry. Circle HQ managed its digital marketing activities—combining content strategy, social media management, video editing, paid promotion and industry-focused storytelling.',
  challenge: [
    'The Energy Hack Podcast was a new entrant in Nigeria’s energy media space. It needed to establish credibility, grow its audience and build a recognisable presence within a specialised industry.',
    'The objective was not simply to grow social media followers. It was to position the podcast as a credible platform for industry conversations, insights and thought leadership.',
  ],
  strategyIntro:
    'We developed a digital marketing approach focused on visibility, audience growth, industry relevance and consistent engagement.',
  strategyPillars: [
    {
      title: 'Content Strategy',
      description:
        'Developing and publishing industry-focused content that highlighted the conversations, guests and insights from the podcast.',
    },
    {
      title: 'Social Media Management',
      description:
        'Managing the podcast’s presence across Instagram, LinkedIn and YouTube, adapting short-form and long-form content to suit each platform.',
    },
    {
      title: 'Audience Development',
      description:
        'Using organic content, real-time community engagement and interactive discussions (polls, Q&As and threads) to expand the podcast’s reach.',
    },
    {
      title: 'Paid Promotion',
      description:
        'Supporting episode distribution through targeted advertising across platforms to increase visibility and viewership.',
    },
    {
      title: 'Thought Leadership & Outbound PR',
      description:
        'Using LinkedIn storytelling, industry conversations and external media features in Nairametrics and BusinessDay to strengthen credibility.',
    },
  ],
  involvement: [
    'Digital marketing strategy',
    'Social media management',
    'Content development and publishing',
    'Audience engagement',
    'Video editing & episode packaging',
    'Paid advertising and episode promotion',
    'LinkedIn positioning and thought leadership',
    'External media and publication placements',
  ],
  metrics: [
    {
      value: '14,400+',
      label: 'YouTube subscribers',
      detail: 'Long-form episodes & Shorts optimisation',
    },
    {
      value: '~8,000',
      label: 'Instagram followers',
      detail: '+303% follower surge in month one',
    },
    {
      value: '2,000+',
      label: 'LinkedIn followers',
      detail: 'Industry executives & decision-makers',
    },
    {
      value: '~10,000',
      label: 'Views per episode',
      detail: 'Within ~1 month of episode promotion',
    },
    {
      value: '35%',
      label: 'Avg. monthly growth',
      detail: 'Sustained across reporting period',
    },
  ],
  resultHighlights: [
    {
      title: 'Audience Growth & Episode Performance',
      description:
        'Grew YouTube past 14,400+ subscribers, Instagram to almost 8,000 followers (+303% in the first month alone), and LinkedIn past 2,000+ followers while averaging ~10,000 views per episode within a month of promotion.',
    },
    {
      title: 'Industry Recognition & Speaking Invitations',
      description:
        'The podcast founder secured speaking, panel moderation and co-anchoring opportunities at major industry events including Nigeria Energy, the Gas Investment Forum (Rising Star Award), Energy Sustainability Conference and OTL Africa.',
    },
    {
      title: 'National Media Visibility',
      description:
        'Featured in leading Nigerian business publications including Nairametrics and BusinessDay, alongside top social media blog coverage.',
    },
    {
      title: 'Partnership Opportunities',
      description:
        'Growing industry recognition generated inbound partnership enquiries and emerging collaboration opportunities across the energy sector.',
    },
  ],
  mediaPlacements: ['Nairametrics', 'BusinessDay'],
  serviceSlugs: [
    'podcast-production',
    'social-media-management',
    'video-and-audio-production',
    'media-buying',
    'branding-and-strategy',
  ],
  serviceLabels: [
    'Podcast Growth',
    'Social Media Management',
    'Video Editing',
    'Paid Promotion',
    'Thought Leadership',
  ],
  gallery: [
    {
      id: 'gal-studio',
      category: 'Podcast & Studio',
      title: 'Studio Recording & Production',
      caption: 'Multi-camera studio conversations with Nigeria’s midstream and downstream energy leaders.',
      image: PORTFOLIO_IMAGES.ehStudioSession,
      aspect: 'landscape',
    },
    {
      id: 'gal-ig-growth',
      category: 'Social & Platform Growth',
      title: 'First-Month Instagram Breakout (+303%)',
      caption: 'From 189 to 765 followers in month one (+303% followers, +253% reach, +219% engagement), scaling to nearly 8,000 followers.',
      image: PORTFOLIO_IMAGES.ehInstagramGrowth,
      aspect: 'wide',
    },
    {
      id: 'gal-yt',
      category: 'Social & Platform Growth',
      title: 'YouTube Channel — 14,400+ Subscribers',
      caption: 'Optimised episode titles, thumbnails and short-form hooks driving 14.4k+ subscribers and ~10,000 views per episode.',
      image: PORTFOLIO_IMAGES.ehYoutubeProof,
      aspect: 'portrait',
    },
    {
      id: 'gal-ig-prof',
      category: 'Social & Platform Growth',
      title: 'Instagram Community & Reels Engine',
      caption: '300+ published posts and reels sparking 300K+ interactions across Instagram.',
      image: PORTFOLIO_IMAGES.ehInstagramProfile,
      aspect: 'portrait',
    },
    {
      id: 'gal-li',
      category: 'Social & Platform Growth',
      title: 'LinkedIn Industry Page — 2,000+ Followers',
      caption: 'Professional storytelling, polls and Q&A threads engaging energy professionals on LinkedIn.',
      image: PORTFOLIO_IMAGES.ehLinkedinProof,
      aspect: 'portrait',
    },
    {
      id: 'gal-nairametrics',
      category: 'Publication Features',
      title: 'Nairametrics Feature',
      caption: '“Energy Hack Podcast: Bridging the energy divide” — outbound publication placement strengthening industry authority.',
      image: PORTFOLIO_IMAGES.ehPressNairametrics,
      aspect: 'portrait',
    },
    {
      id: 'gal-businessday',
      category: 'Publication Features',
      title: 'BusinessDay Feature',
      caption: 'National business press coverage introducing the podcast’s mission to oil & gas executives.',
      image: PORTFOLIO_IMAGES.ehPressBusinessday,
      aspect: 'portrait',
    },
    {
      id: 'gal-esc-panel',
      category: 'Industry Events & Speaking',
      title: 'Energy Sustainability Conference Panel',
      caption: 'High-level industry panel moderation and live event visibility.',
      image: PORTFOLIO_IMAGES.ehConferencePanel,
      aspect: 'landscape',
    },
    {
      id: 'gal-nigeria-energy',
      category: 'Industry Events & Speaking',
      title: 'Speaking at Nigeria Energy (Landmark Centre)',
      caption: 'Thought-leadership positioning translating digital authority into flagship speaking invitations.',
      image: PORTFOLIO_IMAGES.ehSpeakingNigeriaEnergy,
      aspect: 'portrait',
    },
    {
      id: 'gal-gas-forum',
      category: 'Industry Events & Speaking',
      title: 'Gas Investment Forum — Rising Star Award',
      caption: 'Award recognition and executive panel moderation captured for LinkedIn storytelling.',
      image: PORTFOLIO_IMAGES.ehGasForumAward,
      aspect: 'portrait',
    },
    {
      id: 'gal-otl-expo',
      category: 'Industry Events & Speaking',
      title: 'OTL Africa Energy Week',
      caption: 'Co-anchoring and fireside chat coverage at OTL Africa.',
      image: PORTFOLIO_IMAGES.ehOtlAfricaExpo,
      aspect: 'portrait',
    },
    {
      id: 'gal-season-wrap',
      category: 'Podcast & Studio',
      title: 'Season 1 Wrap Celebration & Guests',
      caption: 'Celebrating 11 episodes, 8 industry guests, 72K+ YouTube views and 300K+ Instagram interactions.',
      image: PORTFOLIO_IMAGES.ehSeasonWrapTeam,
      aspect: 'landscape',
    },
    {
      id: 'gal-hosts',
      category: 'Podcast & Studio',
      title: 'Hosts & Industry Community',
      caption: 'Behind-the-scenes hospitality and guest experience coverage.',
      image: PORTFOLIO_IMAGES.ehHostsPortrait,
      aspect: 'landscape',
    },
    {
      id: 'gal-toast',
      category: 'Podcast & Studio',
      title: 'Season Finale Dinner Toast',
      caption: 'Event photography and same-week social recap storytelling.',
      image: PORTFOLIO_IMAGES.ehDinnerToast,
      aspect: 'landscape',
    },
  ],
};

export const CASE_STUDIES: CaseStudy[] = [FEATURED_CASE_STUDY];

export const OTHER_PROJECTS: OtherPortfolioProject[] = [
  {
    id: 'proj-paid-ads',
    index: '02',
    title: 'Paid Advertising Campaigns',
    category: 'Lead Generation & Acquisition',
    summary:
      'We’ve executed paid advertising campaigns for businesses and individuals across real estate, entertainment, importation, professional training and beyond.',
    detail:
      'Our work includes campaign strategy, audience targeting, creative development, lead generation and continuous cost-per-lead optimisation across Meta, Google, LinkedIn and YouTube.',
    highlights: [
      '81 Meta leads generated across dual test flights at ₦1,132 average cost per lead',
      '12 qualified real estate leads & property inspection booked from a single shared batch',
      '25+ clients served across 9+ industries',
    ],
    serviceSlugs: ['media-buying', 'branding-and-strategy'],
    serviceLabels: ['Paid Advertising', 'Lead Generation', 'Funnel Optimisation'],
    primaryService: 'media-buying',
    coverImage: PORTFOLIO_IMAGES.paidAdsDashboard,
    coverAlt: 'Meta Ads Manager campaign results dashboard by Circle HQ Marketing',
    proofImages: [
      {
        image: PORTFOLIO_IMAGES.paidAdsLeadsFeedback,
        caption: 'Qualified real estate leads converting directly into booked inspections.',
      },
      {
        image: PORTFOLIO_IMAGES.paidAdsTestimonial,
        caption: 'Client feedback on the 100k for 100day campaign execution.',
      },
    ],
  },
  {
    id: 'proj-event-coverage',
    index: '03',
    title: 'Event & Media Coverage',
    category: 'Conferences, Panels & Brand Dinners',
    summary:
      'From industry conversations to brand engagements and live events, we capture moments and develop media content that extends the reach of our clients’ activities.',
    detail:
      'Combining event photography, multi-angle video, speaker highlights, real-time social updates and post-event recap reels so one event continues working for weeks.',
    highlights: [
      'Industry conference panels, fireside chats & keynote photography',
      'Real-time LinkedIn & Instagram updates during live sessions',
      'Post-event highlight reels and guest celebration coverage',
    ],
    serviceSlugs: ['event-coverage', 'event-marketing', 'video-and-audio-production'],
    serviceLabels: ['Event Coverage', 'Event Marketing', 'Video & Photo'],
    primaryService: 'event-coverage',
    coverImage: PORTFOLIO_IMAGES.ehConferencePanel,
    coverAlt: 'Energy Sustainability Conference panel coverage in Lagos',
    proofImages: [
      {
        image: PORTFOLIO_IMAGES.ehSeasonWrapTeam,
        caption: 'Brand dinner and guest community photography.',
      },
      {
        image: PORTFOLIO_IMAGES.ehDinnerToast,
        caption: 'Candid live event moments turned into social storytelling.',
      },
    ],
  },
  {
    id: 'proj-brand-digital',
    index: '04',
    title: 'Brand & Digital Campaigns',
    category: '25+ Clients Across Industries',
    summary:
      'We have worked with more than 25 clients across energy, real estate, beauty, hospitality, technology and importation to improve their visibility, communicate their offerings and reach their intended audiences.',
    detail:
      'Adapting strategy, visual direction, social content and promotional campaigns to the commercial realities of each brand and market.',
    highlights: [
      '25+ brands & founders supported across Nigeria and beyond',
      'Tailored positioning, content systems and launch promotions',
      'Integrated strategy, creative direction and performance tracking',
    ],
    serviceSlugs: ['branding-and-strategy', 'social-media-management', 'media-buying'],
    serviceLabels: ['Branding & Strategy', 'Social Media', 'Digital Campaigns'],
    primaryService: 'branding-and-strategy',
    coverImage: PORTFOLIO_IMAGES.ehInstagramGrowth,
    coverAlt: 'Brand and social media growth campaign results',
  },
];

export const STUDIO_ROLES: StudioRole[] = [
  {
    index: '01',
    unit: 'Strategy & Brand Direction',
    focus: 'Positioning, messaging, audience research & campaign planning',
    detail: 'Led by founder Flora Nnamaka (6+ years experience), ensuring every campaign starts with a clear business objective.',
  },
  {
    index: '02',
    unit: 'Social Media & Content',
    focus: 'Content calendars, design, copywriting, short-form video & community',
    detail: 'Keeps your brand visible, consistent and genuinely connected to the audiences you want to reach.',
  },
  {
    index: '03',
    unit: 'Paid Advertising & Growth',
    focus: 'Meta, Google, LinkedIn & YouTube ads, lead funnels & reporting',
    detail: 'Turns attention into qualified enquiries, subscribers, leads and measurable customer acquisition.',
  },
  {
    index: '04',
    unit: 'Media, Podcasts & Live Events',
    focus: 'Video/audio production, podcast growth, event publicity & coverage',
    detail: 'Produces broadcast-ready stories, grows recognisable media shows and extends live events beyond the venue.',
  },
];
