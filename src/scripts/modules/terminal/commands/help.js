// Mensagens de ajuda e controle de modo do terminal.
import {
    getTerminalMode,
    setTerminalMode,
    listTerminalModes,
    isProMode
} from '../features/mode.js';
import {
    appendTerminalMessage,
    appendErrorMessage,
    appendSuccessMessage
} from './output.js';

const basicModeCommands = [
    'help',
    'whoami',
    'about',
    'stack',
    'projects',
    'contact',
    'theme',
    'ghuser',
    'ghpins',
    'mode',
    'clear'
];

const basicModeViewCommands = ['home', 'whoami', 'about', 'stack', 'projects', 'contact'];

export function getAutocompleteCommands(baseCommands, views) {
    const isBasic = !isProMode();
    // O modo basic reduz superfície de comandos para onboarding mais simples.
    const base = isBasic ? basicModeCommands : baseCommands;
    const viewCommands = isBasic
        ? Object.keys(views).filter(viewName => basicModeViewCommands.includes(viewName))
        : Object.keys(views);

    return Array.from(new Set([...base, ...viewCommands])).sort();
}

export function showHelp(terminalOutput) {
    const mode = getTerminalMode();

    if (!isProMode()) {
        appendTerminalMessage(terminalOutput, `
            <div class="cmd-success">
                <b>> Comandos disponíveis (modo básico):</b><br>
                <b>whoami/about/stack/contact</b> - Navegação rápida do portfólio<br>
                <b>projects</b>                  - Carrega projetos do GitHub<br>
                <b>ghuser &lt;usuario&gt;</b>            - Define usuário do GitHub<br>
                <b>ghpins &lt;repos&gt;</b>             - Define lista de repositórios fixados<br>
                <b>theme &lt;nome&gt;</b>              - Troca tema (green/dracula/retro)<br>
                <b>mode pro</b>                  - Ativa comandos avançados<br>
                <b>clear</b>                     - Limpa o terminal
            </div>
        `);
        appendTerminalMessage(terminalOutput, `<div class="sys-msg">Modo atual: <span class="highlight">${mode}</span></div>`);
        return;
    }

    appendTerminalMessage(terminalOutput, `
        <div class="cmd-success">
            <b>> Comandos disponíveis (modo pro):</b><br>
            <b>whoami/about/stack/contact</b> - Navegação rápida do portfólio<br>
            <b>projects</b>                  - Carrega projetos do GitHub<br>
            <b>ls</b>                        - Lista arquivos e diretórios do terminal virtual<br>
            <b>cd &lt;dir&gt;</b>                 - Navega entre diretórios (ex.: cd docs)<br>
            <b>cat &lt;arquivo&gt;</b>             - Lê arquivo de texto (ex.: cat docs/about.txt)<br>
            <b>pwd</b>                       - Mostra caminho atual<br>
            <b>ghuser &lt;usuario&gt;</b>            - Define usuário do GitHub<br>
            <b>ghpins &lt;repos&gt;</b>             - Define lista de repositórios fixados<br>
            <b>theme &lt;nome&gt;</b>              - Troca tema (green/dracula/retro)<br>
            <b>mode basic|pro</b>            - Alterna o nível de comandos<br>
            <b>swap-terminal</b>             - Inverte posição do terminal esquerda/direita<br>
            <b>hackmode</b>                  - Ativa o modo hacker visual<br>
            <b>matrix</b>                    - Liga/desliga chuva Matrix no fundo<br>
            <b>secret</b>                    - Exibe mensagem oculta<br>
            <b>clear</b>                     - Limpa o terminal
        </div>
    `);
    appendTerminalMessage(terminalOutput, `<div class="sys-msg">Modo atual: <span class="highlight">${mode}</span></div>`);
}

export function handleModeCommand(terminalOutput, modeArg) {
    const normalizedMode = modeArg.toLowerCase();

    if (!normalizedMode || normalizedMode === 'list') {
        appendTerminalMessage(terminalOutput, `<div class="sys-msg">Modos disponíveis: ${listTerminalModes().join(', ')}</div>`);
        appendTerminalMessage(terminalOutput, `<div class="sys-msg">Modo atual: <span class="highlight">${getTerminalMode()}</span></div>`);
        return;
    }

    const updated = setTerminalMode(normalizedMode);
    if (!updated) {
        appendErrorMessage(terminalOutput, `mode: ${normalizedMode}: modo inválido. Use <span class="highlight">mode list</span>.`);
        return;
    }

    appendSuccessMessage(terminalOutput, `Modo alterado para <b>${normalizedMode}</b>.`);
}
