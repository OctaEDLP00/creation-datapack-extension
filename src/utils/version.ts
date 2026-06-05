/**
 * Parse version numeric segments. Non-numeric parts are ignored.
 * Example: "1.21.10" -> [1,21,10], "25w46a" -> [25,46,0]
 * @param {string} v version string
 * @returns {[number, number, number | 0]}
 */
export function parseVersionNumeric(v: string): [number, number, number | 0] {
  // If snapshot like 25w46a -> try to parse as 25,46,0
  const snapshot = v.match(/^(\d{2,})w(\d{1,2})/)
  if (snapshot) {
    return [Number(snapshot[1]), Number(snapshot[2]), 0]
  }
  const parts = v.split('.').map(p => Number(p.replace(/[^\d]/g, '') || 0))
  while (parts.length < 3) parts.push(0)
  return [parts[0], parts[1], parts[2]]
}

/**
 * Check if version v is greater than or equal to target version.
 * @example isVersionGte("1.21.10", "1.20.0") // true
 * @example isVersionGte("1.19.4", "1.20.0") // false
 * @param {string} v version string
 * @param {string} target target version string
 * @returns {boolean}
 */
export function isVersionGte(v: string, target: string): boolean {
  const a = parseVersionNumeric(v)
  const b = parseVersionNumeric(target)
  for (let i = 0; i < 3; i++) {
    if (a[i] > b[i]) return true
    if (a[i] < b[i]) return false
  }
  return true
}
