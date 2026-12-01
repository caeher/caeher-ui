import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { toast } from "sonner"
import {
  AiConfirmation,
  AiConversation,
  AiMessage,
  AiPlan,
  AiPromptInput,
  AiSuggestions,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  DataTable,
  Input,
  Label,
  PasswordField,
  RadioGroupField,
  SelectField,
  SwitchField,
  TextField,
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupField,
  useStreamText,
  type ChartConfig,
  type ColumnDef,
} from "../../../../src"

/* ───────────── Métricas con gráfica ───────────── */

const VISITS = {
  "7d": [
    { d: "Lun", visitas: 420, descargas: 180 },
    { d: "Mar", visitas: 510, descargas: 220 },
    { d: "Mié", visitas: 480, descargas: 260 },
    { d: "Jue", visitas: 620, descargas: 300 },
    { d: "Vie", visitas: 700, descargas: 340 },
    { d: "Sáb", visitas: 560, descargas: 290 },
    { d: "Dom", visitas: 640, descargas: 380 },
  ],
  "30d": [
    { d: "S1", visitas: 2900, descargas: 1300 },
    { d: "S2", visitas: 3400, descargas: 1500 },
    { d: "S3", visitas: 3100, descargas: 1720 },
    { d: "S4", visitas: 4200, descargas: 2100 },
  ],
}

const metricsConfig = {
  visitas: { label: "Visitas", color: "var(--chart-1)" },
  descargas: { label: "Descargas", color: "var(--chart-2)" },
} satisfies ChartConfig

