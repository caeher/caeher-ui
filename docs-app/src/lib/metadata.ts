// @ts-expect-error Vite's native config loader requires the explicit TypeScript extension.
import { COMPONENT_PAGES, DOC_PAGES } from "./registry.ts"
// @ts-expect-error Vite's native config loader requires the explicit TypeScript extension.
import { BLOCK_GROUPS, blockGroupPath } from "./blocks.ts"

export type PageMetadata = {
  path: string
  title: string
  description: string
}

export const PUBLIC_PAGE_METADATA: PageMetadata[] = [
  {
    path: "/",
    title: "Caeher UI | Componentes React para producción",
    description: "Design system de componentes React 19 y Tailwind CSS v4. Explora componentes accesibles, campos y bloques listos para adaptar.",
  },
  {
    path: "/components",
    title: "Componentes | Caeher UI",
    description: "Explora el catálogo de componentes React de Caeher UI con ejemplos interactivos, instalación y referencia de API.",
  },
  {
    path: "/blocks",
    title: "Bloques | Caeher UI",
    description: "Composiciones React completas para adaptar: marketing, autenticación, paneles, interfaz de aplicación, comercio y asistentes de IA.",
  },
  ...BLOCK_GROUPS.map((group: { slug: string; title: string; description: string }) => ({
    path: blockGroupPath(group.slug),
    title: `${group.title} | Bloques de Caeher UI`,
    description: group.description,
  })),
  ...DOC_PAGES.map((page) => ({
    path: `/docs/${page.slug}`,
    title: `${page.title} | Documentación de Caeher UI`,
    description: page.description,
  })),
  ...COMPONENT_PAGES.map((page) => ({
    path: `/components/${page.slug}`,
    title: `${page.title} | Componentes de Caeher UI`,
    description: page.description,
  })),
]

export function getPageMetadata(pathname: string): PageMetadata & { noindex?: boolean } {
  const path = pathname.replace(/\/+$/, "") || "/"
  return (
    PUBLIC_PAGE_METADATA.find((page) => page.path === path) ?? {
      path,
      title: "Página no encontrada | Caeher UI",
      description: "La ruta que buscas no existe o se movió.",
      noindex: true,
    }
  )
}
