import { Fragment, h, type Child, type Props } from './jsx-runtime.js'

type Component<P = Props> = (props: P) => Node

export { Fragment }

export function jsxDEV(
  tag: string | Component,
  props: Props | null,
  _key?: string,
  _isStaticChildren?: boolean,
  _source?: unknown,
  _self?: unknown,
): Node {
  const children = props?.children
  const normalizedChildren: Child[] = Array.isArray(children)
    ? children
    : children !== undefined
      ? [children]
      : []

  return h(tag, props, ...normalizedChildren)
}
