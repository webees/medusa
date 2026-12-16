const fs = require("fs")
const path = require("path")

const overrides = require("../../src/i18n/whitelabel-overrides.json")

const REPLACEMENTS = [
  ["Medusa Admin", "Admin"],
  ["Medusa Cloud", "Cloud"],
  ["Medusa API", "API"],
  ["Medusa", "Admin"],
]

const TRANSLATIONS_DIR = path.join(__dirname, "../../src/i18n/translations")

function applyOverrides(value, locale, pathParts) {
  const override = overrides[locale]?.[pathParts.join(".")]
  if (override !== undefined) {
    return override
  }
  if (typeof value === "string") {
    return REPLACEMENTS.reduce(
      (current, [from, to]) => current.split(from).join(to),
      value
    )
  }
  if (Array.isArray(value)) {
    return value.map((item, index) =>
      applyOverrides(item, locale, [...pathParts, String(index)])
    )
  }
  if (value && typeof value === "object") {
    const output = {}
    for (const [key, child] of Object.entries(value)) {
      output[key] = applyOverrides(child, locale, [...pathParts, key])
    }
    return output
  }
  return value
}

let changed = 0

for (const file of fs.readdirSync(TRANSLATIONS_DIR)) {
  if (!file.endsWith(".json") || file === "$schema.json") {
    continue
  }
  const locale = file.replace(/\.json$/, "")
  const filePath = path.join(TRANSLATIONS_DIR, file)
  const raw = fs.readFileSync(filePath, "utf8")
  const parsed = JSON.parse(raw)
  delete parsed.$schema
  const updated = {
    $schema: "./$schema.json",
    ...applyOverrides(parsed, locale, []),
  }
  const next = `${JSON.stringify(updated, null, 2)}\n`
  if (next !== raw) {
    fs.writeFileSync(filePath, next)
    changed += 1
  }
}

console.log(`whitelabel-translations: updated ${changed} locale file(s)`)
