// DOM mínimo para importar os módulos do terminal no Node sem navegador.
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
    return new Proxy({}, {
        get: (target, property) => (property in target ? target[property] : () => {}),
        set: (target, property, value) => {
            target[property] = value;
            return true;
        }
    });
}

function createElement(id = '') {
    const heading = { dataset: {}, textContent: 'Seção', focus() {} };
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
        classList: { add() {}, remove() {}, contains: () => false },
        insertAdjacentHTML(_position, html) {
            this.innerHTML += html;
        },
        contains: () => false,
        querySelector: () => heading,
        addEventListener() {},
        focus() {},
        getContext: () => createCanvasContext()
    };
}

export function installFakeDom() {
    const elements = new Map();
    const getElement = id => {
        if (!elements.has(id)) elements.set(id, createElement(id));
        return elements.get(id);
    };

    const documentStub = {
        getElementById: getElement,
        querySelector: selector => getElement(selector),
        querySelectorAll: () => [],
        addEventListener() {},
        documentElement: { style: { setProperty() {} } },
        body: { dataset: {} },
        activeElement: null,
        hidden: false,
        title: ''
    };

    globalThis.document = documentStub;
    globalThis.window = globalThis;
    globalThis.localStorage = createStorage();
    globalThis.sessionStorage = createStorage();
    globalThis.location = { hash: '' };
    globalThis.history = { pushState() {}, replaceState() {} };
    globalThis.innerWidth = 1024;
    globalThis.innerHeight = 768;
    globalThis.addEventListener = () => {};
    // Movimento reduzido evita o laço de animação do canvas.
    globalThis.matchMedia = () => ({ matches: true, addEventListener() {} });

    return {
        output: () => getElement('term-output'),
        reset() {
            getElement('term-output').innerHTML = '';
        }
    };
}
