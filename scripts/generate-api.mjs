/**
 * Genera `docs-app/src/content/components/api.generated.json` a partir de los
 * tipos publicados en `dist/index.d.ts` (ejecuta antes `npm run build`).
 *
 * Usa la API del compilador que trae TypeScript 7 (`typescript/unstable/sync`),
 * así los tipos de la documentación son exactamente los del paquete publicado.
 *
 * Por cada componente exportado (función en PascalCase) guarda:
 *   - `props`: props propias y heredadas de librerías (Radix, Base UI, vaul…),
 *     con tipo, obligatoriedad, JSDoc y `@default` si lo hay.
 *   - `html`: elemento DOM cuyos atributos hereda (vía `@types/react`), si aplica.
 *
 * Uso: `npm run docs:api`
 */
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const entry = path.join(root, "dist/index.d.ts")
const config = path.join(root, "scripts/tsconfig.api.json")
const output = path.join(root, "docs-app/src/content/components/api.generated.json")

if (!fs.existsSync(entry)) {
  console.error("No existe dist/index.d.ts. Ejecuta `npm run build` primero.")
  process.exit(1)
}

const require = createRequire(path.join(root, "package.json"))
const { API, SignatureKind, SymbolFlags, TypeFlags } = await import(
  pathToFileURL(require.resolve("typescript/unstable/sync")).href
)

