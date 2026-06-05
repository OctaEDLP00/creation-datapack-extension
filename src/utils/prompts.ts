import { window, Uri, workspace } from 'vscode'

/**
 * Ask for an input string.
 * @param prompt prompt text
 * @param value default value
 * @returns {Promise<string | undefined>}
 */
export async function askInput(prompt: string, value?: string): Promise<string | undefined> {
  return window.showInputBox({ prompt, value })
}

/**
 * Ask for quick pick single selection.
 * @param placeHolder placeholder
 * @param items array of items
 * @returns {Promise<string | undefined>}
 */
export async function askPick(placeHolder: string, items: Array<string>): Promise<string | undefined> {
  return window.showQuickPick(items, { placeHolder })
}

/**
 * Choose a workspace folder (returns first if single).
 * @returns {Uri | undefined}
 */
export function chooseWorkspaceFolder(): Uri | undefined {
  const folders = workspace.workspaceFolders
  if (!folders || folders.length === 0) return undefined
  return folders[0].uri
}
