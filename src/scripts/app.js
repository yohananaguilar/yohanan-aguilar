// Módulo de entrada: inicializa partículas, terminal, boot e a seção inicial.
import { initParticles } from './modules/core/particles.js';
import { getRouteFromLocation, navigateToView } from './modules/core/router.js';
import { initBoot } from './modules/core/boot.js';
import { openSection } from './modules/terminal/commands/index.js';
import { initTerminal } from './modules/terminal/index.js';
import { registerServiceWorker } from './modules/core/pwa.js';

initParticles();
initTerminal();
registerServiceWorker();

initBoot(() => {
    // A URL define a seção inicial; sem rota válida, abre a home sem alterar o diretório virtual.
    const route = getRouteFromLocation() ?? 'home';
    if (route === 'home') {
        navigateToView('home');
    } else {
        openSection(route);
    }
});
