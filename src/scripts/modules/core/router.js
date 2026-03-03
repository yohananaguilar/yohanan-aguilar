import { mainDisplay, breadcrumb } from './state.js';
import { applyDecryptEffect } from './effects.js';
import { views } from './views.js';

export { views };

// Roteador de views com transição visual do painel principal.
export function navigateToView(viewKey) {
    const viewTemplate = views[viewKey];
    if (!viewTemplate) return;

    mainDisplay.style.opacity = 0;
    mainDisplay.style.transform = 'translateY(6px)';

    setTimeout(() => {
        mainDisplay.innerHTML = viewTemplate;
        breadcrumb.innerText = `/root/${viewKey}`;
        mainDisplay.style.opacity = 1;
        mainDisplay.style.transform = 'translateY(0)';
        applyDecryptEffect();
    }, 200);
}

export function initRouter() {
    navigateToView('home');
}
