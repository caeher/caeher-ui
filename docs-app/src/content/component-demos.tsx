import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { toast } from "sonner"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AiActions,
  AiConversation,
  AiMessage,
  AiModelSelector,
  AiPromptInput,
  AiReasoning,
  AiSources,
  AiSuggestions,
  AiTool,
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  Checkbox,
  CheckboxGroupField,
  CodeWindow,
  ComboboxField,
  DataTable,
  DateField,
  DatePicker,
  DateRangeField,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldDescription,
  FieldLabel,
  FileField,
  Input,
  Marquee,
  MultiSelectField,
  NumberField,
  OTPField,
  PasswordField,
  Progress,
  ProjectCard,
  RadioGroupField,
  RatingField,
  SectionHeading,
  SelectField,
  SliderField,
  Switch,
  SwitchField,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TagsField,
  TextField,
  TextareaField,
  ToggleGroupField,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  type ChartConfig,
  type ColumnDef,
} from "../../../src"

type Person = { nombre: string; rol: string; años: number }

const people: Person[] = [
  { nombre: "Ana", rol: "Frontend", años: 4 },
  { nombre: "Luis", rol: "Backend", años: 6 },
  { nombre: "Marta", rol: "Datos", años: 3 },
]

const columns: ColumnDef<Person>[] = [
  { accessorKey: "nombre", header: "Nombre" },
  { accessorKey: "rol", header: "Rol" },
  { accessorKey: "años", header: "Años" },
]

const chartData = [
  { mes: "Ene", web: 40, oss: 24 },
  { mes: "Feb", web: 55, oss: 30 },
  { mes: "Mar", web: 48, oss: 42 },
  { mes: "Abr", web: 70, oss: 51 },
]

const chartConfig = {
  web: { label: "Web", color: "var(--chart-1)" },
  oss: { label: "Open source", color: "var(--chart-2)" },
} satisfies ChartConfig

function ButtonDemo() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {(["default", "secondary", "outline", "ghost", "destructive", "link"] as const).map((v) => (
          <Button key={v} variant={v}>
            {v}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">sm</Button>
        <Button>default</Button>
        <Button size="lg">lg</Button>
        <Button shape="rounded">rounded</Button>
      </div>
    </div>
  )
}

function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      {(["default", "outline", "solid", "gold", "pill", "mono"] as const).map((v) => (
        <Badge key={v} variant={v}>
          {v}
        </Badge>
      ))}
    </div>
  )
}

function AlertDemo() {
  return (
    <div className="grid gap-3">
      <Alert variant="success">
        <AlertTitle>Guardado</AlertTitle>
        <AlertDescription>Los cambios se aplicaron.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>No se pudo enviar.</AlertDescription>
      </Alert>
    </div>
  )
}

function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button size="icon" variant="outline" aria-label="Info">
          i
        </Button>
      </TooltipTrigger>
      <TooltipContent>Ayuda</TooltipContent>
    </Tooltip>
  )
}

function FormControlsDemo() {
  return (
    <div className="grid max-w-sm gap-4">
      <Field>
        <FieldLabel htmlFor="n">Nombre</FieldLabel>
        <Input id="n" placeholder="Cristian" />
        <FieldDescription>Como aparecerá en tu perfil</FieldDescription>
      </Field>
      <div className="flex items-center gap-2">
        <Checkbox id="c" defaultChecked />
        <label htmlFor="c" className="text-sm">
          Acepto novedades
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="s" />
        <label htmlFor="s" className="text-sm">
          Modo compacto
        </label>
      </div>
      <DatePicker />
    </div>
  )
}

function FieldsDemo() {
  return (
    <div className="grid max-w-md gap-5">
      <TextField label="Nombre" hint="Como aparecerá en tu perfil" placeholder="Cristian" required />
      <TextField label="Correo" type="email" error="Correo no válido" defaultValue="cristian@" />
      <PasswordField label="Contraseña" hint="Mínimo 8 caracteres" />
      <NumberField label="Cantidad" defaultValue={2} min={0} max={10} />
      <TextareaField label="Bio" maxLength={120} showCount />
      <SelectField
        label="País"
        placeholder="Elige un país"
        options={[
          { value: "sv", label: "El Salvador" },
          { value: "mx", label: "México" },
        ]}
      />
      <ComboboxField
        label="Ciudad"
        options={[
          { value: "ss", label: "San Salvador" },
          { value: "sa", label: "Santa Ana" },
        ]}
      />
      <MultiSelectField
        label="Lenguajes"
        options={[
          { value: "ts", label: "TypeScript" },
          { value: "php", label: "PHP" },
          { value: "py", label: "Python" },
        ]}
      />
      <TagsField label="Etiquetas" hint="Enter o coma para añadir" />
      <DateField label="Nacimiento" />
      <DateRangeField label="Vacaciones" />
      <RadioGroupField
        label="Plan"
        defaultValue="a"
        options={[
          { value: "a", label: "Básico", description: "Gratis" },
          { value: "b", label: "Pro", description: "Para equipos" },
        ]}
      />
      <CheckboxGroupField
        label="Intereses"
        optionsLayout="row"
        options={[
          { value: "w", label: "Web" },
          { value: "o", label: "Open source" },
        ]}
      />
      <ToggleGroupField
        label="Vista"
        defaultValue="l"
        options={[
          { value: "l", label: "Lista" },
          { value: "g", label: "Cuadrícula" },
        ]}
      />
      <SliderField label="Volumen" defaultValue={[40]} showValue />
      <RatingField label="Valoración" defaultValue={3} />
      <OTPField label="Código" groups={[3, 3]} hint="Te lo enviamos por correo" />
      <FileField label="Adjuntos" dropzone multiple />
    </div>
  )
}

