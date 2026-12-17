// Resolução de caminhos do sistema de arquivos virtual (funções puras, sem estado).
import { fileSystemTree } from './virtual-tree.js';

export const ROOT_SEGMENT = 'root';

export function toAbsolutePath(pathSegments) {
    return `/${pathSegments.join('/')}`;
}

function normalizePathInput(pathInput) {
    return pathInput.trim().replace(/^\/+|\/+$/g, '');
}

// Caminho absoluto reinicia da raiz; relativo continua de `currentSegments`.
export function resolvePathSegments(pathInput, currentSegments) {
    const isAbsolute = pathInput.startsWith('/');
    const base = isAbsolute ? [] : [...currentSegments];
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

export function getNodeFromSegments(segments) {
    if (segments[0] !== ROOT_SEGMENT) return null;

    let node = fileSystemTree.root;
    for (let i = 1; i < segments.length; i++) {
        node = node?.children?.[segments[i]];
        if (!node) return null;
    }

    return node;
}
