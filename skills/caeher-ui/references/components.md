# Catálogo de componentes de `@caeher/ui`

Todo se importa desde `"@caeher/ui"`. Ficha de cada uno: `https://caeher.github.io/caeher-ui/components/<slug>` (slug en kebab-case del nombre, p. ej. `AlertDialog` → `alert-dialog`).

## Base (shadcn/ui con tema Caeher)

Accordion, Alert, AlertDialog, AspectRatio, Avatar, Badge, Breadcrumb, Button, ButtonGroup, Calendar, Card, Carousel, Chart (`ChartContainer` + recharts), Checkbox, Collapsible, Combobox, Command, ContextMenu, Dialog, Drawer, DropdownMenu, Empty, Field, HoverCard, Input, InputGroup, InputOTP, Item, Kbd, Label, Menubar, NavigationMenu, Pagination, Popover, Progress, RadioGroup, Resizable, ScrollArea, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Sonner (`Toaster` + `toast`), Spinner, Switch, Table, Tabs, Textarea, Toggle, ToggleGroup, Tooltip.

Son componibles como en shadcn: `Card` → `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`; `Dialog` → `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, …

## Campos de formulario (label + control + hint + error)

- Texto: `TextField`, `EmailField`, `UrlField`, `PhoneField`, `TimeField`, `DateTimeField`, `SearchField`, `PasswordField`, `TextareaField`.
- Números y selección: `NumberField`, `SelectField` (`options` admite grupos `{ label, options }`), `ComboboxField`, `MultiSelectField`, `CheckboxField`, `CheckboxGroupField`, `RadioGroupField`, `SwitchField`, `ToggleGroupField`.
- Otros: `SliderField`, `RatingField`, `DateField`, `DateRangeField`, `OTPField`, `FileField`, `ColorField`, `TagsField`.
- Subida de archivos: `FileUpload` (zona con validación, miniaturas y progreso), `AvatarUpload`; hook `useFileUpload`.
- Para controles propios: `FieldFrame`, `useFieldControl`.

## Datos y fechas

- `DataTable` (TanStack Table v8): `data`, `columns`, `pageSize`, `selectable`, `searchable`, `columnToggle`, `searchPlaceholder`, `onSelectionChange`. Re-exporta el tipo `ColumnDef`.
- `DatePicker`: `value`, `defaultValue`, `onChange`, `placeholder`, `disabled`.

## Tipografía

`H1`, `H2`, `H3`, `H4`, `Lead`, `P`, `Muted`, `Small`, `Blockquote`, `InlineCode`, `List`.

## Portafolio y marca

`Logo`, `Wordmark`, `Eyebrow`, `SectionHeading`, `ProjectCard`, `PrincipleCard`, `SkillGroup`, `NavBar`, `CodeWindow`.

## Institucional (trámites, paneles y expedientes)

`Icon` + `IconProvider` (set base de 35 íconos de línea, ampliable; `useIconNames`, `ICON_NAMES`), `StatusBadge` (catálogo `STATUS_CATALOG`), `Stepper`, `ProgressRing`, `StatCard`, `StatGrid`, `Timeline`, `TimelineItem`, `DescriptionList`, `DescriptionItem`, `DocRow`, `DocList`, `PageHeader`, `LabeledDivider`. `Badge` acepta además `variant` `success | warning | info | brand` y `size="sm"`.

## Patrones

`Typeset` (o la clase `typeset`) para HTML sin clases, `Terminal` + `TerminalCommand` + `TerminalOutput`, `Tip` (tooltip en una línea, `follow`), `GooeyMenu`.

## Efectos

`NoiseOverlay` (o la clase `fx-noise`), `WaveBackground` (`colors`: `caeher | aurora | ocean | sunset` o tres colores), `Particles` (formas `textShape`, `curveShape`, `implicitShape`, `pathShape`, `pointsShape`, `imageShape`, `drawShape`), `BorderBeam`, `Meteors`, `RetroGrid`, `NeonCard`, `Ripple`, y la función `confetti()`. Los fondos requieren un padre con `fx-surface`.

## Complementos (subpaths con peer dependencies opcionales)

- `@caeher/ui/rich-text-editor` → `RichTextEditor` (Tiptap: `@tiptap/core`, `@tiptap/react`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/extensions`).
- `@caeher/ui/quill-editor` → `QuillEditor` (`quill`; importa `quill/dist/quill.snow.css` o `quill.bubble.css`).
- `@caeher/ui/event-calendar` → `EventCalendar`, `EVENT_TONES` (`@fullcalendar/*`).

## Movimiento

`Presence` (montaje/desmontaje animado, `show`), `Reveal` (`variant`, `delay`, `onView`), `Stagger` (`step`), `Marquee` (`items`, `speed`, `gap`). Respetan `prefers-reduced-motion`.

## IA (capa visual, sin SDK)

`AiConversation`, `AiMessage`, `AiResponse` (Markdown con streaming, tablas, código y citas `[n]`; hereda `streaming` de `AiMessage`), `AiPromptInput`, `AiModelSelector`, `AiContext`, `AiReasoning`, `AiTool`, `AiSources`, `AiCitation`, `AiCodeBlock`, `AiPlan`, `AiConfirmation`, `AiSuggestions`, `AiActions`, `AiBranch`, `AiAttachment`, `AiLoader`.

## Utilidades y hooks

`cn`, `usePresence`, `useStreamText`, `useControllableState`, `useIsMobile`.
