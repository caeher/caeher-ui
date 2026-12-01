import { mkdir, readFile, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { MemoryRouter } from "react-router"
import { JSDOM } from "jsdom"
import { createServer } from "vite"

const root = resolve(fileURLToPath(new URL("..", import.meta.url)))
const output = resolve(root, "docs-dist")

function codeFence(value) {
  const longest = Math.max(0, ...[...value.matchAll(/`+/g)].map((match) => match[0].length))
  return "`".repeat(Math.max(3, longest + 1))
}

function fencedCode(value, language = "tsx") {
  const fence = codeFence(value)
  return `${fence}${language}\n${value.trim()}\n${fence}`
}

function inlineCode(value) {
  const longest = Math.max(0, ...[...value.matchAll(/`+/g)].map((match) => match[0].length))
  const fence = "`".repeat(longest + 1)
  const padding = value.startsWith("`") || value.endsWith("`") ? " " : ""
  return `${fence}${padding}${value}${padding}${fence}`
}

function siteBase(packageJson) {
  const repository = process.env.GITHUB_REPOSITORY
  if (repository) {
    const [owner, name] = repository.split("/")
    if (owner && name) return `https://${owner}.github.io/${name}/`
  }
  return packageJson.homepage.endsWith("/") ? packageJson.homepage : `${packageJson.homepage}/`
}

function absolutePage(base, path) {
  return new URL(path.replace(/^\//, ""), base).toString()
}

function propTable(props) {
  if (!props.length) return ""
  const rows = props.map((prop) => {
    const cells = [
      inlineCode(prop.name),
      inlineCode(prop.type),
      prop.required ? "Sí" : "",
      prop.default ? inlineCode(prop.default) : "",
      (prop.description ?? "").replace(/\n/g, " "),
    ].map((cell) => cell.replace(/\|/g, "\\|").replace(/\n/g, " "))
    return `| ${cells.join(" | ")} |`
  })
  return ["| Prop | Tipo | Obligatoria | Predeterminado | Descripción |", "| --- | --- | --- | --- | --- |", ...rows].join("\n")
}

function componentMarkdown(page, doc, base) {
  const lines = [
    `## ${page.title}`,
    `Categoría: ${page.category}`,
    `URL: ${absolutePage(base, `/components/${page.slug}`)}`,
    "",
    page.description,
  ]
  if (doc.links?.length) lines.push("", `Referencias: ${doc.links.map((link) => `[${link.label}](${link.href})`).join(", ")}`)
  lines.push("", "### Instalación", "", "```bash", "npm i @caeher/ui", "```", "", `Importa: ${doc.imports.map(inlineCode).join(", ")}.`)
  lines.push("", "### Anatomía", "", fencedCode(doc.anatomy, "tsx"))

  if (doc.examples.length) {
    lines.push("", "### Ejemplos")
    for (const example of doc.examples) {
      lines.push("", `#### ${example.title}`)
      if (example.description) lines.push("", example.description)
      lines.push("", fencedCode(example.code, "tsx"))
    }
  }

  if (doc.notes?.length) {
    lines.push("", "### Notas", "", ...doc.notes.map((note) => `- ${note}`))
  }

  if (doc.api.length) {
    lines.push("", "### Referencia de API")
    for (const api of doc.api) {
      lines.push("", `#### ${api.name}`)
      if (api.description) lines.push("", api.description)
      if (api.extends) lines.push("", `Acepta las props de ${inlineCode(api.extends)}.`)
      if (api.inherits.length) lines.push("", `Hereda de ${api.inherits.map((item) => `[${item.label}](${item.href})`).join(", ")}.`)
      const props = [...api.props, ...api.inheritedProps]
      if (props.length) lines.push("", propTable(props))
    }
  }

  if (doc.source.length) {
    lines.push("", `Código fuente: ${doc.source.map((path) => `[${path}](https://github.com/caeher/caeher-ui/blob/main/${path})`).join(", ")}`)
  }
  return lines.join("\n")
}

async function main() {
  const packageJson = JSON.parse(await readFile(resolve(root, "package.json"), "utf8"))
  const base = siteBase(packageJson)
    const basePath = new URL(base).pathname.replace(/\/$/, "")
  const server = await createServer({
    configFile: resolve(root, "vite.config.docs.ts"),
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
  })

  try {
    const [{ DOC_PAGES, COMPONENT_PAGES, COMPONENT_CATEGORIES }, { DOC_CONTENT }, { loadComponentDoc }, { htmlToMarkdown }] = await Promise.all([
      server.ssrLoadModule("/src/lib/registry.ts"),
      server.ssrLoadModule("/src/content/docs.tsx"),
      server.ssrLoadModule("/src/content/components/load.ts"),
      server.ssrLoadModule("/src/lib/html-to-markdown.ts"),
    ])

    const docSections = []
    const fullSections = []
    for (const page of DOC_PAGES) {
      const Content = DOC_CONTENT[page.slug]
      if (!Content) continue
      const html = renderToStaticMarkup(
        React.createElement(
          MemoryRouter,
          { basename: basePath, initialEntries: [`${basePath}/docs/${page.slug}`] },
          React.createElement(Content)
        )
      )
      const body = new JSDOM(html).window.document.body
      const content = htmlToMarkdown(body)
      const url = absolutePage(base, `/docs/${page.slug}`)
      docSections.push(`- [${page.title}](${url}): ${page.description}`)
      fullSections.push([`## ${page.title}`, `URL: ${url}`, "", page.description, "", content].join("\n"))
    }

    const componentSections = []
    const componentDocs = []
    for (const category of COMPONENT_CATEGORIES) {
      const pages = COMPONENT_PAGES.filter((page) => page.category === category)
      if (!pages.length) continue
      componentSections.push(`### ${category}`)
      for (const page of pages) {
        const url = absolutePage(base, `/components/${page.slug}`)
        componentSections.push(`- [${page.title}](${url}): ${page.description}`)
        const doc = await loadComponentDoc(page.slug)
        if (doc) componentDocs.push(componentMarkdown(page, doc, base))
      }
    }

    const blockDetails = [
      ["Login", "login", "Formulario de inicio de sesión adaptable."],
      ["Dashboard", "dashboard", "Panel de control con navegación, métricas y actividad."],
      ["Ajustes", "settings", "Pantalla de preferencias y configuración de cuenta."],
      ["Pricing", "pricing", "Planes de precios con comparación de prestaciones."],
      ["Hero", "hero", "Sección de presentación para una página de producto."],
      ["Chat IA", "chat", "Interfaz de conversación con un asistente de IA."],
    ]
    const blockSections = []
    for (const [title, slug, description] of blockDetails) {
      const source = await readFile(resolve(root, `docs-app/src/content/blocks/${slug}.tsx`), "utf8")
      blockSections.push([`### ${title}`, description, "", fencedCode(source, "tsx")].join("\n"))
    }

    const llms = [
      "# Caeher UI",
      "> Librería de componentes React del design system Caeher, construida sobre shadcn/ui.",
      "",
      `Sitio: ${base}`,
      `Paquete: ${packageJson.name} ${packageJson.version}`,
      `Repositorio: ${packageJson.repository.url.replace(/^git\+/, "").replace(/\.git$/, "")}`,
      "",
      "## Primeros pasos",
      ...docSections,
      "",
      "## Catálogo de componentes",
      `- [Índice de componentes](${absolutePage(base, "/components")})`,
      ...componentSections,
      "",
      "## Bloques",
      `- [Composiciones de interfaz](${absolutePage(base, "/blocks")})`,
      "",
      "## Documentación completa",
      `- [llms-full.txt](${absolutePage(base, "/llms-full.txt")})`,
    ].join("\n")

    const full = [
      "# Caeher UI: documentación completa",
      "",
      `Paquete: ${packageJson.name} ${packageJson.version}`,
      `Sitio: ${base}`,
      `Repositorio: ${packageJson.repository.url.replace(/^git\+/, "").replace(/\.git$/, "")}`,
      "",
      "## Instalación rápida",
      "",
      "```bash",
      "npm i @caeher/ui",
      "```",
      "",
      "Importa `@caeher/ui/styles.css` una vez en la raíz de la aplicación. Para Tailwind CSS v4, importa `@caeher/ui/theme.css` y añade `@source \"../node_modules/@caeher/ui/dist\";`.",
      "",
      "## Guías",
      "",
      ...fullSections,
      "",
      "## Catálogo de componentes",
      `Índice: ${absolutePage(base, "/components")}`,
      "",
      ...componentDocs,
      "",
      "## Bloques",
      `Página: ${absolutePage(base, "/blocks")}`,
      "",
      ...blockSections,
    ].join("\n")

    await mkdir(output, { recursive: true })
    await Promise.all([
      writeFile(resolve(output, "llms.txt"), `${llms.trim()}\n`, "utf8"),
      writeFile(resolve(output, "llms-full.txt"), `${full.trim()}\n`, "utf8"),
    ])
  } finally {
    await server.close()
  }
}

main().catch((error) => {
  console.error("No se pudieron generar los archivos llms.txt:", error)
  process.exitCode = 1
})
