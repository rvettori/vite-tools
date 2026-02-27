import { fileURLToPath } from 'url'

export type InternalAliasOptions = {
  alias?: string
  runtimePath?: string
}

export function createInternalAlias(
  importMetaUrl: string,
  options: InternalAliasOptions = {},
): Record<string, string> {
  const alias = options.alias ?? '@internal'
  const runtimePath = options.runtimePath ?? './src/internal'

  return {
    [alias]: fileURLToPath(new URL(runtimePath, importMetaUrl)),
  }
}
