import versionManifest from '../data/version_manifest.json'

/**
 * Source mapping: pack_format -> human readable versions.
 * (Pegá aquí tu DPACK_FORMAT_INFO original)
 */
export const DPACK_FORMAT_INFO = {
  4: '1.13 - 1.14.4',
  5: '1.15 - 1.16.1',
  6: '1.16.2 - 1.16.5',
  7: '1.17 - 1.17.1',
  8: '1.18 - 1.18.1',
  9: '1.18.2',
  10: '1.19 - 1.19.3',
  12: '1.19.4',
  15: '1.20 - 1.20.1',
  18: '1.20.2',
  26: '1.20.3 - 1.20.4',
  41: '1.20.5 - 1.20.6',
  48: '1.21 - 1.21.1',
  57: '1.21.2 - 1.21.3',
  61: '1.21.4',
  71: '1.21.5',
  80: '1.21.6',
  81: '1.21.7 - 1.21.8',
  88.0: '1.21.9 - 1.21.10',
} as const satisfies Record<number, string>

export const VESION_MANIFEST = versionManifest

/* ------------------------------------------------------------
   Helpers: parse versions and compare tuples [major, minor, patch]
   ------------------------------------------------------------ */

/** Convert version like "1.21.10" or "1.21" or "25w46a" into [major, minor, patch] */
export function versionToTuple(v: string): [number, number, number] {
  if (!v) return [0, 0, 0]

  // snapshot style: "25w46a" -> [25,46,0]
  const snap = v.match(/^(\d{1,})w(\d{1,2})/)
  if (snap) {
    return [Number(snap[1]), Number(snap[2]), 0]
  }

  // normal dotted versions: "1.21.10" or "1.21" etc.
  const parts = v.split('.').map(p => Number(p.replace(/[^\d]/g, '') || 0))
  while (parts.length < 3) parts.push(0)
  return [parts[0], parts[1], parts[2]]
}

/** Compare tuples: returns 1 if a>b, -1 if a<b, 0 if equal */
export function compareTuples(a: [number, number, number], b: [number, number, number]) {
  for (let i = 0; i < 3; i++) {
    if (a[i] > b[i]) return 1
    if (a[i] < b[i]) return -1
  }
  return 0
}

/** true if v >= target */
export function tupleGte(v: string, target: string) {
  return compareTuples(versionToTuple(v), versionToTuple(target)) >= 0
}

/** true if a <= v <= b */
export function tupleInRange(v: string, a: string, b: string) {
  const t = versionToTuple(v)
  const ta = versionToTuple(a)
  const tb = versionToTuple(b)
  return compareTuples(t, ta) >= 0 && compareTuples(t, tb) <= 0
}

/* ------------------------------------------------------------
   Parse the DPACK_FORMAT_INFO values into usable ranges
   ------------------------------------------------------------ */

type PackRange = {
  packFormat: number
  min: string // inclusive
  max: string // inclusive
  raw: string // original human text
}

/** Parse a range string like "1.13 - 1.14.4" or "1.18.2" -> {min, max} */
function parseRangeString(range: string): { min: string; max: string } {
  const parts = range.split('-').map(s => s.trim())
  if (parts.length === 1) {
    // single version
    return { min: parts[0], max: parts[0] }
  }
  return { min: parts[0], max: parts[1] }
}

/** Build an array of PackRange from DPACK_FORMAT_INFO */
export function buildPackRanges(): Array<PackRange> {
  const entries = Object.entries(DPACK_FORMAT_INFO) as Array<[string, string]>
  return entries.map(([k, v]) => {
    const packFormat = Number(k)
    const { min, max } = parseRangeString(v)
    return { packFormat, min, max, raw: v }
  })
}

/* cache ranges so we don't rebuild on each call */
const PACK_RANGES = buildPackRanges()

/* ------------------------------------------------------------
   Public API
   ------------------------------------------------------------ */

/**
 * Guess the expected pack_format number for a given Minecraft version string.
 * Returns the pack_format number if found, otherwise undefined.
 *
 * Example: getExpectedPackFormat("1.21.10") -> 88 (if mapping contains that range)
 */
export function getExpectedPackFormat(mcVersion: string): number | undefined {
  // normalize input (trim)
  const v = mcVersion.trim()

  // first try exact full match against any min==max
  for (const r of PACK_RANGES) {
    if (r.min === r.max && versionToTuple(r.min).toString() === versionToTuple(v).toString()) {
      return r.packFormat
    }
  }

  // otherwise find first range that includes the version
  for (const r of PACK_RANGES) {
    if (tupleInRange(v, r.min, r.max)) return r.packFormat
  }

  // fallback: sometimes mapping keys are by major.minor only (e.g. '1.21' -> 15),
  // allow matching by major.minor (ignore patch)
  const [maj, min] = v.split('.').slice(0, 2).map(s => s || '0')
  const majmin = `${maj}.${min}`
  for (const r of PACK_RANGES) {
    const rMinMajMin = r.min.split('.').slice(0, 2).join('.')
    const rMaxMajMin = r.max.split('.').slice(0, 2).join('.')
    if (rMinMajMin === rMaxMajMin && rMinMajMin === majmin) return r.packFormat
  }

  return undefined
}

/**
 * Validate a provided pack_format number vs a Minecraft version string.
 * Returns an object with boolean `ok`, `expected` pack number (if known), and `message`.
 *
 * Usage:
 *   const res = validatePackFormat(15, '1.21.10')
 *   if (!res.ok) show warning with res.message
 */
export function validatePackFormat(providedPackFormat: number, mcVersion: string) {
  const expected = getExpectedPackFormat(mcVersion)
  if (expected === undefined) {
    return {
      ok: false,
      expected: undefined as number | undefined,
      message: `Unknown expected pack_format for Minecraft ${mcVersion}. Mapping may be incomplete.`
    }
  }
  if (Number(providedPackFormat) === Number(expected)) {
    return {
      ok: true,
      expected,
      message: `pack_format ${providedPackFormat} matches expected for Minecraft ${mcVersion}.`
    }
  }
  return {
    ok: false,
    expected,
    message: `pack_format mismatch: provided ${providedPackFormat} but expected ${expected} for Minecraft ${mcVersion} (${DPACK_FORMAT_INFO[expected as keyof typeof DPACK_FORMAT_INFO]}).`
  }
}

/**
 * Return the matching human-readable range for a pack_format number (if any)
 */
export function getRangeForPackFormat(packFormat: number): string | undefined {
  const r = PACK_RANGES.find(x => Number(x.packFormat) === Number(packFormat))
  return r ? r.raw : undefined
}
