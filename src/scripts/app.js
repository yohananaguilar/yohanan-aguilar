// Módulo de entrada: inicializa boot, roteamento e terminal.
import './modules/core/state.js';
import './modules/core/particles.js';
import { getRouteFromLocation, navigateToView } from './modules/core/router.js';
import { initBoot } from './modules/core/boot.js';
import { openSection } from './modules/terminal/commands/index.js';
import { initTerminal } from './modules/terminal/index.js';

initTerminal();

initBoot(() => {
	// A URL define a seção inicial; sem rota válida, abre a home sem alterar o diretório virtual.
	const route = getRouteFromLocation() ?? 'home';
	if (route === 'home') {
		navigateToView('home');
	} else {
		openSection(route);
	}
});