function FieldsRowDemo() {
  return (
    <div className="grid max-w-2xl gap-5">
      <TextField orientation="row" label="Nombre" hint="Visible en tu perfil" />
      <SelectField
        orientation="row"
        label="Idioma"
        options={[
          { value: "es", label: "Español" },
          { value: "en", label: "English" },
        ]}
      />
      <SwitchField orientation="row" label="Notificaciones" hint="Avisos por correo" />
      <SliderField orientation="row" label="Brillo" defaultValue={[60]} showValue error="Demasiado alto" />
    </div>
  )
}

function TabsDemo() {
  return (
    <Tabs defaultValue="all">
      <TabsList>
        <TabsTrigger value="all">Todos</TabsTrigger>
        <TabsTrigger value="web">Web</TabsTrigger>
      </TabsList>
      <TabsContent value="all">Todos los proyectos</TabsContent>
      <TabsContent value="web">Apps web</TabsContent>
    </Tabs>
  )
}

function CardDemo() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Proyectos</CardTitle>
        <CardDescription>Todos los proyectos</CardDescription>
      </CardHeader>
      <CardContent>Contenido</CardContent>
    </Card>
  )
}

function AccordionDemo() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="1">
        <AccordionTrigger>¿Qué es Caeher?</AccordionTrigger>
        <AccordionContent>El design system del portafolio.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="2">
        <AccordionTrigger>¿Sobre qué está construido?</AccordionTrigger>
        <AccordionContent>shadcn/ui, Radix, React 19 y Tailwind v4.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function ProgressDemo() {
  return <Progress value={65} />
}

function MarqueeDemo() {
  return <Marquee items={["React", "TypeScript", "Laravel", "Tailwind"]} />
}

function DialogDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Abrir diálogo</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Continuar?</DialogTitle>
          <DialogDescription>Esta acción se puede deshacer.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Confirmar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function ToastDemo() {
  return (
    <div>
      <Button variant="secondary" onClick={() => toast.success("Guardado", { description: "Cambios aplicados" })}>
        Mostrar toast
      </Button>
    </div>
  )
}

function DataTableDemo() {
  return <DataTable data={people} columns={columns} searchable selectable columnToggle pageSize={2} />
}

function ChartDemo() {
  return (
    <ChartContainer config={chartConfig} className="h-[260px] w-full">
      <BarChart data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="mes" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="web" fill="var(--color-web)" radius={3} />
        <Bar dataKey="oss" fill="var(--color-oss)" radius={3} />
      </BarChart>
    </ChartContainer>
  )
}

function SectionHeadingDemo() {
  return (
    <SectionHeading
      eyebrow="01 / Proyectos seleccionados"
      title="De lo que pienso a lo que construyo."
      aside="Herramientas y aplicaciones."
    />
  )
}

function ProjectCardDemo() {
  return (
    <div className="max-w-md">
      <ProjectCard
        href="#"
        num="01"
        kind="OPEN SOURCE"
        title="React Tiptap Editor"
        description="Editor de texto enriquecido."
        tags={["React", "TypeScript"]}
      />
    </div>
  )
}

function CodeWindowDemo() {
  return (
    <CodeWindow
      files={["hero.tsx", "about.ts"]}
      lines={["// Cristian Escalante", "export const developer = {", '  name: "Cristian",', "}"]}
      caret
    />
  )
}

function AiChatDemo() {
  const [busy, setBusy] = React.useState(false)
  const [msgs, setMsgs] = React.useState<string[]>([])
  return (
    <div className="h-[520px] overflow-hidden rounded-lg border border-border-card">
      <AiConversation
        input={
          <AiPromptInput
            status={busy ? "streaming" : "idle"}
            onStop={() => setBusy(false)}
            onSubmit={(t) => {
              setMsgs((m) => [...m, t])
              setBusy(true)
              setTimeout(() => setBusy(false), 1500)
            }}
            model={
              <AiModelSelector
                models={[
                  { id: "a", name: "Modelo A", badge: "Rápido" },
                  { id: "b", name: "Modelo B" },
                ]}
              />
            }
          />
        }
      >
        <AiSuggestions items={["Resume el proyecto", "¿Qué stack usas?"]} onSelect={(p) => setMsgs((m) => [...m, p])} />
        {msgs.map((m, i) => (
          <AiMessage key={i} role="user">
            {m}
          </AiMessage>
        ))}
        <AiMessage
          footer={
            <>
              <AiSources sources={[{ title: "caeher.com", url: "https://caeher.com" }]} />
              <AiActions text="Hola" />
            </>
          }
        >
          <AiReasoning duration={3}>Reviso los proyectos del portafolio.</AiReasoning>
          <AiTool name="listar_proyectos" input={{ limite: 5 }} output={["React Tiptap Editor"]} />
          <p>Construyo aplicaciones web y herramientas open source.</p>
        </AiMessage>
      </AiConversation>
    </div>
  )
}

/** Demo por slug del registro (`lib/registry.ts`). */
export const COMPONENT_DEMOS: Record<string, React.ComponentType> = {
  button: ButtonDemo,
  badge: BadgeDemo,
  alert: AlertDemo,
  tooltip: TooltipDemo,
  "form-controls": FormControlsDemo,
  fields: FieldsDemo,
  "fields-row": FieldsRowDemo,
  tabs: TabsDemo,
  card: CardDemo,
  accordion: AccordionDemo,
  progress: ProgressDemo,
  marquee: MarqueeDemo,
  dialog: DialogDemo,
  toast: ToastDemo,
  "data-table": DataTableDemo,
  chart: ChartDemo,
  "section-heading": SectionHeadingDemo,
  "project-card": ProjectCardDemo,
  "code-window": CodeWindowDemo,
  "ai-chat": AiChatDemo,
}
