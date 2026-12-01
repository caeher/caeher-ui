import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/table.tsx"],
  links: [SHADCN("table")],
  imports: ["Table", "TableCaption", "TableHeader", "TableBody", "TableFooter", "TableRow", "TableHead", "TableCell"],
  anatomy: `
<Table>
  <TableCaption />
  <TableHeader>
    <TableRow>
      <TableHead />
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell />
    </TableRow>
  </TableBody>
  <TableFooter />
</Table>`,
  examples: [{ id: "basic", title: "Facturas", description: "Para ordenar, filtrar o paginar usa `DataTable`." }],
  api: [
    { name: "Table", extends: 'React.ComponentProps<"table">', description: "Se envuelve en un contenedor con scroll horizontal." },
    { name: "TableHeader / TableBody / TableFooter", extends: "thead / tbody / tfoot" },
    { name: "TableRow / TableHead / TableCell", extends: "tr / th / td" },
    { name: "TableCaption", extends: 'React.ComponentProps<"caption">' },
  ],
})
