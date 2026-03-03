// Serviço de integração com GitHub API (cache, validação e fallback).
const CACHE_KEY = 'github-repos-cache-v1';
const CACHE_TTL_MS = 1000 * 60 * 30;
const REQUEST_TIMEOUT_MS = 8000;
const GITHUB_USERNAME_STORAGE_KEY = 'github-username';
const GITHUB_PINNED_REPOS_STORAGE_KEY = 'github-pinned-repos';

const FALLBACK_GITHUB_USERNAME = 'yohananaguilar';
const FALLBACK_PINNED_REPOSITORIES = [];

function getMetaGitHubUsername() {
    const meta = document.querySelector('meta[name="github-username"]');
    return (meta?.content || '').trim();
}

function getMetaPinnedRepositories() {
    const meta = document.querySelector('meta[name="github-pinned-repos"]');
    const raw = (meta?.content || '').trim();
    if (!raw) return [];

    return raw
        .split(',')
        .map(item => item.trim())
        .filter(Boolean)
        .filter(item => /^[A-Za-z0-9._-]+$/.test(item));
}

export function getGitHubUsername() {
    // Ordem de prioridade: configuração do usuário > meta do HTML > fallback fixo.
    const saved = (localStorage.getItem(GITHUB_USERNAME_STORAGE_KEY) || '').trim();
    if (saved) return saved;

    const fromMeta = getMetaGitHubUsername();
    if (fromMeta) return fromMeta;

    return FALLBACK_GITHUB_USERNAME;
}

export function setGitHubUsername(username) {
    const normalized = (username || '').trim();
    // Regra alinhada ao formato do GitHub username (até 39 chars, sem símbolos inválidos).
    const isValid = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37})$/.test(normalized);

    if (!isValid) return false;

    localStorage.setItem(GITHUB_USERNAME_STORAGE_KEY, normalized);
    return true;
}

export function getPinnedRepositories() {
    const savedRaw = (localStorage.getItem(GITHUB_PINNED_REPOS_STORAGE_KEY) || '').trim();
    if (savedRaw) {
        return [...new Set(savedRaw
            .split(',')
            .map(item => item.trim())
            .filter(Boolean)
            .filter(item => /^[A-Za-z0-9._-]+$/.test(item)))];
    }

    const fromMeta = getMetaPinnedRepositories();
    if (fromMeta.length > 0) return fromMeta;

    return [...FALLBACK_PINNED_REPOSITORIES];
}

export function setPinnedRepositories(repositories) {
    if (!Array.isArray(repositories)) return false;

    // Distingue "entrada vazia" de "entrada inválida" para permitir limpeza da lista.
    const hasInput = repositories.some(item => String(item).trim().length > 0);

    const normalized = [...new Set(repositories
        .map(item => String(item).trim())
        .filter(Boolean)
        .filter(item => /^[A-Za-z0-9._-]+$/.test(item)))];

    if (hasInput && normalized.length === 0) return false;

    localStorage.setItem(GITHUB_PINNED_REPOS_STORAGE_KEY, normalized.join(','));
    return true;
}

function buildCacheKey(username, limit) {
    return `${CACHE_KEY}:${username}:${limit}`;
}

function buildPinnedCacheKey(username, repositories) {
    return `${CACHE_KEY}:pinned:${username}:${repositories.join('|')}`;
}

function getCachedRepositories(cacheKey) {
    const cachedRaw = sessionStorage.getItem(cacheKey);
    if (!cachedRaw) return null;

    try {
        // Cache expira por TTL para reduzir chamadas sem manter dados stale por muito tempo.
        const cached = JSON.parse(cachedRaw);
        const isValid = Date.now() - cached.timestamp < CACHE_TTL_MS;
        return isValid ? cached.data : null;
    } catch {
        return null;
    }
}

function setCachedRepositories(cacheKey, data) {
    sessionStorage.setItem(
        cacheKey,
        JSON.stringify({ timestamp: Date.now(), data })
    );
}

function normalizeRepository(repository) {
    return {
        name: repository.name,
        description: repository.description || 'Sem descrição informada.',
        htmlUrl: repository.html_url,
        language: repository.language || 'N/A',
        stars: repository.stargazers_count,
        updatedAt: repository.updated_at
    };
}

async function fetchWithTimeout(endpoint) {
    const abortController = new AbortController();
    // Aborta requisições lentas para evitar travamento perceptível na UX do terminal.
    const timeoutId = setTimeout(() => abortController.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(endpoint, {
            headers: {
                Accept: 'application/vnd.github+json'
            },
            signal: abortController.signal
        });

        return response;
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('Tempo limite atingido ao consultar o GitHub.');
        }
        throw new Error('Falha de rede ao consultar o GitHub.');
    } finally {
        clearTimeout(timeoutId);
    }
}

async function fetchPinnedGitHubRepositories(username, pinnedRepositories) {
    const cacheKey = buildPinnedCacheKey(username, pinnedRepositories);
    const cached = getCachedRepositories(cacheKey);
    if (cached) {
        return { username, repositories: cached, source: 'pinned' };
    }

    const requests = pinnedRepositories.map(async repositoryName => {
        const endpoint = `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repositoryName)}`;
        const response = await fetchWithTimeout(endpoint);

        if (response.status === 404) {
            // Repo fixado ausente é tratado como item ignorado, não como falha global.
            return null;
        }

        if (!response.ok) {
            if (response.status === 403) {
                const remaining = response.headers.get('x-ratelimit-remaining');
                if (remaining === '0') {
                    throw new Error('Limite de requisições da API do GitHub atingido.');
                }
            }

            throw new Error(`Falha ao consultar GitHub (${response.status}).`);
        }

        const repository = await response.json();
        // Forks são ocultados para priorizar projetos autorais no portfólio.
        if (repository.fork) return null;
        return normalizeRepository(repository);
    });

    const resolved = await Promise.all(requests);
    const normalized = resolved.filter(Boolean);

    setCachedRepositories(cacheKey, normalized);
    return { username, repositories: normalized, source: 'pinned' };
}

export async function fetchRecentGitHubRepositories(limit = 6) {
    const username = getGitHubUsername();
    const pinnedRepositories = getPinnedRepositories();

    if (pinnedRepositories.length > 0) {
        // Quando há fixados, eles têm prioridade total sobre a lista de recentes.
        return fetchPinnedGitHubRepositories(username, pinnedRepositories);
    }

    const cacheKey = buildCacheKey(username, limit);
    const cached = getCachedRepositories(cacheKey);
    if (cached) {
        return { username, repositories: cached, source: 'recent' };
    }

    const endpoint = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${limit}&type=owner`;
    const response = await fetchWithTimeout(endpoint);

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error(`Usuário GitHub \"${username}\" não encontrado.`);
        }

        if (response.status === 403) {
            const remaining = response.headers.get('x-ratelimit-remaining');
            if (remaining === '0') {
                throw new Error('Limite de requisições da API do GitHub atingido.');
            }
        }

        throw new Error(`Falha ao consultar GitHub (${response.status}).`);
    }

    const repositories = await response.json();
    const normalized = repositories
        .filter(repository => !repository.fork)
        .slice(0, limit)
        .map(normalizeRepository);

    setCachedRepositories(cacheKey, normalized);
    return { username, repositories: normalized, source: 'recent' };
}
