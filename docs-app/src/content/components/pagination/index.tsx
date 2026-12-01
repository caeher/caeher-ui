import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/pagination.tsx"],
  links: [SHADCN("pagination")],
  imports: ["Pagination", "PaginationContent", "PaginationItem", "PaginationLink", "PaginationPrevious", "PaginationNext", "PaginationEllipsis"],
  anatomy: `
<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink isActive />
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext />
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
  examples: [{ id: "basic", title: "Paginación controlada" }],
  api: [
    { name: "Pagination", extends: 'React.ComponentProps<"nav">', description: 'Incluye `aria-label="pagination"`.' },
    {
      name: "PaginationLink",
      extends: 'React.ComponentProps<"a">',
      props: [
        { name: "isActive", type: "boolean", description: 'Página actual: estilo `outline` y `aria-current="page"`.' },
        { name: "size", type: 'ButtonProps["size"]', default: '"icon"' },
      ],
    },
    { name: "PaginationPrevious / PaginationNext", extends: "PaginationLink", description: "Enlaces con flecha y texto." },
    { name: "PaginationEllipsis", extends: 'React.ComponentProps<"span">' },
  ],
})
