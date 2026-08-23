/**
 * Where the marketing page hands off to the product.
 *
 * Override at build time with VITE_APP_URL so a staging build of the landing
 * page points at staging.aivorahc.com instead of production.
 */
export const APP_URL: string = import.meta.env.VITE_APP_URL ?? 'https://app.aivorahc.com'

export const CONTACT_EMAIL = 'hello@aivorahc.com'

/**
 * The app's public API, used for the admin-managed pricing the page renders.
 * Override with VITE_API_URL when pointing a build at staging.
 */
export const API_URL: string =
  import.meta.env.VITE_API_URL ?? `${APP_URL}/api/v1`
