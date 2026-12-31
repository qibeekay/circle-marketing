import { IMAGE_META } from '@/data/imagePlaceholders';
import type { ClientLogo, OptimizedImageSource } from '@/types/site';

// Portfolio photographs & campaign proof assets
import ehStudioAvif from '@/assets/images/portfolio/eh-studio-session.avif';
import ehStudioJpg from '@/assets/images/portfolio/eh-studio-session.jpg';
import ehStudioSmAvif from '@/assets/images/portfolio/eh-studio-session-sm.avif';
import ehStudioSmWebp from '@/assets/images/portfolio/eh-studio-session-sm.webp';
import ehStudioWebp from '@/assets/images/portfolio/eh-studio-session.webp';

import ehConfAvif from '@/assets/images/portfolio/eh-conference-panel.avif';
import ehConfJpg from '@/assets/images/portfolio/eh-conference-panel.jpg';
import ehConfSmAvif from '@/assets/images/portfolio/eh-conference-panel-sm.avif';
import ehConfSmWebp from '@/assets/images/portfolio/eh-conference-panel-sm.webp';
import ehConfWebp from '@/assets/images/portfolio/eh-conference-panel.webp';

import ehWrapAvif from '@/assets/images/portfolio/eh-season-wrap-team.avif';
import ehWrapJpg from '@/assets/images/portfolio/eh-season-wrap-team.jpg';
import ehWrapSmAvif from '@/assets/images/portfolio/eh-season-wrap-team-sm.avif';
import ehWrapSmWebp from '@/assets/images/portfolio/eh-season-wrap-team-sm.webp';
import ehWrapWebp from '@/assets/images/portfolio/eh-season-wrap-team.webp';

import ehToastAvif from '@/assets/images/portfolio/eh-dinner-toast.avif';
import ehToastJpg from '@/assets/images/portfolio/eh-dinner-toast.jpg';
import ehToastSmAvif from '@/assets/images/portfolio/eh-dinner-toast-sm.avif';
import ehToastSmWebp from '@/assets/images/portfolio/eh-dinner-toast-sm.webp';
import ehToastWebp from '@/assets/images/portfolio/eh-dinner-toast.webp';

import ehHostsAvif from '@/assets/images/portfolio/eh-hosts-portrait.avif';
import ehHostsJpg from '@/assets/images/portfolio/eh-hosts-portrait.jpg';
import ehHostsSmAvif from '@/assets/images/portfolio/eh-hosts-portrait-sm.avif';
import ehHostsSmWebp from '@/assets/images/portfolio/eh-hosts-portrait-sm.webp';
import ehHostsWebp from '@/assets/images/portfolio/eh-hosts-portrait.webp';

import ehIgGrowthAvif from '@/assets/images/portfolio/eh-instagram-growth.avif';
import ehIgGrowthJpg from '@/assets/images/portfolio/eh-instagram-growth.jpg';
import ehIgGrowthSmAvif from '@/assets/images/portfolio/eh-instagram-growth-sm.avif';
import ehIgGrowthSmWebp from '@/assets/images/portfolio/eh-instagram-growth-sm.webp';
import ehIgGrowthWebp from '@/assets/images/portfolio/eh-instagram-growth.webp';

import ehYtAvif from '@/assets/images/portfolio/eh-youtube-proof.avif';
import ehYtJpg from '@/assets/images/portfolio/eh-youtube-proof.jpg';
import ehYtSmAvif from '@/assets/images/portfolio/eh-youtube-proof-sm.avif';
import ehYtSmWebp from '@/assets/images/portfolio/eh-youtube-proof-sm.webp';
import ehYtWebp from '@/assets/images/portfolio/eh-youtube-proof.webp';

import ehIgProfAvif from '@/assets/images/portfolio/eh-instagram-profile.avif';
import ehIgProfJpg from '@/assets/images/portfolio/eh-instagram-profile.jpg';
import ehIgProfSmAvif from '@/assets/images/portfolio/eh-instagram-profile-sm.avif';
import ehIgProfSmWebp from '@/assets/images/portfolio/eh-instagram-profile-sm.webp';
import ehIgProfWebp from '@/assets/images/portfolio/eh-instagram-profile.webp';

import ehLiAvif from '@/assets/images/portfolio/eh-linkedin-proof.avif';
import ehLiJpg from '@/assets/images/portfolio/eh-linkedin-proof.jpg';
import ehLiSmAvif from '@/assets/images/portfolio/eh-linkedin-proof-sm.avif';
import ehLiSmWebp from '@/assets/images/portfolio/eh-linkedin-proof-sm.webp';
import ehLiWebp from '@/assets/images/portfolio/eh-linkedin-proof.webp';

