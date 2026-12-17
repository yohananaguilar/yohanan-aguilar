// Sequência de boot inicial com opção de pulo por teclado.
const BOOT_SEEN_KEY = 'boot-seen';

// Boot completo só na primeira visita da sessão; falha de storage apenas repete a animação.
function wasBootSeen() {
    try {
        return sessionStorage.getItem(BOOT_SEEN_KEY) === '1';
    } catch {
        return false;
    }
}

function markBootSeen() {
    try {
        sessionStorage.setItem(BOOT_SEEN_KEY, '1');
    } catch {
        // Sem storage disponível, o boot volta a aparecer na próxima carga.
    }
}

export function initBoot(onReady) {
    const bootScreen = document.getElementById('boot-screen');
    const bootLogs = document.getElementById('boot-logs');
    const bootHint = document.getElementById('boot-hint');
    const bootSkip = document.getElementById('boot-skip');
    const osContainer = document.querySelector('.os-container');

    const bootMessages = [
        '[OK] Iniciando kernel SecOS...',
        '[OK] Montando sistema de arquivos...',
        '[OK] Carregando módulos de segurança...',
        '[OK] Validando credenciais de acesso...',
        '[OK] Inicializando interface operacional...'
    ];

    let bootFinished = false;
    let bootSkipRequested = false;

    function finishBoot() {
        // Garante finalização única, mesmo com corrida entre sequência e tecla de skip.
        if (bootFinished) return;
        bootFinished = true;
        markBootSeen();

        bootScreen.classList.add('boot-hidden');
        osContainer.classList.remove('is-hidden-before-boot');
        osContainer.classList.add('boot-ready');
        onReady();

        if (document.activeElement === bootSkip) {
            document.querySelector('.quick-chip').focus();
        }
    }

    function wait(milliseconds) {
        return new Promise(resolve => {
            window.setTimeout(resolve, milliseconds);
        });
    }

    async function startBootSequence() {
        for (const message of bootMessages) {
            // Interrupção cooperativa para permitir pulo imediato durante a animação.
            if (bootSkipRequested) break;

            bootLogs.insertAdjacentHTML('beforeend', `<div class="boot-log-line">${message}</div>`);
            bootLogs.scrollTop = bootLogs.scrollHeight;
            await wait(350);
        }

        if (!bootSkipRequested) {
            bootLogs.insertAdjacentHTML(
                'beforeend',
                '<div class="boot-log-line boot-log-final">[READY] Sistema pronto.</div>'
            );
            await wait(450);
        }

        finishBoot();
    }

    function skipBoot() {
        bootSkipRequested = true;
        bootHint.textContent = '[SKIP] Inicialização acelerada...';
        finishBoot();
    }

    bootSkip.addEventListener('click', skipBoot);
    window.addEventListener('keydown', event => {
        if (bootFinished) return;

        if (event.key === 'Escape' || event.key === 'Enter') {
            skipBoot();
        }
    });

    if (wasBootSeen() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finishBoot();
    } else {
        startBootSequence();
    }
}
