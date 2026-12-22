// Small shared helpers about the site itself.

/**
 * The site's address, without a slash at the end. A Vercel preview build uses its work copy's fixed address (the
 * branch address the AI connection hands out, the same for every update of that work copy), so the editor's Preview
 * button and Live Preview show that preview's code and you sign in once per work copy; live builds and local runs
 * use NEXT_PUBLIC_SERVER_URL.
 */
export const serverUrl = () => {
  const preview = (process.env.VERCEL_ENV || process.env.NEXT_PUBLIC_VERCEL_ENV) === 'preview'
  const own =
    process.env.VERCEL_BRANCH_URL || process.env.NEXT_PUBLIC_VERCEL_BRANCH_URL || process.env.VERCEL_URL || process.env.NEXT_PUBLIC_VERCEL_URL
  return (preview && own ? `https://${own}` : process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')
}

/** The site's name, for titles in the editor and on pages. */
export const siteName = () => process.env.SITE_NAME || 'Website'

/** The address of a page: "home" is the front page. */
export const pagePath = (slug?: string | null) => (!slug || slug === 'home' ? '/' : `/${slug}`)
