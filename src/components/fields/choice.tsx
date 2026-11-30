import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon, StarIcon, XIcon } from "lucide-react"

import { useControllableState } from "../../hooks/use-controllable-state"
import { cn } from "../../lib/utils"
import { Button } from "../ui/button"
import { Checkbox } from "../ui/checkbox"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command"
import { Label } from "../ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "../ui/select"
import { Slider } from "../ui/slider"
import { Switch } from "../ui/switch"
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group"
import { FieldFrame, splitField, useFieldControl, type FieldBaseProps } from "./frame"

/* ───────────── SelectField ───────────── */

type SelectOption = { value: string; label: React.ReactNode; disabled?: boolean }
type SelectOptionGroup = { label: string; options: SelectOption[] }

type SelectFieldProps = FieldBaseProps & {
  options: Array<SelectOption | SelectOptionGroup>
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  name?: string
  size?: "sm" | "default"
  /** Clases del botón. */
  className?: string
}

/** Select nativo-accesible (Radix) con soporte de grupos. */
function SelectField(props: SelectFieldProps) {
  const [base, { options, value, defaultValue, onValueChange, placeholder = "Selecciona…", name, size, className }] = splitField(props)
  const f = useFieldControl(base)
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <Select value={value} defaultValue={defaultValue} onValueChange={onValueChange} name={name} required={base.required} disabled={base.disabled}>
        <SelectTrigger {...f.control} size={size} className={cn("w-full", className)}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((o, i) =>
            "options" in o ? (
              <SelectGroup key={i}>
                <SelectLabel>{o.label}</SelectLabel>
                {o.options.map((x) => <SelectItem key={x.value} value={x.value} disabled={x.disabled}>{x.label}</SelectItem>)}
              </SelectGroup>
            ) : (
              <SelectItem key={o.value} value={o.value} disabled={o.disabled}>{o.label}</SelectItem>
            )
          )}
        </SelectContent>
      </Select>
    </FieldFrame>
  )
}

/* ───────────── ComboboxField / MultiSelectField ───────────── */

type ComboboxOption = { value: string; label: string; disabled?: boolean }

type ComboboxFieldProps = FieldBaseProps & {
  options: ComboboxOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  /** Permite limpiar la selección al elegir de nuevo la misma opción. */
  clearable?: boolean
  name?: string
  className?: string
}

