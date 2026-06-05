import { workspace, Uri } from 'vscode'

/**
 * Ensure a directory exists (creates parents).
 * @param {import('vscode').Uri} uri workspace Uri of the folder to ensure
 * @returns {Promise<void>}
 */
export async function ensureDir(uri: Uri): Promise<void> {
  try {
    await workspace.fs.createDirectory(uri)
  } catch (e) {
    // createDirectory no falla si ya existe, pero capturamos por si algo raro pasa
    throw e
  }
}

/**
 * Write UTF-8 text file, creating parent dirs if needed.
 * @param {import('vscode').Uri} uri file Uri
 * @param {string} content text content
 * @returns {Promise<void>}
 */
export async function writeTextFile(uri: Uri, content: string): Promise<void> {
  const enc = new TextEncoder()
  await workspace.fs.writeFile(uri, enc.encode(content))
}

/**
 * Write JSON prettified to disk.
 * @param {import('vscode').Uri} uri file Uri
 * @param {unknown} obj object to write
 * @returns {Promise<void>}
 */
export async function writeJSON(uri: Uri, obj: unknown): Promise<void> {
  await writeTextFile(uri, JSON.stringify(obj, null, 2))
}

/**
 * Copy file content from extension template -> destination
 * @param {import('vscode').Uri} srcUri source Uri
 * @param {import('vscode').Uri} destUri dest Uri
 * @return {Promise<void>}
 */
export async function copyFile(srcUri: Uri, destUri: Uri): Promise<void> {
  const data = await workspace.fs.readFile(srcUri)
  await workspace.fs.writeFile(destUri, data)
}

/**
 * Join path segments safely using Uri.joinPath.
 * @param {import('vscode').Uri} base base Uri
 * @param {Array<string>} segments path segments
 * @returns {import('vscode').Uri}
 */
export function joinPath(base: Uri, ...segments: Array<string>): Uri {
  return Uri.joinPath(base, ...segments)
}
