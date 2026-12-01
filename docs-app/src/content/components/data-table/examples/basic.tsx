import { DataTable, type ColumnDef } from "@caeher/ui"

type Person = { nombre: string; rol: string; años: number }

const data: Person[] = [
  { nombre: "Ana", rol: "Frontend", años: 4 },
  { nombre: "Luis", rol: "Backend", años: 6 },
  { nombre: "Marta", rol: "Datos", años: 3 },
]

const columns: ColumnDef<Person>[] = [
  { accessorKey: "nombre", header: "Nombre" },
  { accessorKey: "rol", header: "Rol" },
  { accessorKey: "años", header: "Años" },
]

export default function DataTableBasic() {
  return <DataTable data={data} columns={columns} className="w-full" />
}
