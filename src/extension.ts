// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { WebSocket } from 'ws';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "bolty-extention" is now active!');


	const ws = new WebSocket('ws://localhost:8082');

	ws.onerror = (error) => {
		console.error('WebSocket error:', error);
	}


	ws.onmessage = (event) => {
		console.log('Received message from WebSocket:', event.data);
		vscode.window.showInformationMessage(`Received message: ${event.data}`);


		vscode.window.showInformationMessage('Hello World from bolty-extention!');
		vscode.commands.executeCommand('workbench.action.terminal.new'); // Open a new terminal
		vscode.commands.executeCommand('workbench.action.terminal.sendSequence', { text: 'npm run build' });	
		//press enter to run the command
		vscode.commands.executeCommand('workbench.action.terminal.sendSequence', { text: '\u000D' });
	}

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('bolty-extention.helloWorld', () => {
		// The code you place here will be executed every time your command is executed
		// Display a message box to the user
		vscode.window.showInformationMessage('Hello World from bolty-extention!');
		vscode.commands.executeCommand('workbench.action.terminal.new'); // Open a new terminal
		vscode.commands.executeCommand('workbench.action.terminal.sendSequence', { text: 'npm run build' });	
		//press enter to run the command
		vscode.commands.executeCommand('workbench.action.terminal.sendSequence', { text: '\u000D' }); // \u000D is the Enter key 	
	});


	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
