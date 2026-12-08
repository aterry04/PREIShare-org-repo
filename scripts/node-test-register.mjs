// Lets `node --test` load the app's extensionless TypeScript imports.
// The existing test script names files explicitly. This register runs first.
import { registerHooks } from 'node:module'

registerHooks({
  resolve(specifier, context, nextResolve) {
    const relative = specifier.startsWith('./') || specifier.startsWith('../')
    const hasExtension = /\.[cm]?[jt]sx?$/.test(specifier)
    if (!relative || hasExtension) return nextResolve(specifier, context)

    for (const ext of ['.ts', '.tsx', '.js', '.mjs']) {
      try {
        return nextResolve(`${specifier}${ext}`, context)
      } catch {
        // Try the next extension the source tree might use.
      }
    }

    return nextResolve(specifier, context)
  },
})
