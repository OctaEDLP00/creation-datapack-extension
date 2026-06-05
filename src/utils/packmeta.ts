import { getExpectedPackFormat, tupleGte } from './packFormat.js'

/**
 * Generate a pack.mcmeta object based on the Minecraft version.
 * Supports legacy format (pack_format) and new >=1.21.9 format (min_format/max_format).
 *
 * @param {string} mcVersion Minecraft version string
 * @param {number} [packFormatOverride] optional manual override
 * @returns {Record<string, unknown>} pack.mcmeta object
 */
export function getPackMcmeta(mcVersion: string, packFormatOverride?: number): Record<string, unknown> {
  // Auto-detect pack_format
  const detectedPackFormat = getExpectedPackFormat(mcVersion)
  const packFormat = packFormatOverride ?? detectedPackFormat

  if (!packFormat) {
    throw new Error(
      `Unable to determine pack_format for version "${mcVersion}".`
    )
  }

  // NEW SYSTEM: 1.21.9+ uses min_format + max_format arrays
  const isNewFormat = tupleGte(mcVersion, '1.21.9')

  // v1.21.9 → pack_format = 88, represented as [88, 0]
  if (isNewFormat) {
    return {
      pack: {
        min_format: [packFormat, 0],
        max_format: [packFormat, 0],
      },
    }
  }

  // LEGACY SYSTEM (<1.21.9): simple pack_format
  return {
    pack: {
      pack_format: packFormat,
    },
  }
}
