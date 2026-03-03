// Comandos GitHub: usuário, fixados e sincronização de projetos.
import { isProMode } from '../features/mode.js';
import {
    fetchRecentGitHubRepositories,
    getGitHubUsername,
    setGitHubUsername,
    getPinnedRepositories,
    setPinnedRepositories
} from '../../services/github.js';
import { renderGitHubProjectsView } from '../features/projects.js';
import {
    appendTerminalMessage,
    appendErrorMessage,
    appendSuccessMessage
} from './output.js';

export function handleGitHubUserCommand(terminalOutput, userArg) {
    const normalized = userArg.trim();

    if (!normalized) {
        appendTerminalMessage(terminalOutput, `<div class="sys-msg">Usuário atual do GitHub: <span class="highlight">${getGitHubUsername()}</span></div>`);
        appendTerminalMessage(terminalOutput, '<div class="sys-msg">Para alterar: <span class="highlight">ghuser &lt;usuario&gt;</span></div>');
        return;
    }

    const saved = setGitHubUsername(normalized);
    if (!saved) {
        appendErrorMessage(terminalOutput, 'ghuser: usuário inválido. Use apenas letras, números e hífen.');
        return;
    }

    appendSuccessMessage(terminalOutput, `Usuário do GitHub alterado para <b>${normalized}</b>.`);
}

export function handleGitHubPinnedCommand(terminalOutput, rawArg) {
    const argument = rawArg.trim();

    if (!argument) {
        const current = getPinnedRepositories();
        if (current.length === 0) {
            appendTerminalMessage(terminalOutput, '<div class="sys-msg">Nenhum repositório fixado configurado (fallback de recentes).</div>');
        } else {
            appendTerminalMessage(terminalOutput, `<div class="sys-msg">Repositórios fixados atuais: <span class="highlight">${current.join(', ')}</span></div>`);
        }
        appendTerminalMessage(terminalOutput, '<div class="sys-msg">Para definir: <span class="highlight">ghpins repo1,repo2,repo3</span></div>');
        appendTerminalMessage(terminalOutput, '<div class="sys-msg">Para limpar: <span class="highlight">ghpins clear</span></div>');
        return;
    }

    if (argument.toLowerCase() === 'clear') {
        setPinnedRepositories([]);
        appendSuccessMessage(terminalOutput, 'Lista de repositórios fixados limpa. O comando projects usará fallback de recentes.');
        return;
    }

    const repositories = argument
        .split(',')
        .map(item => item.trim())
        .filter(Boolean);

    const saved = setPinnedRepositories(repositories);
    if (!saved) {
        appendErrorMessage(terminalOutput, 'ghpins: formato inválido. Exemplo: ghpins repo1,repo2');
        return;
    }

    appendSuccessMessage(terminalOutput, `Repositórios fixados atualizados: <b>${repositories.join(', ')}</b>.`);
}

export async function loadProjectsFromGitHub(
    terminalOutput,
    syncVirtualPath,
    navigateToView
) {
    appendTerminalMessage(terminalOutput, '<div class="sys-msg">Sincronizando com a API do GitHub...</div>');

    try {
        const { username, repositories, source } = await fetchRecentGitHubRepositories(6);

        syncVirtualPath('/root/projects');
        renderGitHubProjectsView(repositories, username);

        if (source === 'pinned') {
            if (isProMode()) {
                appendSuccessMessage(terminalOutput, `Sincronização concluída para <b>${username}</b> (${repositories.length} repositórios fixados).`);
            } else {
                appendSuccessMessage(terminalOutput, `Projetos atualizados com ${repositories.length} repositórios fixados.`);
            }
        } else {
            if (isProMode()) {
                appendSuccessMessage(terminalOutput, `Sincronização concluída para <b>${username}</b> (${repositories.length} repositórios recentes).`);
                appendTerminalMessage(terminalOutput, '<div class="sys-msg">Dica: use <span class="highlight">ghpins</span> para definir somente fixados.</div>');
            } else {
                appendSuccessMessage(terminalOutput, `Projetos atualizados com ${repositories.length} repositórios.`);
            }
        }
    } catch (error) {
        if (isProMode()) {
            appendErrorMessage(terminalOutput, `Falha ao carregar API do GitHub: ${error.message}`);
        } else {
            appendErrorMessage(terminalOutput, 'Não consegui atualizar do GitHub agora.');
        }
        appendTerminalMessage(terminalOutput, '<div class="sys-msg">Carregando visão local (fallback)...</div>');
        navigateToView('projects');
    }
}
