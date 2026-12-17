// Comandos de seção (home, about, projects, contact), gerados a partir das views.
import { terminalOutput } from '../../core/state.js';
import { views } from '../../core/views.js';
import { appendSuccessMessage } from './output.js';
import { openSection } from './navigation.js';

const sectionDescriptions = {
    home: 'Abre a página inicial',
    about: 'Sobre mim, formação e tecnologias',
    projects: 'Lista os projetos e estudos',
    contact: 'E-mail e redes'
};

const sectionAliases = {
    home: ['inicio'],
    about: ['whoami', 'sobre'],
    projects: ['projetos'],
    contact: ['contato']
};

export const sectionCommands = Object.keys(views).map(viewKey => ({
    name: viewKey,
    aliases: sectionAliases[viewKey] ?? [],
    description: sectionDescriptions[viewKey] ?? `Abre a seção ${viewKey}`,
    basic: true,
    run: () => {
        appendSuccessMessage(terminalOutput, `Carregando seção ${viewKey}...`);
        openSection(viewKey);
    }
}));