export function MetricsDemo() {
  const [range, setRange] = React.useState<keyof typeof VISITS>("7d")
  const data = VISITS[range]
  const total = data.reduce((s, x) => s + x.descargas, 0)
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="grid gap-1">
          <CardDescription>Descargas npm</CardDescription>
          <CardTitle className="text-3xl tabular-nums">{total.toLocaleString("es")}</CardTitle>
          <Badge variant="mono" className="w-fit">
            +12,4 %
          </Badge>
        </div>
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          value={range}
          onValueChange={(v) => v && setRange(v as keyof typeof VISITS)}
          aria-label="Rango"
        >
          <ToggleGroupItem value="7d">7 d</ToggleGroupItem>
          <ToggleGroupItem value="30d">30 d</ToggleGroupItem>
        </ToggleGroup>
      </CardHeader>
      <CardContent>
        <ChartContainer config={metricsConfig} className="h-[180px] w-full">
          <AreaChart data={data} margin={{ left: 4, right: 4 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="d" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
            <Area dataKey="visitas" type="monotone" fill="var(--color-visitas)" fillOpacity={0.15} stroke="var(--color-visitas)" />
            <Area dataKey="descargas" type="monotone" fill="var(--color-descargas)" fillOpacity={0.25} stroke="var(--color-descargas)" />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

/* ───────────── Formulario de cuenta ───────────── */

export function AccountFormDemo() {
  const [email, setEmail] = React.useState("cristian@")
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Crear cuenta</CardTitle>
        <CardDescription>
          Campos de <code className="font-mono text-xs">fields/*</code> con etiqueta, ayuda y error.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="landing-account"
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (invalid) return
            toast.success("Cuenta creada", { description: email })
          }}
        >
          <TextField label="Nombre" placeholder="Cristian Escalante" required />
          <TextField
            label="Correo"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={invalid ? "Correo no válido" : undefined}
          />
          <PasswordField label="Contraseña" hint="Mínimo 8 caracteres" />
          <SelectField
            label="País"
            placeholder="Elige un país"
            options={[
              { value: "sv", label: "El Salvador" },
              { value: "mx", label: "México" },
              { value: "es", label: "España" },
            ]}
          />
        </form>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button type="reset" form="landing-account" variant="ghost" onClick={() => setEmail("")}>
          Limpiar
        </Button>
        <Button type="submit" form="landing-account">
          Crear cuenta
        </Button>
      </CardFooter>
    </Card>
  )
}

/* ───────────── Ajustes de notificaciones ───────────── */

export function NotificationsDemo() {
  const [enabled, setEnabled] = React.useState(true)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notificaciones</CardTitle>
        <CardDescription>Elige cómo y cuándo te avisamos.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <SwitchField
          label="Activar notificaciones"
          hint="Puedes pausarlas cuando quieras"
          checked={enabled}
          onCheckedChange={setEnabled}
        />
        <SwitchField label="Correos de producto" defaultChecked disabled={!enabled} />
        <SwitchField label="Menciones en comentarios" disabled={!enabled} />
        <RadioGroupField
          label="Frecuencia"
          defaultValue="daily"
          disabled={!enabled}
          options={[
            { value: "instant", label: "Al momento" },
            { value: "daily", label: "Resumen diario" },
            { value: "weekly", label: "Resumen semanal" },
          ]}
        />
      </CardContent>
    </Card>
  )
}

/* ───────────── Chat IA ───────────── */

const ANSWER =
  "Caeher UI es una librería React 19 sobre shadcn/ui con Tailwind v4. Incluye campos de formulario, tablas de datos, gráficas, animaciones y componentes para interfaces de IA."

type Turn = { id: number; role: "user" | "assistant"; text: string }

function StreamingAnswer({ text, onDone }: { text: string; onDone: () => void }) {
  const out = useStreamText(text, { onDone })
  return (
    <AiMessage streaming={out.length < text.length}>
      <p>{out}</p>
    </AiMessage>
  )
}

export function AiChatDemo() {
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [busy, setBusy] = React.useState(false)
  const nextId = React.useRef(0)

  const ask = (q: string) => {
    if (!q.trim() || busy) return
    setTurns((t) => [...t, { id: nextId.current++, role: "user", text: q }, { id: nextId.current++, role: "assistant", text: ANSWER }])
    setBusy(true)
  }

  const last = turns[turns.length - 1]
  return (
    <div className="h-[440px] overflow-hidden rounded-xl border border-border-card bg-card">
      <AiConversation
        label="Chat de ejemplo"
        input={<AiPromptInput status={busy ? "streaming" : "idle"} onStop={() => setBusy(false)} onSubmit={ask} placeholder="Pregunta algo…" />}
      >
        {turns.length === 0 && (
          <AiSuggestions items={["¿Qué es Caeher UI?", "¿Qué componentes incluye?"]} onSelect={(p) => ask(String(p))} />
        )}
        {turns.map((t) =>
          t.role === "user" ? (
            <AiMessage key={t.id} role="user">
              {t.text}
            </AiMessage>
          ) : t === last && busy ? (
            <StreamingAnswer key={t.id} text={t.text} onDone={() => setBusy(false)} />
          ) : (
            <AiMessage key={t.id}>
              <p>{t.text}</p>
            </AiMessage>
          )
        )}
      </AiConversation>
    </div>
  )
}

/* ───────────── Agente IA: plan + confirmación ───────────── */

export function AiAgentDemo() {
  const [status, setStatus] = React.useState<"pending" | "approved" | "rejected">("pending")
  return (
    <div className="grid gap-3">
      <AiPlan
        title="Publicar versión 0.3.0"
        steps={[
          { title: "Ejecutar tests", status: "done" },
          { title: "Generar changelog", status: "done" },
          { title: "Publicar en npm", description: "Requiere tu aprobación", status: status === "approved" ? "done" : "current" },
        ]}
      />
      <AiConfirmation
        title="npm publish"
        description="Se publicará @caeher/ui@0.3.0 en el registro público."
        status={status}
        onStatusChange={setStatus}
        approveLabel="Publicar"
      />
      {status !== "pending" && (
        <Button variant="link" size="sm" className="w-fit px-0" onClick={() => setStatus("pending")}>
          Reiniciar demo
        </Button>
      )}
    </div>
  )
}

/* ───────────── Tabla de datos ───────────── */

type Member = { nombre: string; rol: string; estado: string }

const MEMBERS: Member[] = [
  { nombre: "Ana Ramírez", rol: "Frontend", estado: "Activo" },
  { nombre: "Luis Pérez", rol: "Backend", estado: "Activo" },
  { nombre: "Marta Gómez", rol: "Datos", estado: "Invitado" },
  { nombre: "Jorge Díaz", rol: "Diseño", estado: "Activo" },
  { nombre: "Sofía León", rol: "QA", estado: "Pausado" },
]

const MEMBER_COLUMNS: ColumnDef<Member>[] = [
  { accessorKey: "nombre", header: "Nombre" },
  { accessorKey: "rol", header: "Rol" },
  {
    accessorKey: "estado",
    header: "Estado",
    cell: ({ getValue }) => <Badge variant={getValue() === "Activo" ? "default" : "outline"}>{String(getValue())}</Badge>,
  },
]

export function DataTableDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Equipo</CardTitle>
        <CardDescription>Búsqueda, selección y paginación.</CardDescription>
      </CardHeader>
      <CardContent>
        <DataTable data={MEMBERS} columns={MEMBER_COLUMNS} searchable selectable pageSize={3} />
      </CardContent>
    </Card>
  )
}

/* ───────────── Zona de peligro ───────────── */

export function DangerZoneDemo() {
  const [confirm, setConfirm] = React.useState("")
  const name = "caeher-ui"
  return (
    <Card className="border-destructive/40">
      <CardHeader>
        <CardTitle>Zona de peligro</CardTitle>
        <CardDescription>Eliminar el proyecto borra todos sus datos de forma permanente.</CardDescription>
      </CardHeader>
      <CardFooter>
        <AlertDialog onOpenChange={(open) => !open && setConfirm("")}>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Eliminar proyecto</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Eliminar {name}?</AlertDialogTitle>
              <AlertDialogDescription>Esta acción no se puede deshacer.</AlertDialogDescription>
            </AlertDialogHeader>
            <div className="grid gap-2">
              <Label htmlFor="landing-confirm">
                Escribe <b className="font-mono">{name}</b> para confirmar
              </Label>
              <Input id="landing-confirm" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="off" />
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                disabled={confirm !== name}
                onClick={() => toast("Proyecto eliminado (demo)", { description: "No se borró nada de verdad." })}
              >
                Eliminar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  )
}

/* ───────────── Playground de Button ───────────── */

const VARIANTS = ["default", "secondary", "outline", "ghost", "destructive"] as const
const SIZES = ["sm", "default", "lg"] as const

export function ButtonPlaygroundDemo() {
  const [variant, setVariant] = React.useState<(typeof VARIANTS)[number]>("default")
  const [size, setSize] = React.useState<(typeof SIZES)[number]>("default")
  const [label, setLabel] = React.useState("Guardar cambios")
  const code = `<Button${variant !== "default" ? ` variant="${variant}"` : ""}${size !== "default" ? ` size="${size}"` : ""}>${label}</Button>`
  return (
    <Card>
      <CardHeader>
        <CardTitle>Playground · Button</CardTitle>
        <CardDescription>Cambia las props y mira el resultado en vivo.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid min-h-28 place-items-center rounded-lg border border-dashed border-border-card bg-background p-6">
          <Button variant={variant} size={size} onClick={() => toast(label || "Botón")}>
            {label || "Botón"}
          </Button>
        </div>
        <SelectField
          label="variant"
          value={variant}
          onValueChange={(v) => setVariant(v as typeof variant)}
          options={VARIANTS.map((v) => ({ value: v, label: v }))}
        />
        <ToggleGroupField
          label="size"
          size="sm"
          value={size}
          onValueChange={(v) => typeof v === "string" && v && setSize(v as typeof size)}
          options={SIZES.map((v) => ({ value: v, label: v }))}
        />
        <TextField label="children" value={label} onChange={(e) => setLabel(e.target.value)} />
        <pre className="overflow-x-auto rounded-lg border border-border-card bg-background px-3 py-2 font-mono text-xs text-foreground">
          {code}
        </pre>
      </CardContent>
    </Card>
  )
}
