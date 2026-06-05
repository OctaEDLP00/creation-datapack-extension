import { commands, type Disposable } from 'vscode'

/**
 * @param {string} command
 * @param {(...args: Array<any>) => any} callback
 * @param {any} [thisArg]
 * @returns {import("vscode").Disposable}
 */
export function createCommand(
  command: string,
  callback: (...args: Array<any>) => any,
  thisArg?: any
): Disposable {
  return commands.registerCommand(command, callback, thisArg)
}
