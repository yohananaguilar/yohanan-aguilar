import { breadcrumb } from '../../core/state.js';
import { navigateToView } from '../../core/router.js';
import { escapeHtml } from '../commands/output.js';

const ROOT_SEGMENT = 'root';

// Sistema de arquivos virtual usado pelos comandos ls/cd/cat/pwd.
const fileSystemTree = {
    root: {
        type: 'dir',
        children: {
            home: { type: 'dir', view: 'home' },
            whoami: { type: 'dir', view: 'whoami' },
            about: { type: 'dir', view: 'about' },
            stack: { type: 'dir', view: 'stack' },
            projects: { type: 'dir', view: 'projects' },
            contact: { type: 'dir', view: 'contact' },
            docs: {
                type: 'dir',
                children: {
                    'devsecops.txt': {
                        type: 'file',
                        content: `Pipeline DevSecOps:\n- SAST no pull request\n- Scan de containers com Trivy\n- Policy check de IaC\n- Deploy com gates de segurança`
                    },
                    'cloud-security.txt': {
                        type: 'file',
                        content: `Cloud Security Focus:\n- Hardening de workloads\n- IAM mínimo privilégio\n- Monitoramento e resposta\n- Automação de compliance`
                    },
                    'about.txt': {
                        type: 'file',
                        content: `Yohanan Aguilar\nEspecialista em Cibersegurança e DevSecOps, com foco em automação segura e confiabilidade em produção.`
                    },
                    'usability.txt': {
                        type: 'file',
                        content: `Heurísticas de Nielsen no SecOS:\n- Status: breadcrumb, modo no título, STATUS de conexão\n- Mundo real: aliases /sobre, /projetos, /contato\n- Controle: skip do boot, Ctrl+L, cd ..\n- Erros: "Você quis dizer...?" e saída escapada\n- Reconhecimento: Tab com campo vazio e chips de comandos\n- Ajuda: help + nome do comando\n- Minimalismo: reduced-motion também no canvas`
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
        return { ok: false, message: `cd: ${escapeHtml(pathInput)}: diretório inexistente` };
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
        return { ok: false, message: `cat: ${escapeHtml(pathInput)}: arquivo não encontrado` };
    }

    return {
        ok: true,
        message: `<div class="sys-msg"><pre>${targetNode.content}</pre></div>`
    };
}
