# Catálogo de componentes de `@caeher/ui`

Todo se importa desde `"@caeher/ui"`. Ficha de cada uno: `https://caeher.github.io/caeher-ui/components/<slug>` (slug en kebab-case del nombre, p. ej. `AlertDialog` → `alert-dialog`).

## Base (shadcn/ui con tema Caeher)

Accordion, Alert, AlertDialog, AspectRatio, Avatar, Badge, Breadcrumb, Button, ButtonGroup, Calendar, Card, Carousel, Chart (`ChartContainer` + recharts), Checkbox, Collapsible, Combobox, Command, ContextMenu, Dialog, Drawer, DropdownMenu, Empty, Field, HoverCard, Input, InputGroup, InputOTP, Item, Kbd, Label, Menubar, NavigationMenu, Pagination, Popover, Progress, RadioGroup, Resizable, ScrollArea, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Sonner (`Toaster` + `toast`), Spinner, Switch, Table, Tabs, Textarea, Toggle, ToggleGroup, Tooltip.

Son componibles como en shadcn: `Card` → `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`; `Dialog` → `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, …

## Campos de formulario (label + control + hint + error)

- Texto: `TextField`, `EmailField`, `UrlField`, `PhoneField`, `TimeField`, `DateTimeField`, `SearchField`, `PasswordField`, `TextareaField`.
- Números y selección: `NumberField`, `SelectField` (`options` admite grupos `{ label, options }`), `ComboboxField`, `MultiSelectField`, `CheckboxField`, `CheckboxGroupField`, `RadioGroupField`, `SwitchField`, `ToggleGroupField`.
- Otros: `SliderField`, `RatingField`, `DateField`, `DateRangeField`, `OTPField`, `FileField`, `ColorField`, `TagsField`.
- Para controles propios: `FieldFrame`, `useFieldControl`.

## Datos y fechas

- `DataTable` (TanStack Table v8): `data`, `columns`, `pageSize`, `selectable`, `searchable`, `columnToggle`, `searchPlaceholder`, `onSelectionChange`. Re-exporta el tipo `ColumnDef`.
- `DatePicker`: `value`, `defaultValue`, `onChange`, `placeholder`, `disabled`.

## Tipografía

`H1`, `H2`, `H3`, `H4`, `Lead`, `P`, `Muted`, `Small`, `Blockquote`, `InlineCode`, `List`.

## Portafolio y marca

`Logo`, `Wordmark`, `Eyebrow`, `SectionHeading`, `ProjectCard`, `PrincipleCard`, `SkillGroup`, `NavBar`, `CodeWindow`.

## Movimiento

`Presence` (montaje/desmontaje animado, `show`), `Reveal` (`variant`, `delay`, `onView`), `Stagger` (`step`), `Marquee` (`items`, `speed`, `gap`). Respetan `prefers-reduced-motion`.

## IA (capa visual, sin SDK)

`AiConversation`, `AiMessage`, `AiPromptInput`, `AiModelSelector`, `AiContext`, `AiReasoning`, `AiTool`, `AiSources`, `AiCitation`, `AiCodeBlock`, `AiPlan`, `AiConfirmation`, `AiSuggestions`, `AiActions`, `AiBranch`, `AiAttachment`, `AiLoader`.

## Utilidades y hooks

`cn`, `usePresence`, `useStreamText`, `useControllableState`, `useIsMobile`.
