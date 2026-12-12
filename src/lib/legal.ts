/**
 * Shared legal constants for Privacy, Terms, and Support on myore.app.
 *
 * Currently operated by Finlay Harris as an individual while FH Labs Ltd is being incorporated.
 * Update `OPERATOR` to "FH Labs Ltd" (with company number and registered address) once formed,
 * and fill `ICO_REGISTRATION` once the ICO data protection fee is paid.
 */
export const OPERATOR = 'Finlay Harris'
export const ICO_REGISTRATION: string | null = null

export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || 'support@myore.app'
export const LEGAL_EFFECTIVE_DATE = '12 December 2026'
export const MINIMUM_AGE = 16
