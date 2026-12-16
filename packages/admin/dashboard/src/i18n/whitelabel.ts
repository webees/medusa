import overrides from "./whitelabel-overrides.json"

const DEFAULT_REPLACEMENTS: Array<[string, string]> = [
  ["Medusa Admin", "Admin"],
  ["Medusa Cloud", "Cloud"],
  ["Medusa API", "API"],
  ["Medusa", "Admin"],
]

const KEY_OVERRIDES: Record<string, Record<string, string>> = overrides

export function whitelabelTranslationValue(value: string): string {
  let result = value
  for (const [from, to] of DEFAULT_REPLACEMENTS) {
    result = result.split(from).join(to)
  }
  return result
}

function transformNode(
  node: unknown,
  locale: string,
  path: string[]
): unknown {
  if (typeof node === "string") {
    const override = KEY_OVERRIDES[locale]?.[path.join(".")]
    return override ?? whitelabelTranslationValue(node)
  }
  if (Array.isArray(node)) {
    return node.map((item) => transformNode(item, locale, path))
  }
  if (node && typeof node === "object") {
    const output: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(node)) {
      output[key] = transformNode(value, locale, [...path, key])
    }
    return output
  }
  return node
}

export function whitelabelI18nResources<
  T extends Record<string, Record<string, unknown>>,
>(resources: T): T {
  const output: Record<string, Record<string, unknown>> = {}
  for (const [locale, namespaces] of Object.entries(resources)) {
    const namespacesOutput: Record<string, unknown> = {}
    for (const [namespace, bundle] of Object.entries(namespaces)) {
      namespacesOutput[namespace] = transformNode(bundle, locale, [])
    }
    output[locale] = namespacesOutput
  }
  return output as T
}
