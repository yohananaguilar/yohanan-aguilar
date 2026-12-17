import { mainDisplay, breadcrumb, routeAnnouncer } from './state.js';
import { applyDecryptEffect } from './effects.js';
import { views } from './views.js';

export { views };

// Roteador de views com transição visual do painel principal e rota na URL (#/secao).
const BASE_TITLE = 'Yohanan Aguilar | Portfólio SecOS';

let currentView = null;
let transitionTimer = null;

// Imagem de projeto ausente é removida para não deixar um ícone quebrado no card.
// O evento error não propaga, então usa captura; handler inline violaria a CSP.
mainDisplay.addEventListener(
    'error',
    event => {
        if (event.target.matches?.('img.project-image')) (event.target.closest('picture') ?? event.target).remove();
    },
    true
);

export function getCurrentView() {
    return currentView;
}

// Aceita #/about e #about; hashes desconhecidos não são rotas.
export function getRouteFromLocation() {
    const viewKey = window.location.hash.replace(/^#\/?/, '');
    return Object.hasOwn(views, viewKey) ? viewKey : null;
}

function syncLocation(viewKey) {
    const current = getRouteFromLocation();
    if (current === viewKey) return;

    // Sem rota válida (primeiro acesso), substitui a entrada para o botão voltar não cair numa URL vazia.
    const updateHistory = current === null ? history.replaceState : history.pushState;
    updateHistory.call(history, null, '', `#/${viewKey}`);
}

export function navigateToView(viewKey, viewTemplate = views[viewKey]) {
    if (!viewTemplate) return;

    currentView = viewKey;
    syncLocation(viewKey);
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
        const headingText = heading.dataset.value || heading.textContent;
        document.title = viewKey === 'home' ? BASE_TITLE : `${headingText} | ${BASE_TITLE}`;
        // Anuncia só o título; o foco permanece no terminal para quem digita comandos em sequência.
        routeAnnouncer.textContent = `Seção: ${headingText}`;
        if (focusWasInDisplay) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        }
    }, 200);
}
