// Registra o service worker em produção (HTTPS); em localhost fica desligado para não mascarar mudanças.
export function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:') return;

    navigator.serviceWorker.register('sw.js').catch(() => {
        // Falha no registro só desativa o modo offline; o site continua funcionando.
    });
}
