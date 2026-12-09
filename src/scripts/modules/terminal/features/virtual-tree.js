// Árvore do sistema de arquivos virtual (dados) usada por ls/cd/cat/pwd.
import { profile, projects } from '../../data/profile.js';

// Tecnologias vêm do catálogo de projetos para o conteúdo virtual não divergir das views.
const projectTechnologies = [...new Set(projects.flatMap(project => project.technologies))];

export const fileSystemTree = {
    root: {
        type: 'dir',
        children: {
            home: { type: 'dir', view: 'home' },
            about: { type: 'dir', view: 'about' },
            projects: { type: 'dir', view: 'projects' },
            contact: { type: 'dir', view: 'contact' },
            docs: {
                type: 'dir',
                children: {
                    'about.txt': {
                        type: 'file',
                        content: `${profile.name}\nEstudante de tecnologia com interesse em desenvolvimento de software, automação e segurança digital.`
                    },
                    'interesses.txt': {
                        type: 'file',
                        content: `Áreas de interesse:\n- Desenvolvimento de software\n- Automação\n- Segurança digital\n- Robótica (projeto acadêmico em equipe)`
                    },
                    'stack.txt': {
                        type: 'file',
                        content: `Tecnologias presentes nos projetos e estudos:\n${projectTechnologies.map(technology => `- ${technology}`).join('\n')}\n\nSem indicação de nível de domínio.`
                    }
                }
            }
        }
    }
};
