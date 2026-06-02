/**
 * Material Design 3 Motion System
 */

export const motion = {
  duration: {
    short1: '50ms',
    short2: '100ms',
    short3: '150ms',
    short4: '200ms',
    medium1: '250ms',
    medium2: '300ms',
    medium3: '350ms',
    medium4: '400ms',
    long1: '450ms',
    long2: '500ms',
    long3: '550ms',
    long4: '600ms',
    extraLong1: '700ms',
    extraLong2: '800ms',
    extraLong3: '900ms',
    extraLong4: '1000ms'
  },
  easing: {
    emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
    emphasizedDecelerate: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
    emphasizedAccelerate: 'cubic-bezier(0.3, 0, 0.8, 0.15)',
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    standardDecelerate: 'cubic-bezier(0, 0, 0, 1)',
    standardAccelerate: 'cubic-bezier(0.3, 0, 1, 1)',
    legacy: 'cubic-bezier(0.4, 0, 0.2, 1)',
    legacyDecelerate: 'cubic-bezier(0, 0, 0.2, 1)',
    legacyAccelerate: 'cubic-bezier(0.4, 0, 1, 1)',
    linear: 'cubic-bezier(0, 0, 1, 1)'
  }
} as const

export function generateMotionCSS(): string {
  return `:root {
  /* Duration */
  --md-sys-motion-duration-short1: ${motion.duration.short1};
  --md-sys-motion-duration-short2: ${motion.duration.short2};
  --md-sys-motion-duration-short3: ${motion.duration.short3};
  --md-sys-motion-duration-short4: ${motion.duration.short4};
  --md-sys-motion-duration-medium1: ${motion.duration.medium1};
  --md-sys-motion-duration-medium2: ${motion.duration.medium2};
  --md-sys-motion-duration-medium3: ${motion.duration.medium3};
  --md-sys-motion-duration-medium4: ${motion.duration.medium4};
  --md-sys-motion-duration-long1: ${motion.duration.long1};
  --md-sys-motion-duration-long2: ${motion.duration.long2};
  --md-sys-motion-duration-long3: ${motion.duration.long3};
  --md-sys-motion-duration-long4: ${motion.duration.long4};

  /* Easing */
  --md-sys-motion-easing-emphasized: ${motion.easing.emphasized};
  --md-sys-motion-easing-emphasized-decelerate: ${motion.easing.emphasizedDecelerate};
  --md-sys-motion-easing-emphasized-accelerate: ${motion.easing.emphasizedAccelerate};
  --md-sys-motion-easing-standard: ${motion.easing.standard};
  --md-sys-motion-easing-standard-decelerate: ${motion.easing.standardDecelerate};
  --md-sys-motion-easing-standard-accelerate: ${motion.easing.standardAccelerate};
}
`
}
