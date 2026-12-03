// Enriquece os projetos selecionados com dados públicos do GitHub.
import { navigateToView } from '../../core/router.js';
import { createProjectsView } from '../../core/views.js';

export function renderGitHubProjectsView(repositories) {
    navigateToView('projects', createProjectsView(repositories));
}