/** Lista desplegable con búsqueda (selección única). */
function ComboboxField(props: ComboboxFieldProps) {
  const [base, { options, value, defaultValue = "", onValueChange, placeholder = "Selecciona…", searchPlaceholder = "Buscar…", emptyText = "Sin resultados.", clearable = true, name, className }] = splitField(props)
  const f = useFieldControl(base)
  const [open, setOpen] = React.useState(false)
  const [val, setVal] = useControllableState(value, defaultValue, onValueChange)
  const current = options.find((o) => o.value === val)
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button {...f.control} type="button" variant="outline" role="combobox" aria-expanded={open} disabled={base.disabled} data-empty={!current} className={cn("w-full justify-between font-normal data-[empty=true]:text-muted-foreground aria-invalid:border-destructive", className)}>
            <span className="truncate">{current?.label ?? placeholder}</span>
            <ChevronsUpDownIcon className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((o) => (
                  <CommandItem key={o.value} value={o.value} keywords={[o.label]} disabled={o.disabled} onSelect={() => { setVal(clearable && o.value === val ? "" : o.value); setOpen(false) }}>
                    {o.label}
                    <CheckIcon className={cn("ml-auto", o.value === val ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {name && <input type="hidden" name={name} value={val} />}
    </FieldFrame>
  )
}

type MultiSelectFieldProps = Omit<ComboboxFieldProps, "value" | "defaultValue" | "onValueChange" | "clearable"> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Cuántas etiquetas mostrar antes de «+n». */
  maxBadges?: number
}

/** Lista desplegable con búsqueda y selección múltiple. */
function MultiSelectField(props: MultiSelectFieldProps) {
  const [base, { options, value, defaultValue = [], onValueChange, placeholder = "Selecciona…", searchPlaceholder = "Buscar…", emptyText = "Sin resultados.", maxBadges = 3, name, className }] = splitField(props)
  const f = useFieldControl(base)
  const [open, setOpen] = React.useState(false)
  const [vals, setVals] = useControllableState<string[]>(value, defaultValue, onValueChange)
  const selected = vals.map((v) => options.find((o) => o.value === v)).filter((o): o is ComboboxOption => !!o)
  const toggle = (v: string) => setVals(vals.includes(v) ? vals.filter((x) => x !== v) : [...vals, v])
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button {...f.control} type="button" variant="outline" role="combobox" aria-expanded={open} disabled={base.disabled} data-empty={!selected.length} className={cn("h-auto min-h-9 w-full justify-between font-normal data-[empty=true]:text-muted-foreground aria-invalid:border-destructive", className)}>
            <span className="flex flex-wrap gap-1">
              {selected.length === 0 && placeholder}
              {selected.slice(0, maxBadges).map((o) => (
                <span key={o.value} className="inline-flex h-5 items-center rounded-sm bg-tag px-1.5 text-xs font-medium text-tag-foreground">{o.label}</span>
              ))}
              {selected.length > maxBadges && <span className="inline-flex h-5 items-center rounded-sm bg-tag px-1.5 text-xs text-tag-foreground">+{selected.length - maxBadges}</span>}
            </span>
            <ChevronsUpDownIcon className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((o) => (
                  <CommandItem key={o.value} value={o.value} keywords={[o.label]} disabled={o.disabled} onSelect={() => toggle(o.value)}>
                    {o.label}
                    <CheckIcon className={cn("ml-auto", vals.includes(o.value) ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
          {selected.length > 0 && (
            <button type="button" onClick={() => setVals([])} className="flex w-full cursor-pointer items-center justify-center gap-1.5 border-t border-border py-2 text-xs text-text-soft hover:text-foreground">
              <XIcon className="size-3" /> Limpiar selección
            </button>
          )}
        </PopoverContent>
      </Popover>
      {name && vals.map((v) => <input key={v} type="hidden" name={name} value={v} />)}
    </FieldFrame>
  )
}

/* ───────────── CheckboxField / SwitchField ───────────── */

type CheckboxFieldProps = Omit<React.ComponentProps<typeof Checkbox>, "id" | "required" | "disabled"> & FieldBaseProps

/** Casilla con etiqueta, hint y error. */
function CheckboxField(props: CheckboxFieldProps) {
  const [base, box] = splitField(props)
  const f = useFieldControl(base)
  return (
    <FieldFrame {...f.frame} labelFor={f.id} inline>
      <Checkbox {...box} {...f.control} required={base.required} disabled={base.disabled} />
    </FieldFrame>
  )
}

type SwitchFieldProps = Omit<React.ComponentProps<typeof Switch>, "id" | "required" | "disabled"> & FieldBaseProps

/** Interruptor con etiqueta, hint y error. Útil con `orientation="row"`. */
function SwitchField(props: SwitchFieldProps) {
  const [base, sw] = splitField(props)
  const f = useFieldControl(base)
  return (
    <FieldFrame {...f.frame} labelFor={f.id} inline>
      <Switch {...sw} {...f.control} required={base.required} disabled={base.disabled} />
    </FieldFrame>
  )
}

/* ───────────── Grupos de opciones ───────────── */

type ChoiceOption = { value: string; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean }
type OptionsLayout = "col" | "row"

const layoutCls = (l: OptionsLayout) => (l === "row" ? "flex flex-wrap gap-x-5 gap-y-2.5" : "grid gap-2.5")

function OptionRow({ id, label, description, children }: { id: string; label: React.ReactNode; description?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="pt-px">{children}</span>
      <div className="grid gap-0.5">
        <Label htmlFor={id} className="font-normal">{label}</Label>
        {description && <span className="text-[0.8125rem] text-text-soft">{description}</span>}
      </div>
    </div>
  )
}

type CheckboxGroupFieldProps = FieldBaseProps & {
  options: ChoiceOption[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Disposición de las opciones. */
  optionsLayout?: OptionsLayout
  name?: string
}

/** Varias casillas con valor de tipo `string[]`. */
function CheckboxGroupField(props: CheckboxGroupFieldProps) {
  const [base, { options, value, defaultValue = [], onValueChange, optionsLayout = "col", name }] = splitField(props)
  const f = useFieldControl(base)
  const [vals, setVals] = useControllableState<string[]>(value, defaultValue, onValueChange)
  return (
    <FieldFrame {...f.frame}>
      <div {...f.group} className={layoutCls(optionsLayout)}>
        {options.map((o) => {
          const oid = `${f.id}-${o.value}`
          return (
            <OptionRow key={o.value} id={oid} label={o.label} description={o.description}>
              <Checkbox
                id={oid}
                name={name}
                value={o.value}
                disabled={base.disabled || o.disabled}
                aria-invalid={f.control["aria-invalid"]}
                checked={vals.includes(o.value)}
                onCheckedChange={(c) => setVals(c === true ? [...vals, o.value] : vals.filter((x) => x !== o.value))}
              />
            </OptionRow>
          )
        })}
      </div>
    </FieldFrame>
  )
}

type RadioGroupFieldProps = FieldBaseProps & {
  options: ChoiceOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  optionsLayout?: OptionsLayout
  name?: string
}

/** Grupo de opciones excluyentes. */
function RadioGroupField(props: RadioGroupFieldProps) {
  const [base, { options, value, defaultValue, onValueChange, optionsLayout = "col", name }] = splitField(props)
  const f = useFieldControl(base)
  return (
    <FieldFrame {...f.frame}>
      <RadioGroup
        {...f.group}
        role="radiogroup"
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        name={name}
        required={base.required}
        disabled={base.disabled}
        className={layoutCls(optionsLayout)}
      >
        {options.map((o) => {
          const oid = `${f.id}-${o.value}`
          return (
            <OptionRow key={o.value} id={oid} label={o.label} description={o.description}>
              <RadioGroupItem id={oid} value={o.value} disabled={o.disabled} />
            </OptionRow>
          )
        })}
      </RadioGroup>
    </FieldFrame>
  )
}

type ToggleOption = { value: string; label?: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; "aria-label"?: string }

type ToggleGroupFieldProps = FieldBaseProps & {
  options: ToggleOption[]
  /** Permite varias opciones activas. Por defecto, una. */
  multiple?: boolean
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: string | string[]) => void
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
}

/** Botones de alternancia (control segmentado). */
function ToggleGroupField(props: ToggleGroupFieldProps) {
  const [base, { options, multiple = false, value, defaultValue, onValueChange, variant = "outline", size }] = splitField(props)
  const f = useFieldControl(base)
  const items = options.map((o) => (
    <ToggleGroupItem key={o.value} value={o.value} disabled={o.disabled} aria-label={o["aria-label"]}>
      {o.icon}{o.label}
    </ToggleGroupItem>
  ))
  const common = { ...f.group, variant, size, disabled: base.disabled }
  return (
    <FieldFrame {...f.frame}>
      {multiple ? (
        <ToggleGroup {...common} type="multiple" value={Array.isArray(value) ? value : undefined} defaultValue={Array.isArray(defaultValue) ? defaultValue : undefined} onValueChange={(v) => onValueChange?.(v)}>{items}</ToggleGroup>
      ) : (
        <ToggleGroup {...common} type="single" value={typeof value === "string" ? value : undefined} defaultValue={typeof defaultValue === "string" ? defaultValue : undefined} onValueChange={(v) => onValueChange?.(v)}>{items}</ToggleGroup>
      )}
    </FieldFrame>
  )
}

/* ───────────── SliderField ───────────── */

type SliderFieldProps = FieldBaseProps & {
  /** Un valor, o dos para un rango. */
  value?: number[]
  defaultValue?: number[]
  onValueChange?: (value: number[]) => void
  min?: number
  max?: number
  step?: number
  /** Muestra el valor actual sobre el slider. */
  showValue?: boolean
  formatValue?: (value: number) => string
  name?: string
  className?: string
}

/** Slider simple o de rango con valor visible. */
function SliderField(props: SliderFieldProps) {
  const [base, { value, defaultValue, onValueChange, min = 0, max = 100, step = 1, showValue = false, formatValue = String, name, className }] = splitField(props)
  const f = useFieldControl(base)
  const [vals, setVals] = useControllableState<number[]>(value, defaultValue ?? [min], onValueChange)
  return (
    <FieldFrame {...f.frame}>
      <div {...f.group} className="grid gap-2.5">
        {showValue && <output className="font-mono text-sm text-text-soft">{vals.map(formatValue).join(" – ")}</output>}
        <Slider className={className} min={min} max={max} step={step} name={name} disabled={base.disabled} value={vals} onValueChange={setVals} />
      </div>
    </FieldFrame>
  )
}

/* ───────────── RatingField ───────────── */

type RatingFieldProps = FieldBaseProps & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  /** Permite quitar la valoración al pulsar la misma estrella. */
  clearable?: boolean
  name?: string
}

/** Valoración por estrellas. */
function RatingField(props: RatingFieldProps) {
  const [base, { value, defaultValue = 0, onValueChange, max = 5, clearable = true, name }] = splitField(props)
  const f = useFieldControl(base)
  const [rating, setRating] = useControllableState(value, defaultValue, onValueChange)
  const [hover, setHover] = React.useState(0)
  const shown = hover || rating
  return (
    <FieldFrame {...f.frame}>
      <div {...f.group} role="radiogroup" className="flex gap-0.5" onMouseLeave={() => setHover(0)}>
        {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={`${n} de ${max}`}
            disabled={base.disabled}
            onMouseEnter={() => setHover(n)}
            onClick={() => setRating(clearable && rating === n ? 0 : n)}
            className="grid size-7 cursor-pointer place-items-center rounded-md text-text-dim transition-colors duration-150 hover:text-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            <StarIcon className={cn("size-5", n <= shown && "fill-ring text-ring")} />
          </button>
        ))}
        {name && <input type="hidden" name={name} value={rating} />}
      </div>
    </FieldFrame>
  )
}

export { SelectField, ComboboxField, MultiSelectField, CheckboxField, SwitchField, CheckboxGroupField, RadioGroupField, ToggleGroupField, SliderField, RatingField }
export type {
  SelectOption, SelectOptionGroup, SelectFieldProps, ComboboxOption, ComboboxFieldProps, MultiSelectFieldProps, CheckboxFieldProps, SwitchFieldProps,
  ChoiceOption, OptionsLayout, CheckboxGroupFieldProps, RadioGroupFieldProps, ToggleOption, ToggleGroupFieldProps, SliderFieldProps, RatingFieldProps,
}
