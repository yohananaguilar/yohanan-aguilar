import test from 'node:test';
import assert from 'node:assert/strict';
import { views } from '../src/scripts/modules/core/views.js';
import { profile } from '../src/scripts/modules/data/profile.js';

test('home e contato oferecem o download do currículo', () => {
    const link = `href="${profile.resumeUrl}" download`;
    assert.ok(views.home.includes(link));
    assert.ok(views.contact.includes(link));
});
