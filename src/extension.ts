import { ExtensionContext } from 'vscode'
import { COMMANDS } from './commands/index.js'
import { createCommand } from './utils/index'

export function activate({ subscriptions }: ExtensionContext) {
  for (const { command, callback } of COMMANDS) {
    const disposable = createCommand(command, callback)
    subscriptions.push(disposable)
  }
}

export function deactivate() {}
