import { Fragment, h } from './jsx-runtime.js';
export { Fragment };
export function jsxDEV(tag, props, _key, _isStaticChildren, _source, _self) {
    const children = props?.children;
    const normalizedChildren = Array.isArray(children)
        ? children
        : children !== undefined
            ? [children]
            : [];
    return h(tag, props, ...normalizedChildren);
}
//# sourceMappingURL=jsx-dev-runtime.js.map