/** Enlaces a la documentación externa de cada librería de base. */
const LIBRARIES = [
  { match: /^@radix-ui\//, label: "Radix UI", href: "https://www.radix-ui.com/primitives/docs/overview/introduction" },
  { match: /^@base-ui\//, label: "Base UI", href: "https://base-ui.com/react/overview/quick-start" },
  { match: /^vaul$/, label: "Vaul", href: "https://vaul.emilkowal.ski/api" },
  { match: /^cmdk$/, label: "cmdk", href: "https://github.com/pacocoursey/cmdk#parts-and-styling" },
  { match: /^react-day-picker$/, label: "React DayPicker", href: "https://daypicker.dev/api" },
  { match: /^embla-carousel/, label: "Embla Carousel", href: "https://www.embla-carousel.com/api/options/" },
  { match: /^input-otp$/, label: "input-otp", href: "https://github.com/guilhermerodz/input-otp#api-reference" },
  { match: /^react-resizable-panels$/, label: "react-resizable-panels", href: "https://github.com/bvaughn/react-resizable-panels" },
  { match: /^recharts$/, label: "Recharts", href: "https://recharts.github.io/en-US/api" },
  { match: /^sonner$/, label: "Sonner", href: "https://sonner.emilkowal.ski/toaster" },
  { match: /^@tanstack\//, label: "TanStack Table", href: "https://tanstack.com/table/latest/docs/api/core/table" },
]

/** Paquete npm de una ruta de declaración, o `null` si es del propio paquete. */
function packageOf(file) {
  const normalized = file.replace(/\\/g, "/")
  const index = normalized.lastIndexOf("/node_modules/")
  if (index === -1) return null
  const parts = normalized.slice(index + "/node_modules/".length).split("/")
  return parts[0].startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0]
}

/** Librerías usadas, por etiqueta → enlace a su documentación. */
const libraries = {}

/** Registra la librería de un paquete y devuelve su etiqueta. */
function library(pkg) {
  const known = LIBRARIES.find((lib) => lib.match.test(pkg))
  const label = known?.label ?? pkg
  libraries[label] = known?.href ?? `https://www.npmjs.com/package/${pkg}`
  return label
}

/** Miembros de primer nivel de una unión (`A | B<C | D>` → `A`, `B<C | D>`). */
function splitUnion(text) {
  const parts = []
  let depth = 0
  let start = 0
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if ("([{<".includes(char)) depth++
    else if (")]}>".includes(char) && text[i - 1] !== "=") depth--
    else if (char === "|" && depth === 0) {
      parts.push(text.slice(start, i).trim())
      start = i + 1
    }
  }
  parts.push(text.slice(start).trim())
  return parts.filter(Boolean)
}

/**
 * Une los tipos de una prop (uno por miembro de la unión de props) sin repetir
 * miembros. En las opcionales quita `undefined`: la columna «Requerido» ya lo indica.
 */
function mergeTypes(texts, optional) {
  const members = [...new Set(texts.flatMap(splitUnion))]
  const kept = optional && members.length > 1 ? members.filter((m) => m !== "undefined") : members
  if (kept.includes("true") && kept.includes("false")) {
    kept.splice(kept.indexOf("true"), 1)
    kept.splice(kept.indexOf("false"), 1, "boolean")
  }
  // Un único tipo función queda envuelto en paréntesis al quitar `| undefined`.
  if (kept.length === 1 && kept[0].startsWith("(") && splitUnion(kept[0].slice(1, -1)).length === 1) {
    const inner = kept[0].slice(1, -1)
    if (kept[0].endsWith(")") && /^\(.*\) => /.test(inner)) return inner
  }
  return kept.join(" | ")
}

const api = new API({ cwd: root })
const snapshot = api.updateSnapshot({ openProjects: [config] })
const project = snapshot.getProjects().find((p) => path.resolve(p.configFileName) === config) ?? snapshot.getProjects()[0]
const { checker, program } = project

const moduleSymbol = checker.getSymbolAtLocation(program.getSourceFile(entry))
const components = {}

/**
 * JSDoc de una prop. Si la prop sale de una unión (p. ej. `AccordionSingleProps |
 * AccordionMultipleProps`) el símbolo combina un comentario por declaración;
 * en ese caso se usa solo el de la primera.
 */
function documentation(prop) {
  if (prop.declarations.length > 1) {
    const node = prop.declarations[0].resolve(project)
    const own = node?.name && checker.getSymbolAtLocation(node.name)
    if (own) return own.getDocumentationComment(checker).trim()
  }
  return prop.getDocumentationComment(checker).trim()
}

for (const exported of checker.getExportsOfModule(moduleSymbol)) {
  if (!/^[A-Z]/.test(exported.name)) continue
  const symbol = exported.flags & SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
  if (!(symbol.flags & (SymbolFlags.Function | SymbolFlags.Variable))) continue

  const type = checker.getTypeOfSymbol(symbol)
  const signature = type && checker.getSignaturesOfType(type, SignatureKind.Call)[0]
  if (!signature) continue
  const paramsType = signature.getParameters().length > 0 ? checker.getParameterType(signature, 0) : undefined

  // Props con unión (p. ej. `mode` de DayPicker o `type` de Accordion): cada miembro
  // aporta sus props; `getPropertiesOfType` sobre la unión solo daría las comunes.
  const members = !paramsType ? [] : paramsType.flags & TypeFlags.Union ? paramsType.getTypes() : [paramsType]
  const merged = new Map()
  for (const member of members) {
    for (const prop of checker.getPropertiesOfType(member)) {
      const optional = (prop.flags & SymbolFlags.Optional) !== 0
      const typeText = checker.typeToString(checker.getTypeOfSymbol(prop))
      const entry = merged.get(prop.name) ?? { prop, types: [], optional: false, count: 0 }
      if (!entry.types.includes(typeText)) entry.types.push(typeText)
      entry.optional ||= optional
      entry.count += 1
      merged.set(prop.name, entry)
    }
  }

  const props = []
  let html
  for (const { prop, types, count, ...entry } of merged.values()) {
    const file = prop.declarations[0]?.path ?? ""
    const pkg = packageOf(file)
    const optional = entry.optional || count < members.length
    const typeText = mergeTypes(types, optional)

    if (pkg === "@types/react" || pkg === "csstype") {
      if (prop.name === "ref") html = typeText.match(/\b((?:HTML|SVG)\w*Element)\b/)?.[1] ?? html
      continue
    }

    const tags = prop.getJsDocTags(checker)
    const defaultTag = tags.find((tag) => tag.name === "default" || tag.name === "defaultValue")
    const description = documentation(prop)
    props.push({
      name: prop.name,
      type: typeText,
      ...(optional ? {} : { required: true }),
      ...(defaultTag?.text ? { default: defaultTag.text.trim() } : {}),
      ...(description ? { description } : {}),
      ...(pkg ? { from: library(pkg) } : {}),
    })
  }

  // Primero las obligatorias y las propias; el resto mantiene el orden de declaración.
  const rank = (p) => (p.required ? 0 : p.from ? 2 : 1)
  props.sort((a, b) => rank(a) - rank(b))

  components[exported.name] = { props, ...(html ? { html } : {}) }
}

snapshot.dispose()
api.close()

const sortedLibraries = Object.fromEntries(Object.entries(libraries).sort(([a], [b]) => a.localeCompare(b)))
fs.writeFileSync(output, `${JSON.stringify({ libraries: sortedLibraries, components }, null, 2)}\n`)
console.log(`API de ${Object.keys(components).length} componentes → ${path.relative(root, output)}`)
