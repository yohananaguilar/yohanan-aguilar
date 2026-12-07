// Dispatcher principal dos comandos de terminal.
import {
    terminalOutput,
    terminalOnLeft,
    toggleTerminalPosition
} from '../../core/state.js';
import { views } from '../../core/views.js';
import { navigateToView } from '../../core/router.js';
import {
    initTerminalFileSystem,
    listDirectory,
    changeDirectory,
    readVirtualFile,
    printWorkingDirectory,
    syncVirtualPath
} from '../features/filesystem.js';
import { applyTheme, getCurrentTheme, listThemes } from '../features/theme.js';
import { isProMode } from '../features/mode.js';
import {
    showHelp,
    handleModeCommand,
    getAutocompleteCommands as getModeAwareAutocompleteCommands
} from './help.js';
import {
    appendTerminalMessage,
    appendErrorMessage,
    appendSuccessMessage,
    escapeHtml,
    showSecret
} from './output.js';
import { loadProjectsFromGitHub } from './github.js';

export const terminalCommandCatalog = [
    'help',
    'ls',
    'cd',
    'cat',
    'pwd',
    'theme',
    'mode',
    'whoami',
    'about',
    'projects',
    'contact',
    'swap-terminal',
    'secret',
    'clear'
];

// Aliases resolvidos antes do dispatch; whoami abre a mesma seção que about.
const commandAliases = {
    whoami: 'about'
};

initTerminalFileSystem();

export function getAutocompleteCommands() {
    return getModeAwareAutocompleteCommands(terminalCommandCatalog, views);
}

function handleThemeCommand(themeArg) {
    if (!themeArg || themeArg === 'list') {
        appendTerminalMessage(
            terminalOutput,
            `<div class="sys-msg">Temas disponíveis: ${listThemes().join(', ')}</div>`
        );
        appendTerminalMessage(
            terminalOutput,
            `<div class="sys-msg">Tema atual: <span class="highlight">${getCurrentTheme()}</span></div>`
        );
        return;
    }

    const applied = applyTheme(themeArg);
    if (!applied) {
        appendErrorMessage(
            terminalOutput,
            `theme: ${themeArg}: tema inválido. Use <span class="highlight">theme list</span>.`
        );
        return;
    }

    appendSuccessMessage(terminalOutput, `Tema <b>${themeArg}</b> aplicado com sucesso.`);
}

// Abre uma seção mantendo o diretório virtual em sincronia; usado por comandos, atalhos e pela URL.
export async function openSection(viewKey) {
    if (viewKey === 'projects') {
        await loadProjectsFromGitHub(terminalOutput, syncVirtualPath, navigateToView);
        return;
    }

    syncVirtualPath(`/root/${viewKey}`);
    navigateToView(viewKey);
}

export async function processCommand(rawCommand) {
    const command = rawCommand.trim();
    const safeCommand = escapeHtml(command);

    appendTerminalMessage(
        terminalOutput,
        `<div class="cmd-entry"><span class="prompt">$&gt;</span> ${safeCommand}</div>`
    );

    const [commandName, ...rawArguments] = command.split(/\s+/);
    const normalizedCommand = commandAliases[commandName.toLowerCase()] ?? commandName.toLowerCase();
    const commandArgument = rawArguments.join(' ').trim();

    if (normalizedCommand === 'help') {
        showHelp(terminalOutput);
    }
    else if (normalizedCommand === 'ls') {
        const result = listDirectory();
        if (!result.ok) {
            appendErrorMessage(terminalOutput, result.message);
        } else {
            appendTerminalMessage(terminalOutput, result.message);
        }
    }
    else if (normalizedCommand === 'cd') {
        const result = changeDirectory(commandArgument || '/root');
        if (!result.ok) {
            appendErrorMessage(terminalOutput, result.message);
        } else {
            appendSuccessMessage(terminalOutput, result.message);
        }
    }
    else if (normalizedCommand === 'cat') {
        const result = readVirtualFile(commandArgument);
        if (!result.ok) {
            appendErrorMessage(terminalOutput, result.message);
        } else {
            appendTerminalMessage(terminalOutput, result.message);
        }
    }
    else if (normalizedCommand === 'pwd') {
        appendTerminalMessage(terminalOutput, `<div class="sys-msg">${printWorkingDirectory()}</div>`);
    }
    else if (normalizedCommand === 'theme') {
        handleThemeCommand(commandArgument.toLowerCase());
    }
    else if (normalizedCommand === 'mode') {
        handleModeCommand(terminalOutput, commandArgument);
    }
    else if (normalizedCommand === 'projects') {
        await openSection('projects');
    }
    else if (normalizedCommand === 'swap-terminal') {
        toggleTerminalPosition();
        const side = terminalOnLeft ? 'esquerdo' : 'direito';
        appendSuccessMessage(terminalOutput, `Terminal movido para o lado ${side}.`);
    }
    else if (normalizedCommand === 'secret') {
        showSecret(terminalOutput);
    }
    else if (views[normalizedCommand]) {
        appendSuccessMessage(terminalOutput, `Carregando seção ${normalizedCommand}...`);
        await openSection(normalizedCommand);
    }
    else if (normalizedCommand === 'clear') {
        terminalOutput.innerHTML = '';
    }
    else if (normalizedCommand !== '') {
        if (isProMode()) {
            appendErrorMessage(
                terminalOutput,
                `bash: ${escapeHtml(normalizedCommand)}: comando não encontrado. Use <span class="highlight">help</span> para ver as opções.`
            );
        } else {
            appendErrorMessage(
                terminalOutput,
                `Comando inválido. Digite <span class="highlight">help</span>.`
            );
        }
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
