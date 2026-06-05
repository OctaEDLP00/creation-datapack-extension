import { workspace, window, Uri } from 'vscode'

/**
 * Types expected in the Mojang / piston manifest snippet
 */
export type VersionEntry = {
  id: string;
  type: string;
  url?: string;
  time?: string;
  releaseTime?: string;
}

export type VersionsManifest = {
  versions: Array<VersionEntry>
}

/**
 * Parse manifest JSON from a string and return the object.
 * Throws on invalid JSON or missing `versions`.
 */
export function parseManifestFromString(jsonText: string): VersionsManifest {
  const obj = JSON.parse(jsonText)
  if (!obj || !Array.isArray(obj.versions)) {
    throw new Error('Invalid manifest: missing "versions" array')
  }
  return obj as VersionsManifest
}

/**
 * Read a manifest file from the workspace (first workspace folder if not provided).
 * Returns parsed manifest or throws.
 */
export async function parseManifestFromWorkspaceFile(filePath: string): Promise<VersionsManifest> {
  const folders = workspace.workspaceFolders
  if (!folders || folders.length === 0) throw new Error('Open a workspace folder first.')
  const base = folders[0].uri
  const manifestUri = Uri.joinPath(base, filePath)
  const bytes = await workspace.fs.readFile(manifestUri)
  const text = new TextDecoder('utf-8').decode(bytes)
  return parseManifestFromString(text)
}

/**
 * Return version ids (strings) sorted semantically-ish: releases first newest -> older,
 * then snapshots. Sorting is basic: by releaseTime/time if present, else by lexical.
 */
export function extractSortedVersionIds(manifest: VersionsManifest): Array<string> {
  const arr = [...manifest.versions]
  arr.sort((a, b) => {
    const ta = a.releaseTime ?? a.time ?? ''
    const tb = b.releaseTime ?? b.time ?? ''
    if (ta && tb) return tb.localeCompare(ta) // newest first
    if (ta) return -1
    if (tb) return 1
    return b.id.localeCompare(a.id)
  })

  // put releases first, then snapshots (preserve sorted order within each group)
  const releases = arr.filter(x => x.type === 'release').map(x => x.id)
  const snapshots = arr.filter(x => x.type !== 'release').map(x => x.id)
  return [...releases, ...snapshots]
}

/**
 * Show QuickPick populated with manifest version ids. If manifest is empty -> undefined.
 *
 * Optionally preselect a default (string).
 */
export async function pickVersionFromManifest(manifest: VersionsManifest, placeholder = 'Pick Minecraft version', _defaultId?: string): Promise<string | undefined> {
  const items = extractSortedVersionIds(manifest)
  if (items.length === 0) return undefined
  const pick = await window.showQuickPick(items, {
    placeHolder: placeholder,
    matchOnDescription: false,
    canPickMany: false
  })
  return pick ?? undefined
}
