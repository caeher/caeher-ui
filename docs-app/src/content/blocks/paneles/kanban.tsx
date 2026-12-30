import * as React from "react"
import { CalendarIcon, MoreHorizontalIcon, PlusIcon } from "lucide-react"
import {
  Avatar, AvatarFallback, Badge, Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, PageHeader,
} from "@caeher/ui"

const columns = [
  { id: "todo", title: "Por hacer" },
  { id: "doing", title: "En curso" },
  { id: "review", title: "En revisión" },
  { id: "done", title: "Hecho" },
] as const

type ColumnId = (typeof columns)[number]["id"]
type Task = { id: string; title: string; tag: string; due: string; owner: string; column: ColumnId }

const initialTasks: Task[] = [
  { id: "WEB-41", title: "Definir los textos de la página de precios", tag: "Contenido", due: "14 ene", owner: "SR", column: "todo" },
  { id: "WEB-42", title: "Medir el tiempo de carga en móvil", tag: "Rendimiento", due: "16 ene", owner: "DR", column: "todo" },
  { id: "APP-18", title: "Nuevo flujo de invitaciones", tag: "Producto", due: "12 ene", owner: "LP", column: "doing" },
  { id: "DS-07", title: "Revisar contraste de los estados", tag: "Diseño", due: "10 ene", owner: "MS", column: "review" },
  { id: "WEB-38", title: "Migrar el formulario de contacto", tag: "Desarrollo", due: "8 ene", owner: "AM", column: "done" },
]

export default function KanbanBlock() {
  const [tasks, setTasks] = React.useState(initialTasks)
  const move = (id: string, column: ColumnId) => setTasks((current) => current.map((task) => (task.id === id ? { ...task, column } : task)))

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid gap-5 p-4 @2xl:p-6">
        <PageHeader eyebrow="Sprint 24" title="Lanzamiento web" actions={<Button size="sm"><PlusIcon /> Nueva tarea</Button>} />
        {/* En pantallas estrechas las columnas se desplazan en horizontal. */}
        <div role="region" aria-label="Tablero" tabIndex={0} className="-mx-4 grid auto-cols-[minmax(15rem,1fr)] grid-flow-col gap-3 overflow-x-auto px-4 pb-2 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 @2xl:-mx-6 @2xl:px-6">
          {columns.map((column) => {
            const items = tasks.filter((task) => task.column === column.id)
            return (
              <section key={column.id} aria-label={column.title} className="grid min-h-64 content-start gap-2 rounded-lg border border-border-card bg-card p-2">
                <h3 className="flex items-center justify-between px-2 py-1.5 text-[13px]">{column.title}<span className="tabular text-text-dim">{items.length}</span></h3>
                {items.length === 0 && <p className="rounded-md border border-dashed border-border-strong px-3 py-6 text-center text-xs text-text-dim">Sin tareas</p>}
                <ul className="grid gap-2">
                  {items.map((task) => (
                    <li key={task.id} className="grid gap-3 rounded-md border border-border-card bg-background p-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm leading-snug">{task.title}</p>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button size="icon-xs" variant="ghost" aria-label={`Mover ${task.id}`}><MoreHorizontalIcon /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Mover a</DropdownMenuLabel>
                            {columns.filter((target) => target.id !== task.column).map((target) => (
                              <DropdownMenuItem key={target.id} onSelect={() => move(task.id, target.id)}>{target.title}</DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <Badge size="sm">{task.tag}</Badge>
                      <div className="flex items-center gap-3 font-mono text-[11px] text-text-dim">
                        <span>{task.id}</span>
                        <span className="flex items-center gap-1"><CalendarIcon aria-hidden className="size-3" />{task.due}</span>
                        <Avatar className="ml-auto size-6"><AvatarFallback className="bg-tag text-[10px] text-tag-foreground">{task.owner}</AvatarFallback></Avatar>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
