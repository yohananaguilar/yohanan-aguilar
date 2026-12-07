import test from 'node:test';
import assert from 'node:assert/strict';
import { createProjectsView } from '../src/scripts/modules/core/views.js';

test('projetos locais permanecem disponíveis sem dados da API', () => {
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
