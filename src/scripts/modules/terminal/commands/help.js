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
    appendSuccessMessage,
    escapeHtml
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

// Fonte única dos detalhes por comando; "pro" também define o bloqueio no modo basic. Usage já vem escapado.
const commandDetails = {
    help: { usage: 'help [comando]', description: 'Lista os comandos ou detalha um deles.' },
    home: { usage: 'home', description: 'Volta para a tela inicial.' },
    whoami: { usage: 'whoami', description: 'Mostra o perfil resumido.' },
    about: { usage: 'about', description: 'Perfil profissional e foco técnico (alias: /sobre).' },
    stack: { usage: 'stack', description: 'Tecnologias e ferramentas.' },
    contact: { usage: 'contact', description: 'Canais de contato (alias: /contato).' },
    projects: { usage: 'projects', description: 'Carrega projetos do GitHub (alias: /projetos).' },
    ghuser: { usage: 'ghuser &lt;usuario&gt;', description: 'Define o usuário do GitHub.' },
    ghpins: { usage: 'ghpins repo1,repo2 | ghpins clear', description: 'Define ou limpa os repositórios fixados.' },
    theme: { usage: 'theme [list|green|dracula|retro]', description: 'Lista ou troca o tema.' },
    mode: { usage: 'mode [list|basic|pro]', description: 'Alterna o nível de comandos.' },
    clear: { usage: 'clear', description: 'Limpa o terminal (atalho: Ctrl+L).' },
    ls: { usage: 'ls', description: 'Lista o diretório virtual atual.', pro: true },
    cd: { usage: 'cd &lt;dir&gt;', description: 'Navega entre diretórios (ex.: cd docs).', pro: true },
    cat: { usage: 'cat &lt;arquivo&gt;', description: 'Lê um arquivo (ex.: cat docs/about.txt).', pro: true },
    pwd: { usage: 'pwd', description: 'Mostra o caminho atual.', pro: true },
    'swap-terminal': { usage: 'swap-terminal', description: 'Inverte a posição do terminal.', pro: true },
    hackmode: { usage: 'hackmode', description: 'Liga/desliga o modo hacker visual.', pro: true },
    matrix: { usage: 'matrix', description: 'Liga/desliga a chuva Matrix.', pro: true },
    secret: { usage: 'secret', description: 'Exibe a mensagem oculta.', pro: true }
};

export function isProOnlyCommand(name) {
    // hasOwn evita casar com chaves herdadas (ex.: "constructor").
    return Object.hasOwn(commandDetails, name) && commandDetails[name].pro === true;
}

export function getAutocompleteCommands(baseCommands, views) {
    const isBasic = !isProMode();
    // O modo basic reduz superfície de comandos para onboarding mais simples.
    const base = isBasic ? basicModeCommands : baseCommands;
    const viewCommands = isBasic
        ? Object.keys(views).filter(viewName => basicModeViewCommands.includes(viewName))
        : Object.keys(views);

    return Array.from(new Set([...base, ...viewCommands])).sort();
}

function showCommandHelp(terminalOutput, topic) {
    if (!Object.hasOwn(commandDetails, topic)) {
        appendErrorMessage(terminalOutput, `help: ${escapeHtml(topic)}: comando desconhecido. Use <span class="highlight">help</span>.`);
        return;
    }

    const details = commandDetails[topic];
    if (details.pro && !isProMode()) {
        appendErrorMessage(terminalOutput, `<span class="highlight">${topic}</span> está disponível apenas no modo pro. Use <span class="highlight">mode pro</span>.`);
        return;
    }

    appendTerminalMessage(terminalOutput, `<div class="cmd-success"><b>${details.usage}</b><br>${details.description}</div>`);
}

export function showHelp(terminalOutput, topic = '') {
    if (topic.trim()) {
        showCommandHelp(terminalOutput, topic.trim().toLowerCase());
        return;
    }

    const mode = getTerminalMode();

    if (!isProMode()) {
        appendTerminalMessage(terminalOutput, `
            <div class="cmd-success">
                <b>> Comandos disponíveis (modo básico):</b><br>
                <b>home/whoami/about/stack/contact</b> - Navegação rápida do portfólio<br>
                <b>projects</b>                  - Carrega projetos do GitHub<br>
                <b>help &lt;comando&gt;</b>              - Detalha um comando<br>
                <b>ghuser &lt;usuario&gt;</b>            - Define usuário do GitHub<br>
                <b>ghpins &lt;repos&gt;</b>             - Define lista de repositórios fixados<br>
                <b>theme &lt;nome&gt;</b>              - Troca tema (green/dracula/retro)<br>
                <b>mode pro</b>                  - Ativa comandos avançados<br>
                <b>clear</b>                     - Limpa o terminal
            </div>
        `);
        appendTerminalMessage(terminalOutput, `<div class="sys-msg">Modo atual: <span class="highlight">${mode}</span></div>`);
        appendTerminalMessage(terminalOutput, '<div class="sys-msg">Dica: <span class="highlight">Tab</span> lista comandos e <span class="highlight">Ctrl+L</span> limpa a tela.</div>');
        return;
    }

    appendTerminalMessage(terminalOutput, `
        <div class="cmd-success">
            <b>> Comandos disponíveis (modo pro):</b><br>
            <b>home/whoami/about/stack/contact</b> - Navegação rápida do portfólio<br>
            <b>projects</b>                  - Carrega projetos do GitHub<br>
            <b>help &lt;comando&gt;</b>              - Detalha um comando<br>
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
    appendTerminalMessage(terminalOutput, '<div class="sys-msg">Dica: <span class="highlight">Tab</span> lista comandos e <span class="highlight">Ctrl+L</span> limpa a tela.</div>');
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
        appendErrorMessage(terminalOutput, `mode: ${escapeHtml(normalizedMode)}: modo inválido. Use <span class="highlight">mode list</span>.`);
        return;
    }

    appendSuccessMessage(terminalOutput, `Modo alterado para <b>${normalizedMode}</b>.`);
}
