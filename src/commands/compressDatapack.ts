import fs from 'fs'
import archiver from 'archiver'
import { workspace } from 'vscode'

export async function compressDatapack() {
  // Aquí va la lógica para crear el zip del datapack
  // 1. obtener el nombre de la carpeta del datapack para el nombre del zip
  // 2. agregar la carpeta data y archivo pack.mcmeta al zip
  // 3. usar fs y archiver para crear el zip
  // 4. guardar el zip en la ubicación que elija el usuario o en su defecto el workspace actual
  // 5. mostrar un mensaje de éxito o error al usuario
  // Nota: esto es solo un esquema, la implementación real debe manejar errores y casos especiales
  const directoryUri = workspace.workspaceFolders?.[0].uri
  if (!directoryUri) {
    throw new Error('No workspace folder found')
  }
  const datapackName = directoryUri.path.split('/').pop() || 'datapack'
  const zipPath = `${directoryUri.fsPath}/${datapackName}.zip`
  const output = fs.createWriteStream(zipPath)
  const archive = archiver('zip', {
    zlib: { level: 9 }
  })
  output.on('close', () => {
    console.log(`Datapack compressed: ${zipPath} (${archive.pointer()} total bytes)`)
  })
  archive.on('error', (err) => {
    throw err
  })
  archive.pipe(output)
  archive.directory(directoryUri.fsPath, false)
  await archive.finalize()
}
