// Orquestra entrada do terminal, histórico e autocomplete.
import {
    terminalInput,
    terminalOutput
} from '../core/state.js';
import { processCommand, getAutocompleteCommands, getArgumentCompletions, openSection } from './commands/index.js';
import { getCurrentView, getRouteFromLocation } from '../core/router.js';
import { createCommandHistory } from './input/history.js';
import { handleAutocomplete } from './input/autocomplete.js';
import { initTheme } from './features/theme.js';

const commandHistory = createCommandHistory(terminalInput);
const terminalPanel = terminalOutput.closest('.sidebar-terminal');
const terminalToggle = document.getElementById('terminal-toggle');
const mobileLayout = window.matchMedia('(max-width: 900px)');

initTheme();

// No layout mobile a saída fica recolhida para dar espaço ao conteúdo; no desktop a classe não tem efeito.
function setOutputCollapsed(collapsed) {
    terminalPanel.classList.toggle('is-collapsed', collapsed);
    terminalToggle.setAttribute('aria-expanded', String(!collapsed));
    terminalToggle.textContent = collapsed ? 'Mostrar saída' : 'Ocultar saída';
    if (!collapsed) terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalToggle.addEventListener('click', () => {
    setOutputCollapsed(!terminalPanel.classList.contains('is-collapsed'));
});

terminalInput.addEventListener('keydown', async (event) => {
    if (event.key === 'Tab') {
        event.preventDefault();
        handleAutocomplete(terminalInput, terminalOutput, getAutocompleteCommands(), getArgumentCompletions);
        return;
    }

    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        commandHistory.navigate(event.key);
        return;
    }

    if (event.ctrlKey && event.key.toLowerCase() === 'l') {
        event.preventDefault();
        terminalOutput.innerHTML = '';
        return;
    }

    if (event.key === 'Enter') {
        const command = terminalInput.value.trim();
        terminalInput.value = '';
        if (command === '') return;
        commandHistory.save(command);
        // Comando digitado precisa mostrar a resposta; os atalhos clicáveis só navegam e mantêm a saída recolhida.
        if (mobileLayout.matches) setOutputCollapsed(false);
        await processCommand(command);
    }
});

// Atalhos clicáveis (barra do terminal e botões das views): executam o comando como se tivesse sido digitado.
document.addEventListener('click', async (event) => {
    const trigger = event.target.closest('[data-command]');
    if (!trigger) return;

    const command = trigger.dataset.command;
    commandHistory.save(command);
    await processCommand(command);

});

// Clique em área vazia do terminal devolve o foco ao input, sem atrapalhar seleção de texto nem controles.
terminalPanel.addEventListener('click', (event) => {
    if (event.target.closest('button, a, input')) return;
    if (window.getSelection().toString() !== '') return;
    terminalInput.focus();
});

// Botão voltar/avançar e edição manual da URL: abre a seção correspondente sem criar nova entrada no histórico.
window.addEventListener('hashchange', () => {
    const viewKey = getRouteFromLocation();
    if (viewKey && viewKey !== getCurrentView()) openSection(viewKey);
});