import ehNairaAvif from '@/assets/images/portfolio/eh-press-nairametrics.avif';
import ehNairaJpg from '@/assets/images/portfolio/eh-press-nairametrics.jpg';
import ehNairaSmAvif from '@/assets/images/portfolio/eh-press-nairametrics-sm.avif';
import ehNairaSmWebp from '@/assets/images/portfolio/eh-press-nairametrics-sm.webp';
import ehNairaWebp from '@/assets/images/portfolio/eh-press-nairametrics.webp';

import ehBdayAvif from '@/assets/images/portfolio/eh-press-businessday.avif';
import ehBdayJpg from '@/assets/images/portfolio/eh-press-businessday.jpg';
import ehBdaySmAvif from '@/assets/images/portfolio/eh-press-businessday-sm.avif';
import ehBdaySmWebp from '@/assets/images/portfolio/eh-press-businessday-sm.webp';
import ehBdayWebp from '@/assets/images/portfolio/eh-press-businessday.webp';

import ehSpeakAvif from '@/assets/images/portfolio/eh-speaking-nigeria-energy.avif';
import ehSpeakJpg from '@/assets/images/portfolio/eh-speaking-nigeria-energy.jpg';
import ehSpeakSmAvif from '@/assets/images/portfolio/eh-speaking-nigeria-energy-sm.avif';
import ehSpeakSmWebp from '@/assets/images/portfolio/eh-speaking-nigeria-energy-sm.webp';
import ehSpeakWebp from '@/assets/images/portfolio/eh-speaking-nigeria-energy.webp';

import ehGasAvif from '@/assets/images/portfolio/eh-gas-forum-award.avif';
import ehGasJpg from '@/assets/images/portfolio/eh-gas-forum-award.jpg';
import ehGasSmAvif from '@/assets/images/portfolio/eh-gas-forum-award-sm.avif';
import ehGasSmWebp from '@/assets/images/portfolio/eh-gas-forum-award-sm.webp';
import ehGasWebp from '@/assets/images/portfolio/eh-gas-forum-award.webp';

import ehOtlAvif from '@/assets/images/portfolio/eh-otl-africa-expo.avif';
import ehOtlJpg from '@/assets/images/portfolio/eh-otl-africa-expo.jpg';
import ehOtlSmAvif from '@/assets/images/portfolio/eh-otl-africa-expo-sm.avif';
import ehOtlSmWebp from '@/assets/images/portfolio/eh-otl-africa-expo-sm.webp';
import ehOtlWebp from '@/assets/images/portfolio/eh-otl-africa-expo.webp';

import adsDashAvif from '@/assets/images/portfolio/paid-ads-dashboard.avif';
import adsDashJpg from '@/assets/images/portfolio/paid-ads-dashboard.jpg';
import adsDashSmAvif from '@/assets/images/portfolio/paid-ads-dashboard-sm.avif';
import adsDashSmWebp from '@/assets/images/portfolio/paid-ads-dashboard-sm.webp';
import adsDashWebp from '@/assets/images/portfolio/paid-ads-dashboard.webp';

import adsTestAvif from '@/assets/images/portfolio/paid-ads-testimonial.avif';
import adsTestJpg from '@/assets/images/portfolio/paid-ads-testimonial.jpg';
import adsTestSmAvif from '@/assets/images/portfolio/paid-ads-testimonial-sm.avif';
import adsTestSmWebp from '@/assets/images/portfolio/paid-ads-testimonial-sm.webp';
import adsTestWebp from '@/assets/images/portfolio/paid-ads-testimonial.webp';

import adsLeadsAvif from '@/assets/images/portfolio/paid-ads-leads-feedback.avif';
import adsLeadsJpg from '@/assets/images/portfolio/paid-ads-leads-feedback.jpg';
import adsLeadsSmAvif from '@/assets/images/portfolio/paid-ads-leads-feedback-sm.avif';
import adsLeadsSmWebp from '@/assets/images/portfolio/paid-ads-leads-feedback-sm.webp';
import adsLeadsWebp from '@/assets/images/portfolio/paid-ads-leads-feedback.webp';

// Client brand logos extracted directly from portfolio PDF
import logoEnergyHackPng from '@/assets/images/logos/energy-hack.png';
import logoEnergyHackWebp from '@/assets/images/logos/energy-hack.webp';
import logoGlamPng from '@/assets/images/logos/glam-by-rossy.png';
import logoGlamWebp from '@/assets/images/logos/glam-by-rossy.webp';
import logoImmortalsPng from '@/assets/images/logos/immortals.png';
import logoImmortalsWebp from '@/assets/images/logos/immortals.webp';
import logoImportAnniePng from '@/assets/images/logos/importation-with-annie.png';
import logoImportAnnieWebp from '@/assets/images/logos/importation-with-annie.webp';
import logoJegoPng from '@/assets/images/logos/jego.png';
import logoJegoWebp from '@/assets/images/logos/jego.webp';
import logoRoladPng from '@/assets/images/logos/rolad-properties.png';
import logoRoladWebp from '@/assets/images/logos/rolad-properties.webp';

