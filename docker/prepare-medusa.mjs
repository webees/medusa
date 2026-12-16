import fs from "node:fs"

const appPath = "/app/package.json"
const app = JSON.parse(fs.readFileSync(appPath, "utf8"))
const admin = JSON.parse(
  fs.readFileSync("/app/custom-admin/package.json", "utf8")
)

const dependency = Object.keys(app.dependencies).find(
  (name) => name === admin.name
)

if (!dependency) {
  throw new Error(`Starter has no dependency matching ${admin.name}`)
}

app.name = "webees-medusa"
app.description = "White-label Medusa application"
delete app.author
app.dependencies[dependency] = "file:./custom-admin"

fs.writeFileSync(appPath, `${JSON.stringify(app, null, 2)}\n`)
