import { profile } from './data'
import { LANGUAGES, findLanguage } from './language'

export const SITE_URL = 'https://rodolfoplondero.github.io'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function structuredData({ code, path, content }) {
  const [current] = content.experience
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_URL + path,
    name: content.meta.title,
    inLanguage: code,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: profile.name,
      url: `${SITE_URL}/`,
      jobTitle: current.role,
      description: content.tagline,
      worksFor: { '@type': 'Organization', name: current.company },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Alegrete',
        addressRegion: 'RS',
        addressCountry: 'BR',
      },
      alumniOf: content.education.map(({ institution }) => ({
        '@type': 'CollegeOrUniversity',
        name: institution,
      })),
      hasCredential: content.certifications.map(({ name, url }) => ({
        '@type': 'EducationalOccupationalCredential',
        name,
        url,
      })),
      knowsAbout: content.skills.flatMap(({ items }) => items),
      sameAs: [profile.linkedin, profile.github],
    },
  }
}

// Everything in <head> that depends on the language. Used only by the build.
export function renderHead(code) {
  const language = findLanguage(code)
  const { meta } = language.content
  const url = SITE_URL + language.path
  const image = `${SITE_URL}/og-${code.toLowerCase()}.png`
  const locale = (value) => (value === 'en' ? 'en_US' : value.replace('-', '_'))

  const named = {
    description: meta.description,
    author: profile.name,
    'twitter:card': 'summary_large_image',
    'twitter:title': meta.title,
    'twitter:description': meta.description,
    'twitter:image': image,
  }
  const openGraph = {
    'og:type': 'profile',
    'og:site_name': profile.name,
    'og:title': meta.title,
    'og:description': meta.description,
    'og:url': url,
    'og:image': image,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': meta.title,
    'og:locale': locale(code),
  }

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    ...Object.entries(named).map(([k, v]) => `<meta name="${k}" content="${escapeHtml(v)}" />`),
    `<link rel="canonical" href="${url}" />`,
    ...LANGUAGES.map(
      (other) => `<link rel="alternate" hreflang="${other.code}" href="${SITE_URL}${other.path}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
    ...Object.entries(openGraph).map(
      ([k, v]) => `<meta property="${k}" content="${escapeHtml(v)}" />`,
    ),
    ...LANGUAGES.filter((other) => other.code !== code).map(
      (other) => `<meta property="og:locale:alternate" content="${locale(other.code)}" />`,
    ),
    // "<" is escaped so no text can close the script element.
    `<script type="application/ld+json">${JSON.stringify(structuredData(language)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}