function makeAsset(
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

export const PORTFOLIO_IMAGES = {
  ehStudioSession: makeAsset('eh-studio-session', ehStudioJpg, ehStudioAvif, ehStudioSmAvif, ehStudioWebp, ehStudioSmWebp),
  ehConferencePanel: makeAsset('eh-conference-panel', ehConfJpg, ehConfAvif, ehConfSmAvif, ehConfWebp, ehConfSmWebp),
  ehSeasonWrapTeam: makeAsset('eh-season-wrap-team', ehWrapJpg, ehWrapAvif, ehWrapSmAvif, ehWrapWebp, ehWrapSmWebp),
  ehDinnerToast: makeAsset('eh-dinner-toast', ehToastJpg, ehToastAvif, ehToastSmAvif, ehToastWebp, ehToastSmWebp),
  ehHostsPortrait: makeAsset('eh-hosts-portrait', ehHostsJpg, ehHostsAvif, ehHostsSmAvif, ehHostsWebp, ehHostsSmWebp),
  ehInstagramGrowth: makeAsset('eh-instagram-growth', ehIgGrowthJpg, ehIgGrowthAvif, ehIgGrowthSmAvif, ehIgGrowthWebp, ehIgGrowthSmWebp),
  ehYoutubeProof: makeAsset('eh-youtube-proof', ehYtJpg, ehYtAvif, ehYtSmAvif, ehYtWebp, ehYtSmWebp),
  ehInstagramProfile: makeAsset('eh-instagram-profile', ehIgProfJpg, ehIgProfAvif, ehIgProfSmAvif, ehIgProfWebp, ehIgProfSmWebp),
  ehLinkedinProof: makeAsset('eh-linkedin-proof', ehLiJpg, ehLiAvif, ehLiSmAvif, ehLiWebp, ehLiSmWebp),
  ehPressNairametrics: makeAsset('eh-press-nairametrics', ehNairaJpg, ehNairaAvif, ehNairaSmAvif, ehNairaWebp, ehNairaSmWebp),
  ehPressBusinessday: makeAsset('eh-press-businessday', ehBdayJpg, ehBdayAvif, ehBdaySmAvif, ehBdayWebp, ehBdaySmWebp),
  ehSpeakingNigeriaEnergy: makeAsset('eh-speaking-nigeria-energy', ehSpeakJpg, ehSpeakAvif, ehSpeakSmAvif, ehSpeakWebp, ehSpeakSmWebp),
  ehGasForumAward: makeAsset('eh-gas-forum-award', ehGasJpg, ehGasAvif, ehGasSmAvif, ehGasWebp, ehGasSmWebp),
  ehOtlAfricaExpo: makeAsset('eh-otl-africa-expo', ehOtlJpg, ehOtlAvif, ehOtlSmAvif, ehOtlWebp, ehOtlSmWebp),
  paidAdsDashboard: makeAsset('paid-ads-dashboard', adsDashJpg, adsDashAvif, adsDashSmAvif, adsDashWebp, adsDashSmWebp),
  paidAdsTestimonial: makeAsset('paid-ads-testimonial', adsTestJpg, adsTestAvif, adsTestSmAvif, adsTestWebp, adsTestSmWebp),
  paidAdsLeadsFeedback: makeAsset('paid-ads-leads-feedback', adsLeadsJpg, adsLeadsAvif, adsLeadsSmAvif, adsLeadsWebp, adsLeadsSmWebp),
} as const;

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: 'energy-hack',
    name: 'The Energy Hack Podcast',
    industry: 'Energy & Media',
    webpSrc: logoEnergyHackWebp,
    pngSrc: logoEnergyHackPng,
  },
  {
    id: 'rolad-properties',
    name: 'Rolad Properties',
    industry: 'Real Estate',
    webpSrc: logoRoladWebp,
    pngSrc: logoRoladPng,
  },
  {
    id: 'glam-by-rossy',
    name: 'Glam by Rossy',
    industry: 'Beauty & Lifestyle',
    webpSrc: logoGlamWebp,
    pngSrc: logoGlamPng,
  },
  {
    id: 'importation-with-annie',
    name: 'Importation with Annie',
    industry: 'Importation & Trade',
    webpSrc: logoImportAnnieWebp,
    pngSrc: logoImportAnniePng,
  },
  {
    id: 'jego',
    name: 'JÉGO',
    industry: 'Technology',
    webpSrc: logoJegoWebp,
    pngSrc: logoJegoPng,
  },
  {
    id: 'immortals',
    name: 'Immortals',
    industry: 'Entertainment',
    webpSrc: logoImmortalsWebp,
    pngSrc: logoImmortalsPng,
    darkSurface: true,
  },
];
