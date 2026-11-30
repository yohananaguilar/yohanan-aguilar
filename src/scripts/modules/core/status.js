// Status real de conexão do navegador, no lugar do texto fixo "SECURE".
const indicator = document.getElementById('status-indicator');

function renderStatus() {
    const online = navigator.onLine;
    indicator.textContent = online ? 'STATUS: ONLINE' : 'STATUS: OFFLINE';
    indicator.classList.toggle('status-online', online);
    indicator.classList.toggle('status-offline', !online);
}

export function initStatus() {
    renderStatus();
    window.addEventListener('online', renderStatus);
    window.addEventListener('offline', renderStatus);
}
