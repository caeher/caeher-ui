import * as React from "react"
import { Badge, DataTable, type ColumnDef } from "@caeher/ui"

type Project = { nombre: string; estado: "activo" | "archivado"; estrellas: number }

const data: Project[] = [
  { nombre: "caeher-ui", estado: "activo", estrellas: 128 },
  { nombre: "react-tiptap-editor", estado: "activo", estrellas: 342 },
  { nombre: "portfolio", estado: "activo", estrellas: 41 },
  { nombre: "laravel-starter", estado: "archivado", estrellas: 17 },
  { nombre: "dotfiles", estado: "archivado", estrellas: 9 },
]

const columns: ColumnDef<Project>[] = [
  { accessorKey: "nombre", header: "Proyecto" },
  {
    accessorKey: "estado",
    header: "Estado",
    cell: ({ row }) => (
      <Badge variant={row.original.estado === "activo" ? "gold" : "outline"}>{row.original.estado}</Badge>
    ),
  },
  { accessorKey: "estrellas", header: "Estrellas" },
]

export default function DataTableFull() {
  const [selected, setSelected] = React.useState<Project[]>([])
  return (
    <div className="grid w-full gap-3">
      <DataTable
        data={data}
        columns={columns}
        searchable
        searchPlaceholder="Buscar proyecto…"
        selectable
        columnToggle
        pageSize={3}
        onSelectionChange={setSelected}
      />
      <p className="text-xs text-muted-foreground">Seleccionados: {selected.map((p) => p.nombre).join(", ") || "ninguno"}</p>
    </div>
  )
}
