// '2022-02-01' -> 'uptime: 4y 10m', counting whole months up to now.
export function formatUptime(since, now = new Date()) {
  const [year, month, day] = since.split('-').map(Number)
  let months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month)
  if (now.getDate() < day) months -= 1
  return `uptime: ${Math.floor(months / 12)}y ${months % 12}m`
}
