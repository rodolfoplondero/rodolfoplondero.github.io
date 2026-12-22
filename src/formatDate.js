// Dates are plain days (YYYY-MM-DD). UTC on both sides keeps the day the same
// in every time zone, and the same at build time and in the browser.
export function formatDate(day, language) {
  return new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${day}T00:00:00Z`),
  )
}
