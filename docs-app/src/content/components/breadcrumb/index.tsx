import { AS_CHILD, defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/breadcrumb.tsx"],
  links: [SHADCN("breadcrumb")],
  imports: [
    "Breadcrumb",
    "BreadcrumbList",
    "BreadcrumbItem",
    "BreadcrumbLink",
    "BreadcrumbPage",
    "BreadcrumbSeparator",
    "BreadcrumbEllipsis",
  ],
  anatomy: `
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink />
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbEllipsis />
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage />
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  examples: [
    { id: "basic", title: "Ruta con elipsis" },
    { id: "custom-separator", title: "Separador personalizado", description: "Pasa cualquier nodo como hijo de `BreadcrumbSeparator`." },
  ],
  api: [
    { name: "Breadcrumb", extends: 'React.ComponentProps<"nav">', description: 'Incluye `aria-label="breadcrumb"`.' },
    { name: "BreadcrumbLink", extends: 'React.ComponentProps<"a">', props: [AS_CHILD] },
    { name: "BreadcrumbPage", extends: 'React.ComponentProps<"span">', description: 'Página actual, con `aria-current="page"`.' },
    { name: "BreadcrumbSeparator", extends: 'React.ComponentProps<"li">', description: "Chevron por defecto; los hijos lo sustituyen." },
    { name: "BreadcrumbEllipsis", extends: 'React.ComponentProps<"span">', description: "Indica niveles ocultos." },
  ],
})
