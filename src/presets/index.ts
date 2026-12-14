import type { WorkflowPreset } from '../lib/types';
import { blankPreset, createBlankPreset } from './blank';
import {
  boundedCtaAttentionPreset,
  createBoundedCtaAttentionPreset,
} from './bounded-cta-attention';
import { campaignHeadlinePreset, createCampaignHeadlinePreset } from './campaign-headline';
import {
  campaignUrlPersonalizationPreset,
  createCampaignUrlPersonalizationPreset,
} from './campaign-url-personalization';
import { contextualSupportPreset, createContextualSupportPreset } from './contextual-support';
import { createDelayedWelcomePreset, delayedWelcomePreset } from './delayed-welcome';
import {
  createDrawAttentionToNewsletterPreset,
  drawAttentionToNewsletterPreset,
} from './draw-attention-to-newsletter';
import {
  createEngagedReaderInvitationPreset,
  engagedReaderInvitationPreset,
} from './engaged-reader-invitation';
import { createExitIntentOfferPreset, exitIntentOfferPreset } from './exit-intent-offer';
import { createFrustrationRecoveryPreset, frustrationRecoveryPreset } from './frustration-recovery';
import { createGuidedWebsiteTourPreset, guidedWebsiteTourPreset } from './guided-website-tour';
import { createHeadlineExperimentPreset, headlineExperimentPreset } from './headline-experiment';
import {
  createInactivityAssistancePreset,
  inactivityAssistancePreset,
} from './inactivity-assistance';
import { germanPresetMessages } from './locale/de';
import { englishPresetMessages, type PresetMessages } from './locale/en';
import { spanishPresetMessages } from './locale/es';
import { frenchPresetMessages } from './locale/fr';
import { italianPresetMessages } from './locale/it';
import {
  createMobileSpecificMessagingPreset,
  mobileSpecificMessagingPreset,
} from './mobile-specific-messaging';
import { createSatisfactionSurveyPreset, satisfactionSurveyPreset } from './satisfaction-survey';
import { createSegmentedOnboardingPreset, segmentedOnboardingPreset } from './segmented-onboarding';
import { createWelcomeJourneyPreset, welcomeJourneyPreset } from './welcome-journey';

export {
  blankPreset,
  boundedCtaAttentionPreset,
  campaignHeadlinePreset,
  campaignUrlPersonalizationPreset,
  contextualSupportPreset,
  delayedWelcomePreset,
  drawAttentionToNewsletterPreset,
  engagedReaderInvitationPreset,
  exitIntentOfferPreset,
  frustrationRecoveryPreset,
  guidedWebsiteTourPreset,
  headlineExperimentPreset,
  inactivityAssistancePreset,
  mobileSpecificMessagingPreset,
  satisfactionSurveyPreset,
  segmentedOnboardingPreset,
  welcomeJourneyPreset,
};

/** Curated examples in ascending implementation complexity; opt in through the presets prop. */
export const commonDXPPresets: readonly WorkflowPreset[] = [
  blankPreset,
  drawAttentionToNewsletterPreset,
  delayedWelcomePreset,
  campaignHeadlinePreset,
  engagedReaderInvitationPreset,
  mobileSpecificMessagingPreset,
  campaignUrlPersonalizationPreset,
  welcomeJourneyPreset,
  exitIntentOfferPreset,
  guidedWebsiteTourPreset,
  headlineExperimentPreset,
  inactivityAssistancePreset,
  contextualSupportPreset,
  frustrationRecoveryPreset,
  satisfactionSurveyPreset,
  boundedCtaAttentionPreset,
  segmentedOnboardingPreset,
];

export { germanPresetMessages } from './locale/de';
export { englishPresetMessages, type PresetMessages } from './locale/en';
export { spanishPresetMessages } from './locale/es';
export { frenchPresetMessages } from './locale/fr';
export { italianPresetMessages } from './locale/it';

const presetFactories = [
  createBlankPreset,
  createDrawAttentionToNewsletterPreset,
  createDelayedWelcomePreset,
  createCampaignHeadlinePreset,
  createEngagedReaderInvitationPreset,
  createMobileSpecificMessagingPreset,
  createCampaignUrlPersonalizationPreset,
  createWelcomeJourneyPreset,
  createExitIntentOfferPreset,
  createGuidedWebsiteTourPreset,
  createHeadlineExperimentPreset,
  createInactivityAssistancePreset,
  createContextualSupportPreset,
  createFrustrationRecoveryPreset,
  createSatisfactionSurveyPreset,
  createBoundedCtaAttentionPreset,
  createSegmentedOnboardingPreset,
];
const presetCatalogs = new Map<string, PresetMessages>([
  ['es', spanishPresetMessages],
  ['fr', frenchPresetMessages],
  ['it', italianPresetMessages],
  ['de', germanPresetMessages],
]);
const localizedPresets = new Map<PresetMessages, readonly WorkflowPreset[]>(
  [...presetCatalogs.values()].map((messages) => [
    messages,
    presetFactories.map((createPreset) => createPreset(messages)),
  ]),
);

/** Select bundled preset content by BCP 47 locale; unsupported languages use English. */
export function getCommonDXPPresets(locale = 'en'): readonly WorkflowPreset[] {
  return localizedPresets.get(getPresetMessages(locale)) ?? commonDXPPresets;
}

/** Only translate bundled objects, preserving host-authored or customized presets. */
export function localizeCommonDXPPreset(preset: WorkflowPreset, locale: string): WorkflowPreset {
  const targetPresets = getCommonDXPPresets(locale);
  for (const presets of [commonDXPPresets, ...localizedPresets.values()]) {
    const index = presets.indexOf(preset);
    if (index !== -1) return targetPresets[index];
  }
  return preset;
}

/** Resolve bundled preset copy independently of editor chrome translations. */
export function getPresetMessages(locale = 'en'): PresetMessages {
  return presetCatalogs.get(locale.toLowerCase().split('-')[0]) ?? englishPresetMessages;
}
