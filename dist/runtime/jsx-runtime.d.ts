export type Child = Node | string | number | boolean | null | undefined | Child[];
export type Props = Record<string, unknown> & {
    children?: Child | Child[];
};
export declare namespace JSX {
    interface IntrinsicElements {
        [elemName: string]: any;
    }
}
type Component<P = Props> = (props: P) => Node;
export declare function Fragment(props: Props): DocumentFragment;
export declare function h(tag: string | Component, props: Props | null, ...children: Child[]): Node;
export declare function jsx(tag: string | Component, props: Props | null): Node;
export declare function jsxs(tag: string | Component, props: Props | null): Node;
export declare function render(node: Node, container: Element): void;
export {};
//# sourceMappingURL=jsx-runtime.d.ts.map