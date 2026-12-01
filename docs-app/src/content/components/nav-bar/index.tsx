import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/portfolio.tsx"],
  imports: ["NavBar"],
  anatomy: `
<NavBar
  brand={<Wordmark />}
  links={[{ label, href }]}
  actions={<Button />}
  cta={{ label, href }}
/>`,
  examples: [
    { id: "basic", title: "Barra del portafolio" },
    { id: "custom", title: "Marca y acciones propias", description: "`brand` sustituye al `Wordmark`; `actions` añade controles antes del `cta`." },
  ],
  api: [
    {
      name: "NavBar",
      extends: 'React.ComponentProps<"header">',
      props: [
        { name: "links", type: "{ label: string; href: string }[]", default: "[]" },
        { name: "cta", type: "{ label: string; href: string }", description: "Botón destacado a la derecha." },
        { name: "homeHref", type: "string", description: "Enlace del `Wordmark` por defecto." },
        { name: "brand", type: "React.ReactNode", description: "Sustituye al `Wordmark` (logo, versión, botón de menú…)." },
        { name: "actions", type: "React.ReactNode", description: "Contenido extra a la derecha, antes del `cta`." },
        { name: "linksClassName", type: "string", description: "Clases del `<nav>` de enlaces, p. ej. `hidden md:flex`." },
      ],
    },
  ],
})
