import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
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
    const countImages = () => (createProjectsView().match(/class="project-image"/g) || []).length;
    const withoutImage = projects.find(project => !project.image);
    const before = countImages();

    withoutImage.image = 'assets/projects/exemplo';
    withoutImage.imageAlt = 'Tela inicial do <Exemplo>';
    try {
        const view = createProjectsView();
        assert.equal(countImages(), before + 1);
        assert.match(view, /src="assets\/projects\/exemplo-960\.jpg"/);
        assert.match(
            view,
            /srcset="assets\/projects\/exemplo-480\.webp 480w, assets\/projects\/exemplo-960\.webp 960w"/
        );
        assert.match(view, /alt="Tela inicial do &lt;Exemplo&gt;"/);
    } finally {
        delete withoutImage.image;
        delete withoutImage.imageAlt;
    }
    assert.equal(countImages(), before);
});

test('os cards do LogCoach e dos robôs usam as imagens do catálogo', () => {
    const view = createProjectsView();
    assert.match(view, /src="assets\/projects\/logcoach-960\.jpg"/);
    assert.match(view, /src="assets\/projects\/soccer-robots-960\.jpg"/);
});

test('todos os arquivos de imagem referenciados no catálogo existem', () => {
    const sourceRoot = new URL('../src/', import.meta.url);
    const imageProjects = projects.filter(project => project.image);
    assert.ok(imageProjects.length >= 2);

    for (const project of imageProjects) {
        for (const suffix of ['-480.webp', '-960.webp', '-960.jpg']) {
            assert.ok(
                existsSync(new URL(`${project.image}${suffix}`, sourceRoot)),
                `${project.image}${suffix} não existe`
            );
        }
    }
});
