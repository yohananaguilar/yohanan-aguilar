// Registro e dispatcher dos comandos do terminal.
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
    syncVirtualPath,
    listPathCompletions
} from '../features/filesystem.js';
import { applyTheme, getCurrentTheme, listThemes } from '../features/theme.js';
import { isProMode, listTerminalModes } from '../features/mode.js';
import { showHelp, handleModeCommand } from './help.js';
import {
    appendTerminalMessage,
    appendErrorMessage,
    appendSuccessMessage,
    escapeHtml,
    showSecret
} from './output.js';
import { loadProjectsFromGitHub } from './github.js';

initTerminalFileSystem();

// Abre uma seção mantendo o diretório virtual em sincronia; usado por comandos, atalhos e pela URL.
export async function openSection(viewKey) {
    if (viewKey === 'projects') {
        await loadProjectsFromGitHub(terminalOutput, syncVirtualPath, navigateToView);
        return;
    }

    syncVirtualPath(`/root/${viewKey}`);
    navigateToView(viewKey);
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

    appendSuccessMessage(terminalOutput, `Tema <b>${escapeHtml(themeArg)}</b> aplicado com sucesso.`);
}

function appendResult(result, { successClass = false } = {}) {
    if (!result.ok) {
        appendErrorMessage(terminalOutput, result.message);
    } else if (successClass) {
        appendSuccessMessage(terminalOutput, result.message);
    } else {
        appendTerminalMessage(terminalOutput, result.message);
    }
}

const sectionDescriptions = {
    home: 'Abre a página inicial',
    about: 'Sobre mim, formação e tecnologias',
    projects: 'Lista os projetos (atualiza dados pelo GitHub)',
    contact: 'E-mail e redes'
};

const sectionCommands = Object.keys(views).map(viewKey => ({
    name: viewKey,
    aliases: viewKey === 'about' ? ['whoami'] : [],
    description: sectionDescriptions[viewKey] ?? `Abre a seção ${viewKey}`,
    basic: true,
    run: async () => {
        if (viewKey !== 'projects') {
            appendSuccessMessage(terminalOutput, `Carregando seção ${viewKey}...`);
        }
        await openSection(viewKey);
    }
}));

// Fonte única de comandos: execução, ajuda e autocomplete leem desta lista.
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
        description: 'Alterna o nível de comandos',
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
        run: () => { terminalOutput.innerHTML = ''; }
    }
];

const commandLookup = new Map(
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

export async function processCommand(rawCommand) {
    const command = rawCommand.trim();

    appendTerminalMessage(
        terminalOutput,
        `<div class="cmd-entry"><span class="prompt">$&gt;</span> ${escapeHtml(command)}</div>`
    );

    const [commandName, ...rawArguments] = command.split(/\s+/);
    const name = commandName.toLowerCase();
    const argument = rawArguments.join(' ').trim();
    const entry = commandLookup.get(name);

    if (entry) {
        await entry.run(argument, name);
    } else if (name !== '') {
        if (isProMode()) {
            appendErrorMessage(
                terminalOutput,
                `bash: ${escapeHtml(name)}: comando não encontrado. Use <span class="highlight">help</span> para ver as opções.`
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
