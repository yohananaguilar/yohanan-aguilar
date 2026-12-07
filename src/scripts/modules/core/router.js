import { mainDisplay, breadcrumb, routeAnnouncer } from './state.js';
import { applyDecryptEffect } from './effects.js';
import { views } from './views.js';

export { views };

// Roteador de views com transição visual do painel principal.
let currentView = null;
let transitionTimer = null;
let navigationVersion = 0;

export function isCurrentView(viewKey, version) {
    return currentView === viewKey && navigationVersion === version;
}

export function navigateToView(viewKey, viewTemplate = views[viewKey]) {
    if (!viewTemplate) return;

    currentView = viewKey;
    navigationVersion += 1;
    clearTimeout(transitionTimer);
    mainDisplay.style.opacity = 0;
    mainDisplay.style.transform = 'translateY(6px)';

    transitionTimer = setTimeout(() => {
        const focusWasInDisplay = mainDisplay.contains(document.activeElement);
        mainDisplay.innerHTML = viewTemplate;
        mainDisplay.scrollTop = 0;
        breadcrumb.innerText = `/root/${viewKey}`;
        mainDisplay.style.opacity = 1;
        mainDisplay.style.transform = 'translateY(0)';
        applyDecryptEffect();

        const heading = mainDisplay.querySelector('h1');
        // Anuncia só o título; o foco permanece no terminal para quem digita comandos em sequência.
        routeAnnouncer.textContent = `Seção: ${heading.dataset.value || heading.textContent}`;
        if (focusWasInDisplay) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        }
    }, 200);
    return navigationVersion;
}

export function initRouter() {
    navigateToView('home');
}
