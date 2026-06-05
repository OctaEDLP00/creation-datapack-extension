import { DPACK_FORMAT_INFO } from '../constants/index'

/**
 * Split version string into numeric tuple.
 * Example: "1.21.10" → [1,21,10]
 */
export function parseVersionTuple(v: string): Array<number> {
  return v.split('.').map(n => Number(n))
}

/**
 * Compare version tuples (>=)
 * "1.21.9" >= "1.21.10" -> false
 */
export function tupleGte(a: string, b: string): boolean {
  const A = parseVersionTuple(a)
  const B = parseVersionTuple(b)

  const len = Math.max(A.length, B.length)
  for (let i = 0; i < len; i++) {
    const x = A[i] ?? 0
    const y = B[i] ?? 0

    if (x > y) return true
    if (x < y) return false
  }
  return true // equals
}

/**
 * Check if version X is between A and B inclusive.
 */
function versionInRange(v: string, from: string, to: string): boolean {
  return tupleGte(v, from) && tupleGte(to, v)
}

/**
 * Expand a version range string "1.20.5 - 1.20.6"
 */
function parseVersionRange(range: string): [string, string] {
  if (!range.includes('-')) return [range.trim(), range.trim()]
  const [a, b] = range.split('-').map(s => s.trim())
  return [a, b]
}

/**
 * Given a Minecraft version string, return the pack_format number.
 * Uses your DPACK_FORMAT_INFO mapping.
 */
export function getExpectedPackFormat(mcVersion: string): number | null {
  const entries = Object.entries(DPACK_FORMAT_INFO) as Array<[string, string]>

  for (const [formatKey, rangeStr] of entries) {
    const packFormat = Number(formatKey)

    const [from, to] = parseVersionRange(rangeStr)

    if (versionInRange(mcVersion, from, to)) {
      return packFormat
    }
  }

  return null
}
