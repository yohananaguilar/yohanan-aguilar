import { breadcrumb } from '../../core/state.js';
import { navigateToView } from '../../core/router.js';
import { profile, projects } from '../../data/profile.js';

const ROOT_SEGMENT = 'root';

// Tecnologias vêm do catálogo de projetos para o conteúdo virtual não divergir das views.
const projectTechnologies = [...new Set(projects.flatMap(project => project.technologies))];

// Sistema de arquivos virtual usado pelos comandos ls/cd/cat/pwd.
const fileSystemTree = {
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

const currentPathSegments = [ROOT_SEGMENT];

function toAbsolutePath(pathSegments) {
    return `/${pathSegments.join('/')}`;
}

function getCurrentNode() {
    let node = fileSystemTree.root;

    for (let i = 1; i < currentPathSegments.length; i++) {
        const segment = currentPathSegments[i];
        node = node?.children?.[segment];
        if (!node || node.type !== 'dir') return null;
    }

    return node;
}

function normalizePathInput(pathInput) {
    return pathInput.trim().replace(/^\/+|\/+$/g, '');
}

function updateBreadcrumb() {
    breadcrumb.innerText = toAbsolutePath(currentPathSegments);
}

function resolvePathSegments(pathInput) {
    const isAbsolute = pathInput.startsWith('/');
    // Caminho absoluto reinicia da raiz; relativo continua do diretório atual.
    const base = isAbsolute ? [] : [...currentPathSegments];
    const chunks = normalizePathInput(pathInput).split('/').filter(Boolean);

    for (const chunk of chunks) {
        if (chunk === '.') continue;

        if (chunk === '..') {
            // Evita "subir" acima da raiz virtual.
            if (base.length > 1) base.pop();
            continue;
        }

        base.push(chunk);
    }

    return base.length === 0 ? [ROOT_SEGMENT] : base;
}

function getNodeFromSegments(segments) {
    if (segments[0] !== ROOT_SEGMENT) return null;

    let node = fileSystemTree.root;
    for (let i = 1; i < segments.length; i++) {
        node = node?.children?.[segments[i]];
        if (!node) return null;
    }

    return node;
}

export function initTerminalFileSystem() {
    updateBreadcrumb();
}

export function printWorkingDirectory() {
    return toAbsolutePath(currentPathSegments);
}

export function listDirectory() {
    const currentNode = getCurrentNode();
    if (!currentNode) {
        return { ok: false, message: 'Não foi possível ler o diretório atual.' };
    }

    const children = Object.entries(currentNode.children ?? {});
    if (children.length === 0) {
        return { ok: true, message: '<div class="sys-msg">(diretório vazio)</div>' };
    }

    const lines = children
        .sort(([nameA], [nameB]) => nameA.localeCompare(nameB))
        .map(([name, meta]) => {
            if (meta.type === 'dir') {
                return `<div class="cmd-success">[DIR] ${name}</div>`;
            }
            return `<div class="sys-msg">[FILE] ${name}</div>`;
        })
        .join('');

    return { ok: true, message: lines };
}

export function changeDirectory(pathInput, options = {}) {
    if (!pathInput) {
        return { ok: false, message: 'Uso: cd <diretório>' };
    }

    const resolvedSegments = resolvePathSegments(pathInput);
    const targetNode = getNodeFromSegments(resolvedSegments);

    if (!targetNode || targetNode.type !== 'dir') {
        return { ok: false, message: `cd: ${pathInput}: diretório inexistente` };
    }

    currentPathSegments.splice(0, currentPathSegments.length, ...resolvedSegments);
    updateBreadcrumb();

    if (targetNode.view && !options.skipViewNavigation) {
        navigateToView(targetNode.view);
    }

    return {
        ok: true,
        message: options.silent ? '' : `Diretório atual: ${toAbsolutePath(currentPathSegments)}`
    };
}

// Sugestões de caminho para o autocomplete de cd/cat, relativas ao diretório atual ou absolutas.
export function listPathCompletions(pathPrefix, { dirsOnly = false } = {}) {
    const separatorIndex = pathPrefix.lastIndexOf('/');
    const directoryPart = pathPrefix.slice(0, separatorIndex + 1);
    const namePrefix = pathPrefix.slice(separatorIndex + 1).toLowerCase();

    const directory = getNodeFromSegments(resolvePathSegments(directoryPart || '.'));
    if (!directory || directory.type !== 'dir') return [];

    return Object.entries(directory.children ?? {})
        .filter(([name, node]) => name.toLowerCase().startsWith(namePrefix) && (!dirsOnly || node.type === 'dir'))
        .map(([name, node]) => `${directoryPart}${name}${node.type === 'dir' ? '/' : ''}`)
        .sort();
}

export function syncVirtualPath(pathInput) {
    // Sincroniza breadcrumb sem disparar navegação de view (uso interno por comandos).
    const resolvedSegments = resolvePathSegments(pathInput);
    const targetNode = getNodeFromSegments(resolvedSegments);

    if (!targetNode || targetNode.type !== 'dir') return false;

    currentPathSegments.splice(0, currentPathSegments.length, ...resolvedSegments);
    updateBreadcrumb();
    return true;
}

export function readVirtualFile(pathInput) {
    if (!pathInput) {
        return { ok: false, message: 'Uso: cat <arquivo>' };
    }

    const resolvedSegments = resolvePathSegments(pathInput);
    const targetNode = getNodeFromSegments(resolvedSegments);

    if (!targetNode || targetNode.type !== 'file') {
        return { ok: false, message: `cat: ${pathInput}: arquivo não encontrado` };
    }

    return {
        ok: true,
        message: `<div class="sys-msg"><pre>${targetNode.content}</pre></div>`
    };
}
