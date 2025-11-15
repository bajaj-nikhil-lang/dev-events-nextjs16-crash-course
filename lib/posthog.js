import posthog from 'posthog-js';

export const initPosthog = () => {
  if (typeof window !== 'undefined') {
    posthog.init('YOUR_POSTHOG_KEY', {
      api_host: 'https://app.posthog.com',
      person_profiles: 'identified_only', // optional but recommended
    });
  }
};
