import * as React from "react"
import { DownloadIcon, PlusIcon } from "lucide-react"
import { Button, DataTable, PageHeader, StatusBadge, ToggleGroup, ToggleGroupItem, formatMoney, type ColumnDef } from "@caeher/ui"

type Customer = { name: string; email: string; plan: string; status: "activo" | "pendiente" | "cerrado"; total: number }

const customers: Customer[] = [
  { name: "Estudio Norte", email: "hola@norte.example", plan: "Equipo", status: "activo", total: 2880 },
  { name: "Lucía Paredes", email: "lucia@example.com", plan: "Pro", status: "activo", total: 216 },
  { name: "Taller Lumen", email: "admin@lumen.example", plan: "Equipo", status: "pendiente", total: 960 },
  { name: "Andrés Molina", email: "andres@example.com", plan: "Pro", status: "activo", total: 180 },
  { name: "Atlas Editorial", email: "cuentas@atlas.example", plan: "Equipo", status: "cerrado", total: 1440 },
  { name: "Sofía Rivas", email: "sofia@example.com", plan: "Starter", status: "activo", total: 0 },
  { name: "Órbita Labs", email: "equipo@orbita.example", plan: "Equipo", status: "activo", total: 3360 },
  { name: "Mario Linares", email: "mario@example.com", plan: "Pro", status: "pendiente", total: 54 },
]

const columns: ColumnDef<Customer>[] = [
  {
    accessorKey: "name",
    header: "Cliente",
    cell: ({ row }) => (
      <div className="grid">
        <span className="text-foreground">{row.original.name}</span>
        <span className="text-xs text-text-dim">{row.original.email}</span>
      </div>
    ),
  },
  { accessorKey: "plan", header: "Plan" },
  { accessorKey: "status", header: "Estado", cell: ({ row }) => <StatusBadge status={row.original.status} size="sm" /> },
  { accessorKey: "total", header: "Facturado", cell: ({ row }) => <span className="tabular">{formatMoney(row.original.total)}</span> },
]

const filters = [
  { value: "todos", label: "Todos" },
  { value: "activo", label: "Activos" },
  { value: "pendiente", label: "Pendientes" },
  { value: "cerrado", label: "Cerrados" },
]

export default function CustomersTableBlock() {
  const [filter, setFilter] = React.useState("todos")
  const [selected, setSelected] = React.useState(0)
  const rows = React.useMemo(() => customers.filter((customer) => filter === "todos" || customer.status === filter), [filter])

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 p-4 @2xl:p-6">
        <PageHeader
          title="Clientes"
          description={`${customers.length} cuentas en tu espacio.`}
          actions={
            <>
              <Button variant="outline" size="sm" disabled={!selected}><DownloadIcon /> Exportar{selected > 0 && ` (${selected})`}</Button>
              <Button size="sm"><PlusIcon /> Añadir cliente</Button>
            </>
          }
        />
        <ToggleGroup type="single" variant="outline" size="sm" value={filter} onValueChange={(value) => value && setFilter(value)} aria-label="Filtrar por estado">
          {filters.map((item) => <ToggleGroupItem key={item.value} value={item.value}>{item.label}</ToggleGroupItem>)}
        </ToggleGroup>
        {/* `key` reinicia página y selección al cambiar de filtro. */}
        <DataTable key={filter} data={rows} columns={columns} pageSize={5} searchable selectable searchPlaceholder="Buscar cliente…" onSelectionChange={(items) => setSelected(items.length)} />
      </div>
    </div>
  )
}
