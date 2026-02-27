import { fileURLToPath } from 'url';
export function createInternalAlias(importMetaUrl, options = {}) {
    const alias = options.alias ?? '@internal';
    const runtimePath = options.runtimePath ?? './src/internal';
    return {
        [alias]: fileURLToPath(new URL(runtimePath, importMetaUrl)),
    };
}
//# sourceMappingURL=aliases.js.map