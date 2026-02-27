function appendChild(parent, child) {
    if (child === null || child === undefined || child === false)
        return;
    if (Array.isArray(child)) {
        for (const nestedChild of child) {
            appendChild(parent, nestedChild);
        }
        return;
    }
    if (child instanceof Node) {
        parent.appendChild(child);
        return;
    }
    parent.appendChild(document.createTextNode(String(child)));
}
function setProp(element, key, value) {
    if (value === null || value === undefined || value === false)
        return;
    if (key === 'className') {
        element.setAttribute('class', String(value));
        return;
    }
    if (key === 'style' && typeof value === 'object') {
        Object.assign(element.style, value);
        return;
    }
    if (key.startsWith('on') && typeof value === 'function') {
        const eventName = key.slice(2).toLowerCase();
        element.addEventListener(eventName, value);
        return;
    }
    if (value === true) {
        element.setAttribute(key, '');
        return;
    }
    element.setAttribute(key, String(value));
}
export function Fragment(props) {
    const fragment = document.createDocumentFragment();
    const children = Array.isArray(props.children) ? props.children : [props.children];
    for (const child of children) {
        appendChild(fragment, child);
    }
    return fragment;
}
export function h(tag, props, ...children) {
    const finalProps = {
        ...(props ?? {}),
        children,
    };
    if (typeof tag === 'function') {
        return tag(finalProps);
    }
    const element = document.createElement(tag);
    for (const [key, value] of Object.entries(finalProps)) {
        if (key === 'children')
            continue;
        setProp(element, key, value);
    }
    const parentNode = element instanceof HTMLTemplateElement ? element.content : element;
    for (const child of children) {
        appendChild(parentNode, child);
    }
    return element;
}
export function jsx(tag, props) {
    const children = props?.children;
    const normalizedChildren = Array.isArray(children)
        ? children
        : children !== undefined
            ? [children]
            : [];
    return h(tag, props, ...normalizedChildren);
}
export function jsxs(tag, props) {
    return jsx(tag, props);
}
export function render(node, container) {
    container.replaceChildren(node);
}
//# sourceMappingURL=jsx-runtime.js.map