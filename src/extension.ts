import * as vscode from 'vscode';

import { sortImports } from './utils/sortImports';

export function activate(context: vscode.ExtensionContext) {
  vscode.commands.registerCommand('customImportSort.sortImports', () => {
    try {
      const editor = vscode.window.activeTextEditor;
      if (editor) {
        const document = editor.document;
        const fileName = document.fileName;
        const extension = fileName.substring(fileName.lastIndexOf('.') + 1);
        if (/^[jt]sx?$/.test(extension)) {
          const text = document.getText();
          if (text.includes('/* customImportSort:ignore */')) {
            return;
          }

          const sortedText = sortImports(text);
          if (!sortedText) {
            return;
          }
          
          if (text !== sortedText) {
            editor.edit((editBuilder) => {
              editBuilder.replace(
                new vscode.Range(
                  new vscode.Position(0, 0),
                  new vscode.Position(document.lineCount, 0),
                ),
                sortedText,
              );
            });
          }
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        vscode.window.showErrorMessage(error.message);
      }
    }
  });

  // run customImportSort.sortImports on save if enabled
  context.subscriptions.push(
    vscode.workspace.onWillSaveTextDocument(() => {
      const config = vscode.workspace.getConfiguration('customImportSort');

      if (config.get('sortOnSave')) {
        vscode.commands.executeCommand('customImportSort.sortImports');
      }

      if (config.sortOnSavePreservingComments) {
        vscode.commands.executeCommand(
          'customImportSort.sortImportsPreservingComments',
        );
      }
    }),
  );
}

export function deactivate() {
  // nothing to do
}
