import fs from "node:fs"
import path from "node:path"

const root = "/app/.medusa"
const title = "<title>🛍️</title>"
let updated = 0

function visit(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name)

    if (entry.isDirectory()) {
      visit(entryPath)
      continue
    }

    let content
    try {
      content = fs.readFileSync(entryPath, "utf8")
    } catch {
      continue
    }

    if (!content.includes('<div id="medusa">')) {
      continue
    }

    const next = /<title>.*?<\/title>/s.test(content)
      ? content.replace(/<title>.*?<\/title>/s, title)
      : content.replace("<head>", `<head>\n    ${title}`)

    fs.writeFileSync(entryPath, next)
    updated += 1
  }
}

visit(root)

if (updated === 0) {
  throw new Error("No admin HTML entry was found")
}

console.log(`Injected ${title} into ${updated} admin HTML entries`)
