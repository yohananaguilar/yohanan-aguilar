// Módulo de entrada: inicializa boot, roteamento e terminal.
import './modules/core/state.js';
import './modules/core/effects.js';
import { initRouter } from './modules/core/router.js';
import { initBoot } from './modules/core/boot.js';
import { initStatus } from './modules/core/status.js';
import './modules/terminal/index.js';

initStatus();

initBoot(() => {
	initRouter();
});
