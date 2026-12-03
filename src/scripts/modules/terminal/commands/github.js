// Comando projects: sincronização de projetos com o GitHub.
import { isProMode } from '../features/mode.js';
import { fetchRecentGitHubRepositories } from '../../services/github.js';
import { renderGitHubProjectsView } from '../features/projects.js';
import { isCurrentView } from '../../core/router.js';
import {
    appendTerminalMessage,
    appendErrorMessage,
    appendSuccessMessage
} from './output.js';

let latestRequest = 0;

export async function loadProjectsFromGitHub(
    terminalOutput,
    syncVirtualPath,
    navigateToView
) {
    const request = ++latestRequest;
    syncVirtualPath('/root/projects');
    const navigation = navigateToView('projects');
    appendTerminalMessage(terminalOutput, '<div class="sys-msg">Sincronizando com a API do GitHub...</div>');

    try {
        const { repositories, source } = await fetchRecentGitHubRepositories(6);

        if (request !== latestRequest || !isCurrentView('projects', navigation)) return;
        renderGitHubProjectsView(repositories);

        if (source === 'pinned') {
            if (isProMode()) {
                appendSuccessMessage(terminalOutput, `Sincronização concluída (${repositories.length} repositórios fixados).`);
            } else {
                appendSuccessMessage(terminalOutput, `Projetos atualizados com ${repositories.length} repositórios fixados.`);
            }
        } else {
            if (isProMode()) {
                appendSuccessMessage(terminalOutput, `Sincronização concluída (${repositories.length} repositórios recentes).`);
            } else {
                appendSuccessMessage(terminalOutput, `Projetos atualizados com ${repositories.length} repositórios.`);
            }
        }
    } catch (error) {
        if (request !== latestRequest || !isCurrentView('projects', navigation)) return;
        if (isProMode()) {
            appendErrorMessage(terminalOutput, `Falha ao carregar API do GitHub: ${error.message}`);
        } else {
            appendErrorMessage(terminalOutput, 'Não consegui atualizar do GitHub agora.');
        }
        appendTerminalMessage(terminalOutput, '<div class="sys-msg">Exibindo projetos selecionados sem atualização do GitHub.</div>');
    }
}
