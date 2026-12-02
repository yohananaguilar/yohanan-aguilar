// Comando projects: sincronização de projetos com o GitHub.
import { isProMode } from '../features/mode.js';
import { fetchRecentGitHubRepositories } from '../../services/github.js';
import { renderGitHubProjectsView } from '../features/projects.js';
import {
    appendTerminalMessage,
    appendErrorMessage,
    appendSuccessMessage
} from './output.js';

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
