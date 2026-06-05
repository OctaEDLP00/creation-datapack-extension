import { Uri, } from 'vscode'
import { DATAPACK_STRUCTURE } from '../templates/structure.js'
import { ensureDir, writeTextFile, writeJSON, joinPath } from './fs.js'
import { getPackMcmeta } from './packmeta.js'

/**
 * Create a datapack at workspaceUri with name and namespace.
 * @param workspaceUri workspace root
 * @param name datapack folder name
 * @param namespace namespace used in data/...
 * @param mcVersion minecraft version string
 */
export async function createDatapack(
  workspaceUri: Uri,
  name: string,
  namespace: string,
  mcVersion: string,
  packFormatOverride?: number
) {
  const root = joinPath(workspaceUri, name)

  // create root
  await ensureDir(root)

  // create folders
  for (const f of DATAPACK_STRUCTURE.folders) {
    if (f.endsWith('pack.mcmeta')) continue
    const resolved = f.replace('{{namespace}}', namespace)
    const folderUri = joinPath(root, ...resolved.split('/'))
    await ensureDir(folderUri)
  }

  // write files
  for (const [relPath, content] of Object.entries(DATAPACK_STRUCTURE.files)) {
    const resolved = relPath.replace('{{namespace}}', namespace)
    const dest = joinPath(root, ...resolved.split('/'))
    // if it's pack.mcmeta, generate dynamic content
    if (resolved === 'pack.mcmeta' || resolved.endsWith('/pack.mcmeta')) {
      const mcmeta = getPackMcmeta(mcVersion, packFormatOverride)
      const destMeta = joinPath(root, 'pack.mcmeta')
      await writeJSON(destMeta, mcmeta)
      continue
    }

    // For files that are templates stored in extension (not in DATAPACK_STRUCTURE.files),
    // you can implement a copy from `context.extensionUri` here.
    await writeTextFile(dest, String(content))
  }

  // copy optional template files from extension/templates (if you ship them)
  // Example: if you have a 'templates/assets/icon.png' bundled:
  // const src = Uri.joinPath(context.extensionUri, 'templates', 'assets', 'icon.png')
  // const dest = joinPath(root, 'assets', 'icon.png')
  // await copyFile(src, dest)

  return root
}
