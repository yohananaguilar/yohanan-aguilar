// Dispatcher principal dos comandos de terminal.
import {
    terminalOutput,
    terminalOnLeft,
    hackMode,
    matrixMode,
    toggleTerminalPosition,
    toggleHackMode,
    toggleMatrixMode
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
    isProOnlyCommand,
    getAutocompleteCommands as getModeAwareAutocompleteCommands
} from './help.js';
import { suggestCommand } from '../input/autocomplete.js';
import {
    appendTerminalMessage,
    appendErrorMessage,
    appendSuccessMessage,
    escapeHtml,
    showSecret
} from './output.js';
import {
    handleGitHubUserCommand,
    handleGitHubPinnedCommand,
    loadProjectsFromGitHub
} from './github.js';

export const terminalCommandCatalog = [
    'help',
    'ls',
    'cd',
    'cat',
    'pwd',
    'theme',
    'ghuser',
    'ghpins',
    'mode',
    'whoami',
    'about',
    'stack',
    'projects',
    'contact',
    'swap-terminal',
    'hackmode',
    'matrix',
    'secret',
    'clear'
];

// Os cards da home exibem /sobre, /projetos e /contato; aliases tornam o rótulo digitável.
const commandAliases = { sobre: 'about', projetos: 'projects', contato: 'contact' };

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
            `theme: ${escapeHtml(themeArg)}: tema inválido. Use <span class="highlight">theme list</span>.`
        );
        return;
    }

    appendSuccessMessage(terminalOutput, `Tema <b>${themeArg}</b> aplicado com sucesso.`);
}

export async function processCommand(rawCommand) {
    const command = rawCommand.trim();
    const safeCommand = escapeHtml(command);

    appendTerminalMessage(
        terminalOutput,
        `<div class="cmd-entry"><span class="prompt">$&gt;</span> ${safeCommand}</div>`
    );

    const [commandName, ...rawArguments] = command.split(/\s+/);
    // Remove "/" inicial e resolve aliases antes do roteamento ("/" sozinho cai no erro).
    const typedName = commandName.toLowerCase().replace(/^\/+/, '') || commandName.toLowerCase();
    const normalizedCommand = Object.hasOwn(commandAliases, typedName) ? commandAliases[typedName] : typedName;
    const commandArgument = rawArguments.join(' ').trim();

    if (isProOnlyCommand(normalizedCommand) && !isProMode()) {
        appendErrorMessage(
            terminalOutput,
            `<span class="highlight">${normalizedCommand}</span> está disponível apenas no modo pro. Use <span class="highlight">mode pro</span>.`
        );
    }
    else if (normalizedCommand === 'help') {
        showHelp(terminalOutput, commandArgument);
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
    else if (normalizedCommand === 'ghuser') {
        handleGitHubUserCommand(terminalOutput, commandArgument);
    }
    else if (normalizedCommand === 'ghpins') {
        handleGitHubPinnedCommand(terminalOutput, commandArgument);
    }
    else if (normalizedCommand === 'mode') {
        handleModeCommand(terminalOutput, commandArgument);
    }
    else if (normalizedCommand === 'projects') {
        await loadProjectsFromGitHub(terminalOutput, syncVirtualPath, navigateToView);
    }
    else if (normalizedCommand === 'swap-terminal') {
        toggleTerminalPosition();
        const side = terminalOnLeft ? 'esquerdo' : 'direito';
        appendSuccessMessage(terminalOutput, `Terminal movido para o lado ${side}.`);
    }
    else if (normalizedCommand === 'hackmode') {
        toggleHackMode();
        appendSuccessMessage(terminalOutput, `Modo hacker ${hackMode ? 'ativado' : 'desativado'}.`);
    }
    else if (normalizedCommand === 'matrix') {
        toggleMatrixMode();
        appendSuccessMessage(terminalOutput, `Efeito Matrix ${matrixMode ? 'ativado' : 'desativado'}.`);
    }
    else if (normalizedCommand === 'secret') {
        showSecret(terminalOutput);
    }
    else if (Object.hasOwn(views, normalizedCommand)) {
        syncVirtualPath(`/root/${normalizedCommand}`);
        appendSuccessMessage(terminalOutput, `Carregando seção ${normalizedCommand}...`);
        navigateToView(normalizedCommand);
    }
    else if (normalizedCommand === 'clear') {
        terminalOutput.innerHTML = '';
    }
    else if (normalizedCommand !== '') {
        const suggestion = suggestCommand(normalizedCommand, getAutocompleteCommands());
        const hint = suggestion ? ` Você quis dizer <span class="highlight">${suggestion}</span>?` : '';

        if (isProMode()) {
            appendErrorMessage(
                terminalOutput,
                `bash: ${escapeHtml(normalizedCommand)}: comando não encontrado.${hint} Use <span class="highlight">help</span> para ver as opções.`
            );
        } else {
            appendErrorMessage(
                terminalOutput,
                `Comando inválido.${hint} Digite <span class="highlight">help</span>.`
            );
        }
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
