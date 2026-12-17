// Estado e comandos do sistema de arquivos virtual (ls/cd/cat/pwd); a árvore está em virtual-tree.js.
import { breadcrumb } from '../../core/state.js';
import { navigateToView } from '../../core/router.js';
import { escapeHtml } from '../../core/html.js';
import { ROOT_SEGMENT, toAbsolutePath, resolvePathSegments, getNodeFromSegments } from './path.js';

const currentPathSegments = [ROOT_SEGMENT];

function updateBreadcrumb() {
    breadcrumb.innerText = toAbsolutePath(currentPathSegments);
}

function resolve(pathInput) {
    return resolvePathSegments(pathInput, currentPathSegments);
}

function setCurrentPath(segments) {
    currentPathSegments.splice(0, currentPathSegments.length, ...segments);
    updateBreadcrumb();
}

export function initTerminalFileSystem() {
    updateBreadcrumb();
}

export function printWorkingDirectory() {
    return toAbsolutePath(currentPathSegments);
}

export function listDirectory() {
    const currentNode = getNodeFromSegments(currentPathSegments);
    if (!currentNode || currentNode.type !== 'dir') {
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

    const resolvedSegments = resolve(pathInput);
    const targetNode = getNodeFromSegments(resolvedSegments);

    if (!targetNode || targetNode.type !== 'dir') {
        return { ok: false, message: `cd: ${escapeHtml(pathInput)}: diretório inexistente` };
    }

    setCurrentPath(resolvedSegments);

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

    const directory = getNodeFromSegments(resolve(directoryPart || '.'));
    if (!directory || directory.type !== 'dir') return [];

    return Object.entries(directory.children ?? {})
        .filter(([name, node]) => name.toLowerCase().startsWith(namePrefix) && (!dirsOnly || node.type === 'dir'))
        .map(([name, node]) => `${directoryPart}${name}${node.type === 'dir' ? '/' : ''}`)
        .sort();
}

// Sincroniza o breadcrumb sem disparar navegação de view (uso interno por comandos).
export function syncVirtualPath(pathInput) {
    const resolvedSegments = resolve(pathInput);
    const targetNode = getNodeFromSegments(resolvedSegments);

    if (!targetNode || targetNode.type !== 'dir') return false;

    setCurrentPath(resolvedSegments);
    return true;
}

export function readVirtualFile(pathInput) {
    if (!pathInput) {
        return { ok: false, message: 'Uso: cat <arquivo>' };
    }

    const targetNode = getNodeFromSegments(resolve(pathInput));

    if (!targetNode || targetNode.type !== 'file') {
        return { ok: false, message: `cat: ${escapeHtml(pathInput)}: arquivo não encontrado` };
    }

    return {
        ok: true,
        message: `<div class="sys-msg"><pre>${targetNode.content}</pre></div>`
    };
}
