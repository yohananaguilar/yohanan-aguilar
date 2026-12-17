import test from 'node:test';
import assert from 'node:assert/strict';
import { views, createProjectsView } from '../src/scripts/modules/core/views.js';
import { renderFeaturedProject } from '../src/scripts/modules/core/projects.js';
import { profile, projects } from '../src/scripts/modules/data/profile.js';

test('home e contato oferecem o download do currículo', () => {
    const link = `href="${profile.resumeUrl}" download`;
    assert.ok(views.home.includes(link));
    assert.ok(views.contact.includes(link));
});

test('a home destaca o projeto marcado no catálogo, com título de nível 3 sob o subtítulo', () => {
    const featured = projects.filter(project => project.featured);
    assert.equal(featured.length, 1);

    assert.match(views.home, /Projeto em destaque/);
    assert.equal((views.home.match(/class="card project-card"/g) || []).length, 1);
    assert.match(views.home, new RegExp(`<h3>${featured[0].title}</h3>`));
    assert.doesNotMatch(views.home, new RegExp(`<h2>${featured[0].title}</h2>`));
});

test('a página de projetos mantém os cards com título de nível 2', () => {
    assert.match(createProjectsView(), /<h2>LogCoach<\/h2>/);
});

test('sem projeto marcado como destaque, a home não mostra a seção', () => {
    const featured = projects.find(project => project.featured);
    delete featured.featured;
    try {
        assert.equal(renderFeaturedProject(), '');
    } finally {
        featured.featured = true;
    }
});
