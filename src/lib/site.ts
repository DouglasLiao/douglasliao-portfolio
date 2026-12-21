/**
 * Public origin of the site, without a trailing slash. Set VITE_SITE_URL in Vercel
 * (Project → Settings → Environment Variables) once the production domain is known.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://douglasliao-portfolio.vercel.app'
).replace(/\/+$/, '')
