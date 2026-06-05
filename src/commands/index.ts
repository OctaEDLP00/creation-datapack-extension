import { compressDatapack } from './compressDatapack.js'
import { createDatapack } from './createDatapack.js'
import { renameNamespace } from './renameNamespace.js'
import { addNamespace } from './addNamespace.js'
import { minifyJson } from './minifyJson.js'
import { prettifyJson } from './prettifyJson.js'
import { updateDatapack } from './updateDatapack.js'

interface CmdCreation {
  command: string
  thisArg?: any
  callback: (...args: Array<any>) => any
}

/**
 * @typedef {Object} CmdCreation
 * @property {string} command command identifier
 * @property {(...args: Array<any>) => any} callback command callback
 * @property {any} [thisArg] optional thisArg for callback
*/

/**
 * List of commands to register.
 * @satisfies {Array<CmdCreation>}
 */
export const COMMANDS = [
  {
    command: 'datapack-generator.createDatapack',
    callback: createDatapack
  },
  {
    command: 'datapack-generator.renameNamespace',
    callback: renameNamespace
  },
  {
    command: 'datapack-generator.addNamespace',
    callback: addNamespace
  },
  {
    command: 'datapack-generator.minifyJson',
    callback: minifyJson
  },
  {
    command: 'datapack-generator.prettyJson',
    callback: prettifyJson
  },
  {
    command: 'datapack-generator.updateDatapack',
    callback: updateDatapack
  },
  {
    command: 'datapack-generator.compressDatapack',
    callback: compressDatapack
  },
] as const satisfies Array<CmdCreation>
