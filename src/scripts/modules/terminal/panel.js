// Painel do terminal: saída recolhível no mobile, botão Tab e foco no input.
import { runAutocomplete } from './input/keyboard.js';

const MOBILE_QUERY = '(max-width: 900px)';

export function initPanel({ terminalInput, terminalOutput }) {
    const panel = terminalOutput.closest('.sidebar-terminal');
    const toggle = document.getElementById('terminal-toggle');
    const tabButton = document.getElementById('terminal-tab');
    const mobileLayout = window.matchMedia(MOBILE_QUERY);

    // No layout mobile a saída fica recolhida para dar espaço ao conteúdo; no desktop a classe não tem efeito.
    function setOutputCollapsed(collapsed) {
        panel.classList.toggle('is-collapsed', collapsed);
        toggle.setAttribute('aria-expanded', String(!collapsed));
        toggle.textContent = collapsed ? 'Mostrar saída' : 'Ocultar saída';
        if (!collapsed) terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    toggle.addEventListener('click', () => {
        setOutputCollapsed(!panel.classList.contains('is-collapsed'));
    });

    // Celulares não têm a tecla Tab; o botão dispara o mesmo autocomplete.
    tabButton.addEventListener('click', () => {
        runAutocomplete(terminalInput, terminalOutput);
        if (mobileLayout.matches) setOutputCollapsed(false);
        terminalInput.focus();
    });

    // Clique em área vazia do terminal devolve o foco ao input, sem atrapalhar seleção de texto nem controles.
    panel.addEventListener('click', (event) => {
        if (event.target.closest('button, a, input')) return;
        if (window.getSelection().toString() !== '') return;
        terminalInput.focus();
    });

    return {
        // Comando digitado precisa mostrar a resposta; os atalhos clicáveis só navegam e mantêm a saída recolhida.
        expandOutputOnMobile() {
            if (mobileLayout.matches) setOutputCollapsed(false);
        }
    };
}
