import test from 'node:test';
import assert from 'node:assert/strict';
import { createProjectsView } from '../src/scripts/modules/core/views.js';
import { projects } from '../src/scripts/modules/data/profile.js';

test('projetos locais permanecem disponíveis', () => {
    const view = createProjectsView();
    assert.match(view, /Robôs de futebol/);
    assert.match(view, /Projeto acadêmico em equipe/);
    assert.match(view, /Projeto de curso/);
    assert.match(view, /github\.com\/yohananaguilar\/soccer-robots/);
    assert.match(view, /github\.com\/jp4inbr\/LogCoach/);
    assert.match(view, /https:\/\/logcoach\.vercel\.app\//);
    assert.equal((view.match(/class="card project-card"/g) || []).length, 4);
    assert.doesNotMatch(view, /Estudos de Python/);
    assert.doesNotMatch(view, /href="#"/);
    assert.doesNotMatch(view, /WAF Autogerenciado/);
    assert.doesNotMatch(view, /Atualizado no GitHub/);
    assert.match(view, /História do Android/);
});

test('cards exibem a captura de tela apenas quando o projeto define uma imagem', () => {
    const [firstProject] = projects;
    assert.doesNotMatch(createProjectsView(), /project-image/);

    firstProject.image = 'assets/projects/logcoach.png';
    firstProject.imageAlt = 'Tela inicial do <LogCoach>';
    try {
        const view = createProjectsView();
        assert.equal((view.match(/class="project-image"/g) || []).length, 1);
        assert.match(view, /src="assets\/projects\/logcoach\.png"/);
        assert.match(view, /alt="Tela inicial do &lt;LogCoach&gt;"/);
    } finally {
        delete firstProject.image;
        delete firstProject.imageAlt;
    }
});
