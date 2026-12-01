import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/data-table.tsx"],
  links: [{ label: "TanStack Table", href: "https://tanstack.com/table/latest/docs/api/core/column-def" }],
  imports: ["DataTable", "type ColumnDef"],
  anatomy: `
<DataTable
  data={rows}
  columns={columns}
  searchable
  selectable
  columnToggle
  pageSize={10}
/>`,
  examples: [
    { id: "basic", title: "Básica", description: "Solo `data` y `columns`." },
    { id: "full", title: "Búsqueda, selección y columnas", description: "Activa las herramientas con `searchable`, `selectable` y `columnToggle`; `cell` personaliza una celda." },
  ],
  api: [
    {
      name: "DataTable",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "data", type: "TData[]", required: true },
        { name: "columns", type: "ColumnDef<TData, TValue>[]", required: true, description: "Definiciones de TanStack Table (`accessorKey`, `header`, `cell`…)." },
        { name: "pageSize", type: "number", default: "10", description: "Filas por página." },
        { name: "searchable", type: "boolean", default: "false", description: "Campo de filtro global." },
        { name: "searchPlaceholder", type: "string" },
        { name: "selectable", type: "boolean", default: "false", description: "Columna de casillas de selección." },
        { name: "onSelectionChange", type: "(rows: TData[]) => void" },
        { name: "columnToggle", type: "boolean", default: "false", description: "Menú para mostrar u ocultar columnas." },
      ],
    },
    { name: "ColumnDef", description: "Tipo reexportado de `@tanstack/react-table`." },
  ],
})
