import { describe, expect, it } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import * as UI from "../src"
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Alert, AlertDescription, AlertTitle, Avatar, AvatarFallback,
  Badge, Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, Button, ButtonGroup, Card, CardContent, CardHeader, CardTitle,
  Checkbox, CodeWindow, DataTable, DatePicker, Dialog, DialogContent, DialogDescription, DialogTitle, Empty, EmptyHeader, EmptyTitle,
  Eyebrow, Field, FieldLabel, Input, Kbd, Label, Logo, Marquee, NavBar, Presence, Progress, ProjectCard, Reveal, SectionHeading,
  Separator, Skeleton, Spinner, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList,
  TabsTrigger, Textarea, Wordmark, H1, P, Stagger, buttonVariants, ChartContainer,
} from "../src"

describe("exportaciones", () => {
  it("ningún export público es undefined", () => {
    const missing = Object.entries(UI).filter(([, v]) => v === undefined).map(([k]) => k)
    expect(missing).toEqual([])
  })
  it("expone el catálogo completo", () => {
    const names = ["Accordion", "AlertDialog", "Alert", "AspectRatio", "Avatar", "Badge", "Breadcrumb", "Button", "ButtonGroup", "Calendar", "Card", "Carousel",
      "ChartContainer", "Checkbox", "Collapsible", "Combobox", "Command", "ContextMenu", "DataTable", "DatePicker", "Dialog", "Drawer", "DropdownMenu", "Empty",
      "Field", "HoverCard", "Input", "InputGroup", "InputOTP", "Item", "Kbd", "Label", "Logo", "Marquee", "Menubar", "NavBar", "NavigationMenu", "Pagination",
      "Popover", "Presence", "Progress", "ProjectCard", "RadioGroup", "ResizablePanelGroup", "Reveal", "ScrollArea", "Select", "Separator", "Sheet", "Sidebar",
      "Skeleton", "Slider", "Spinner", "Stagger", "Switch", "Table", "Tabs", "Textarea", "Toaster", "Toggle", "ToggleGroup", "Tooltip", "Wordmark"]
    for (const n of names) expect(n in UI, n).toBe(true)
  })
})

describe("render", () => {
  it("Button: variantes y forma", () => {
    render(
      <>
        {(["default", "primary", "secondary", "outline", "ghost", "destructive", "link"] as const).map((v) => (
          <Button key={v} variant={v}>{v}</Button>
        ))}
        <Button shape="rounded" size="lg">rounded</Button>
      </>
    )
    expect(screen.getByRole("button", { name: "rounded" }).className).toContain("rounded-[4.4px]")
    expect(screen.getByRole("button", { name: "primary" }).className).toContain("bg-primary")
    expect(buttonVariants({ variant: "outline" })).toContain("border-input")
    cleanup()
  })

  it("Button asChild renderiza un enlace", () => {
    render(<Button asChild><a href="/x">ir</a></Button>)
    expect(screen.getByRole("link", { name: "ir" }).getAttribute("href")).toBe("/x")
    cleanup()
  })

  it("Badge y Alert aceptan las variantes del sistema", () => {
    render(
      <>
        {(["default", "outline", "solid", "gold", "pill", "mono"] as const).map((v) => <Badge key={v} variant={v}>{v}</Badge>)}
        <Alert variant="success"><AlertTitle>Hecho</AlertTitle><AlertDescription>ok</AlertDescription></Alert>
      </>
    )
    expect(screen.getByText("gold").className).toContain("text-ring")
    expect(screen.getByRole("alert")).toBeTruthy()
    cleanup()
  })

  it("formularios", () => {
    render(
      <>
        <Field><FieldLabel htmlFor="n">Nombre</FieldLabel><Input id="n" /></Field>
        <Textarea aria-label="msg" /><Label>l</Label><Checkbox aria-label="c" /><Switch aria-label="s" />
      </>
    )
    expect(screen.getByLabelText("Nombre")).toBeTruthy()
    expect(screen.getByRole("switch")).toBeTruthy()
    cleanup()
  })

  it("contenido", () => {
    render(
      <>
        <Card><CardHeader><CardTitle>T</CardTitle></CardHeader><CardContent>c</CardContent></Card>
        <Accordion type="single" collapsible><AccordionItem value="a"><AccordionTrigger>q</AccordionTrigger><AccordionContent>r</AccordionContent></AccordionItem></Accordion>
        <Tabs defaultValue="a"><TabsList><TabsTrigger value="a">A</TabsTrigger></TabsList><TabsContent value="a">panel</TabsContent></Tabs>
        <Table><TableHeader><TableRow><TableHead>h</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>d</TableCell></TableRow></TableBody></Table>
        <Avatar><AvatarFallback>CE</AvatarFallback></Avatar><Kbd>⌘K</Kbd><Separator /><Skeleton /><Spinner /><Progress value={40} />
        <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbPage>x</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
        <ButtonGroup><Button>a</Button></ButtonGroup>
        <Empty><EmptyHeader><EmptyTitle>Vacío</EmptyTitle></EmptyHeader></Empty>
      </>
    )
    expect(screen.getByText("panel")).toBeTruthy()
    cleanup()
  })

  it("Dialog abierto", () => {
    render(<Dialog open><DialogContent><DialogTitle>Título</DialogTitle><DialogDescription>desc</DialogDescription></DialogContent></Dialog>)
    expect(screen.getByRole("dialog")).toBeTruthy()
    cleanup()
  })

  it("DataTable ordena, filtra y pagina", () => {
    const data = [{ n: "Ana" }, { n: "Luis" }, { n: "Marta" }]
    render(<DataTable data={data} columns={[{ accessorKey: "n", header: "Nombre" }]} searchable selectable pageSize={2} />)
    expect(screen.getByText("Ana")).toBeTruthy()
    expect(screen.queryByText("Marta")).toBeNull() // segunda página
    expect(screen.getByText(/Página 1 de 2/)).toBeTruthy()
    cleanup()
  })

  it("componentes propios", () => {
    render(
      <>
        <Logo variant="lockup" animated /><Wordmark /><Eyebrow dot>01 / Proyectos</Eyebrow>
        <SectionHeading eyebrow="01" title="Título" aside="nota" />
        <ProjectCard title="Proyecto" num="01" tags={["React"]} href="/p" />
        <CodeWindow files={["a.ts"]} lines={['const x = "y"', "export default x"]} caret />
        <NavBar links={[{ label: "Inicio", href: "/" }]} cta={{ label: "Hablemos", href: "/c" }} />
        <Marquee items={["a", "b"]} /><Reveal>r</Reveal><Stagger><span>1</span><span>2</span></Stagger>
        <Presence show>p</Presence><H1>h</H1><P>p</P><DatePicker />
        <UI.Calendar mode="single" />
      </>
    )
    expect(screen.getByText("Proyecto")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Hablemos" })).toBeTruthy()
    cleanup()
  })

  it("ChartContainer monta sin errores", () => {
    render(<ChartContainer config={{ a: { label: "A", color: "var(--chart-1)" } }}><div /></ChartContainer>)
    cleanup()
  })
})
