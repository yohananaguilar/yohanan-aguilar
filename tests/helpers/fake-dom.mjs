// DOM mínimo para importar os módulos do navegador no Node sem navegador.
function createStorage() {
    const store = new Map();
    return {
        getItem: key => store.get(key) ?? null,
        setItem: (key, value) => store.set(key, String(value)),
        removeItem: key => store.delete(key),
        clear: () => store.clear()
    };
}

function createCanvasContext() {
    return new Proxy(
        {},
        {
            get: (target, property) => (property in target ? target[property] : () => {}),
            set: (target, property, value) => {
                target[property] = value;
                return true;
            }
        }
    );
}

// Extrai o <h1> do HTML renderizado para o roteador poder ler título e data-value.
function readHeading(html) {
    const match = html.match(/<h1[^>]*?(?:data-value="([^"]*)")?[^>]*>([^<]*)<\/h1>/);
    return { dataset: { value: match?.[1] }, textContent: match?.[2] ?? '', focus() {} };
}

function createElement(id = '') {
    const classes = new Set();
    return {
        id,
        innerHTML: '',
        textContent: '',
        value: '',
        scrollTop: 0,
        scrollHeight: 0,
        width: 0,
        height: 0,
        style: {},
        dataset: {},
        classes,
        classList: {
            add: name => classes.add(name),
            remove: name => classes.delete(name),
            contains: name => classes.has(name)
        },
        insertAdjacentHTML(_position, html) {
            this.innerHTML += html;
        },
        contains: () => false,
        querySelector(selector) {
            return selector === 'h1' ? readHeading(this.innerHTML) : createElement(selector);
        },
        addEventListener() {},
        focus() {},
        getContext: () => createCanvasContext()
    };
}

export function installFakeDom({ reducedMotion = true } = {}) {
    const elements = new Map();
    const getElement = id => {
        if (!elements.has(id)) elements.set(id, createElement(id));
        return elements.get(id);
    };

    const windowListeners = {};
    const motion = { matches: reducedMotion };
    const historyCalls = [];

    globalThis.document = {
        getElementById: getElement,
        querySelector: selector => getElement(selector),
        querySelectorAll: () => [],
        addEventListener() {},
        documentElement: {
            style: {
                properties: {},
                setProperty(name, value) {
                    this.properties[name] = value;
                }
            }
        },
        body: { dataset: {} },
        activeElement: null,
        hidden: false,
        title: ''
    };

    globalThis.window = globalThis;
    globalThis.localStorage = createStorage();
    globalThis.sessionStorage = createStorage();
    globalThis.location = { hash: '' };
    globalThis.history = {
        calls: historyCalls,
        pushState(_state, _title, url) {
            historyCalls.push(['push', url]);
            globalThis.location.hash = url.slice(url.indexOf('#'));
        },
        replaceState(_state, _title, url) {
            historyCalls.push(['replace', url]);
            globalThis.location.hash = url.slice(url.indexOf('#'));
        }
    };
    globalThis.innerWidth = 1024;
    globalThis.innerHeight = 768;
    globalThis.addEventListener = (type, listener) => {
        (windowListeners[type] ??= []).push(listener);
    };
    // Movimento reduzido (padrão) evita o laço de animação do canvas e o boot demorado.
    globalThis.matchMedia = () => ({
        get matches() {
            return motion.matches;
        },
        addEventListener() {}
    });

    return {
        element: getElement,
        output: () => getElement('term-output'),
        history: globalThis.history,
        setReducedMotion(value) {
            motion.matches = value;
        },
        // Dispara um evento registrado com window.addEventListener.
        dispatchWindowEvent(type, event = {}) {
            (windowListeners[type] ?? []).forEach(listener => listener(event));
        },
        reset() {
            getElement('term-output').innerHTML = '';
        }
    };
}
