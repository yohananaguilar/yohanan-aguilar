// Registro de comandos: fonte única para execução, ajuda e autocomplete.
import { terminalOutput, terminalOnLeft, toggleTerminalPosition } from '../../core/state.js';
import {
    listDirectory,
    changeDirectory,
    readVirtualFile,
    printWorkingDirectory,
    listPathCompletions
} from '../features/filesystem.js';
import { listThemes } from '../features/theme.js';
import { isProMode, listTerminalModes } from '../features/mode.js';
import { showHelp, handleModeCommand } from './help.js';
import { handleThemeCommand } from './theme.js';
import { sectionCommands } from './sections.js';
import { appendTerminalMessage, appendErrorMessage, appendSuccessMessage, showSecret } from './output.js';

function appendResult(result, { successClass = false } = {}) {
    if (!result.ok) {
        appendErrorMessage(terminalOutput, result.message);
    } else if (successClass) {
        appendSuccessMessage(terminalOutput, result.message);
    } else {
        appendTerminalMessage(terminalOutput, result.message);
    }
}

// `basic: true` marca os comandos listados no modo básico; os demais aparecem só no modo pro.
// `completions(prefixo)` (opcional) devolve sugestões de argumento para o autocomplete.
const commandRegistry = [
    {
        name: 'help',
        description: 'Lista os comandos disponíveis',
        basic: true,
        run: () => showHelp(terminalOutput, listCommands())
    },
    ...sectionCommands,
    {
        name: 'ls',
        description: 'Lista arquivos e diretórios do terminal virtual',
        run: () => appendResult(listDirectory())
    },
    {
        name: 'cd',
        usage: 'cd <dir>',
        description: 'Navega entre diretórios (ex.: cd docs)',
        completions: prefix => listPathCompletions(prefix, { dirsOnly: true }),
        run: argument => appendResult(changeDirectory(argument || '/root'), { successClass: true })
    },
    {
        name: 'cat',
        usage: 'cat <arquivo>',
        description: 'Lê arquivo de texto (ex.: cat docs/about.txt)',
        completions: prefix => listPathCompletions(prefix),
        run: argument => appendResult(readVirtualFile(argument))
    },
    {
        name: 'pwd',
        description: 'Mostra o caminho atual',
        run: () => appendTerminalMessage(terminalOutput, `<div class="sys-msg">${printWorkingDirectory()}</div>`)
    },
    {
        name: 'theme',
        usage: 'theme <nome>',
        description: `Troca o tema (${listThemes().join('/')})`,
        basic: true,
        completions: () => [...listThemes(), 'list'],
        run: argument => handleThemeCommand(argument.toLowerCase())
    },
    {
        name: 'mode',
        usage: 'mode basic|pro',
        description: 'Define o que o help lista: basic (essenciais) ou pro (todos os comandos)',
        basic: true,
        completions: () => [...listTerminalModes(), 'list'],
        run: argument => handleModeCommand(terminalOutput, argument)
    },
    {
        name: 'swap-terminal',
        description: 'Inverte a posição do terminal (esquerda/direita)',
        run: () => {
            toggleTerminalPosition();
            const side = terminalOnLeft ? 'esquerdo' : 'direito';
            appendSuccessMessage(terminalOutput, `Terminal movido para o lado ${side}.`);
        }
    },
    {
        name: 'secret',
        description: 'Exibe uma mensagem oculta',
        run: () => showSecret(terminalOutput)
    },
    {
        name: 'clear',
        description: 'Limpa o terminal',
        basic: true,
        run: () => {
            terminalOutput.innerHTML = '';
        }
    }
];

export const commandLookup = new Map(
    commandRegistry.flatMap(command => [command.name, ...(command.aliases ?? [])].map(name => [name, command]))
);

// O modo básico reduz a superfície de comandos listados; todos continuam executáveis.
export function listCommands() {
    return commandRegistry.filter(command => command.basic || isProMode());
}

export function getAutocompleteCommands() {
    return listCommands()
        .flatMap(command => [command.name, ...(command.aliases ?? [])])
        .sort();
}

export function getArgumentCompletions(commandName, prefix) {
    const entry = commandLookup.get(commandName);
    if (!entry?.completions || !(entry.basic || isProMode())) return [];
    return entry.completions(prefix);
}
