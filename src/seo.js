import { analytics, profile } from './data'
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

// Everything in <head> that differs between pages. Used only by the build.
// `alternates` lists the page in each language that has it, itself included.
function renderHead({ code, path, title, description, type, alternates, data, extra = {} }) {
  const url = SITE_URL + path
  const image = `${SITE_URL}/og-${code.toLowerCase()}.png`
  const locale = (value) => (value === 'en' ? 'en_US' : value.replace('-', '_'))
  const fallback = alternates.find((other) => other.code === 'en') ?? alternates[0]

  const named = {
    description,
    author: profile.name,
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
  }
  const openGraph = {
    'og:type': type,
    'og:site_name': profile.name,
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:image': image,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': findLanguage(code).content.meta.title,
    'og:locale': locale(code),
    ...extra,
  }

  return [
    `<title>${escapeHtml(title)}</title>`,
    ...Object.entries(named).map(([k, v]) => `<meta name="${k}" content="${escapeHtml(v)}" />`),
    `<link rel="canonical" href="${url}" />`,
    ...alternates.map(
      (other) =>
        `<link rel="alternate" hreflang="${other.code}" href="${SITE_URL}${other.path}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${fallback.path}" />`,
    ...Object.entries(openGraph).map(
      ([k, v]) => `<meta property="${k}" content="${escapeHtml(v)}" />`,
    ),
    ...alternates
      .filter((other) => other.code !== code)
      .map((other) => `<meta property="og:locale:alternate" content="${locale(other.code)}" />`),
    // "<" is escaped so no text can close the script element.
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
    // Deferred, so it runs after the inline script of the articles.
    ...(analytics.goatCounterCode
      ? [
          `<script data-goatcounter="https://${analytics.goatCounterCode}.goatcounter.com/count" defer src="https://gc.zgo.at/count.js"></script>`,
        ]
      : []),
  ].join('\n    ')
}

export function renderHomeHead(code) {
  const language = findLanguage(code)
  return renderHead({
    code,
    path: language.path,
    ...language.content.meta,
    type: 'profile',
    alternates: LANGUAGES,
    data: structuredData(language),
  })
}

export function renderArticlesIndexHead(code, path, alternates) {
  const { title, description } = findLanguage(code).content.articlesUi
  return renderHead({
    code,
    path,
    title: `${title} | ${profile.name}`,
    description,
    type: 'website',
    alternates,
    data: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url: SITE_URL + path,
      name: title,
      description,
      inLanguage: code,
      author: { '@id': `${SITE_URL}/#person` },
    },
  })
}

export function renderArticleHead(article, alternates) {
  const { language: code, path, title, description, date, updated, tags } = article
  return renderHead({
    code,
    path,
    title: `${title} | ${profile.name}`,
    description,
    type: 'article',
    alternates,
    extra: {
      'article:published_time': date,
      ...(updated && { 'article:modified_time': updated }),
    },
    data: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      mainEntityOfPage: SITE_URL + path,
      headline: title,
      description,
      image: `${SITE_URL}/og-${code.toLowerCase()}.png`,
      datePublished: date,
      dateModified: updated ?? date,
      inLanguage: code,
      keywords: tags,
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: profile.name,
        url: `${SITE_URL}/`,
      },
    },
  })
}
