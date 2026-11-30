import * as React from "react"
import { EyeIcon, EyeOffIcon, FileIcon, MinusIcon, PlusIcon, SearchIcon, UploadIcon, XIcon } from "lucide-react"

import { useControllableState } from "../../hooks/use-controllable-state"
import { cn } from "../../lib/utils"
import { Input } from "../ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "../ui/input-otp"
import { Textarea } from "../ui/textarea"
import { FieldFrame, splitField, useFieldControl, type FieldBaseProps } from "./frame"

/* ───────────── TextField y variantes ───────────── */

type TextFieldProps = Omit<React.ComponentProps<"input">, "size"> &
  FieldBaseProps & {
    /** Contenido al inicio dentro del campo (icono, prefijo…). */
    startAddon?: React.ReactNode
    /** Contenido al final dentro del campo. */
    endAddon?: React.ReactNode
  }

/** Campo de texto: etiqueta, input, hint y error. */
function TextField(props: TextFieldProps) {
  const [base, { startAddon, endAddon, ...input }] = splitField(props)
  const f = useFieldControl(base)
  const ctl = { ...input, ...f.control, disabled: base.disabled, required: base.required }
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      {startAddon || endAddon ? (
        <InputGroup>
          {startAddon && <InputGroupAddon>{startAddon}</InputGroupAddon>}
          <InputGroupInput {...ctl} />
          {endAddon && <InputGroupAddon align="inline-end">{endAddon}</InputGroupAddon>}
        </InputGroup>
      ) : (
        <Input {...ctl} />
      )}
    </FieldFrame>
  )
}

type TypedTextFieldProps = Omit<TextFieldProps, "type">
const EmailField = (p: TypedTextFieldProps) => <TextField type="email" autoComplete="email" inputMode="email" {...p} />
const UrlField = (p: TypedTextFieldProps) => <TextField type="url" inputMode="url" {...p} />
const PhoneField = (p: TypedTextFieldProps) => <TextField type="tel" autoComplete="tel" inputMode="tel" {...p} />
const TimeField = (p: TypedTextFieldProps) => <TextField type="time" {...p} />
const DateTimeField = (p: TypedTextFieldProps) => <TextField type="datetime-local" {...p} />
const SearchField = ({ startAddon, ...p }: TypedTextFieldProps) => (
  <TextField type="search" startAddon={startAddon ?? <SearchIcon />} {...p} />
)

/** Contraseña con botón mostrar/ocultar. */
function PasswordField({ endAddon, ...props }: TypedTextFieldProps) {
  const [show, setShow] = React.useState(false)
  return (
    <TextField
      autoComplete="current-password"
      {...props}
      type={show ? "text" : "password"}
      endAddon={
        <>
          {endAddon}
          <InputGroupButton type="button" size="icon-xs" variant="ghost" aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"} aria-pressed={show} onClick={() => setShow((s) => !s)}>
            {show ? <EyeOffIcon /> : <EyeIcon />}
          </InputGroupButton>
        </>
      }
    />
  )
}

/* ───────────── NumberField ───────────── */

type NumberFieldProps = Omit<React.ComponentProps<"input">, "size" | "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step" | "prefix"> &
  FieldBaseProps & {
    /** `undefined` = no controlado; `null` = controlado y vacío. */
    value?: number | null
    defaultValue?: number
    onValueChange?: (value: number | undefined) => void
    min?: number
    max?: number
    step?: number
    /** Botones − / +. Por defecto `true`. */
    showStepper?: boolean
    prefix?: React.ReactNode
    suffix?: React.ReactNode
  }

const parseNum = (s: string) => (s.trim() === "" || Number.isNaN(Number(s)) ? undefined : Number(s))

/** Campo numérico con stepper, límites y teclas ↑/↓. */
function NumberField(props: NumberFieldProps) {
  const [base, { value, defaultValue, onValueChange, min, max, step = 1, showStepper = true, prefix, suffix, onBlur, onKeyDown, ...input }] = splitField(props)
  const f = useFieldControl(base)
  const [text, setText] = React.useState(() => String(value ?? defaultValue ?? ""))

  React.useEffect(() => {
    if (value !== undefined && parseNum(text) !== (value ?? undefined)) setText(value === null ? "" : String(value))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const decimals = (String(step).split(".")[1] ?? "").length
  const clamp = (n: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, Number(n.toFixed(decimals))))
  const commit = (n: number | undefined) => {
    setText(n === undefined ? "" : String(n))
    onValueChange?.(n)
  }
  const bump = (dir: 1 | -1) => commit(clamp((parseNum(text) ?? (dir === 1 ? (min ?? 0) - step : (max ?? 0) + step)) + dir * step))
  const num = parseNum(text)
  const off = base.disabled

  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <InputGroup>
        {showStepper && (
          <InputGroupAddon>
            <InputGroupButton type="button" size="icon-xs" variant="ghost" aria-label="Disminuir" disabled={off || (num !== undefined && min !== undefined && num <= min)} onClick={() => bump(-1)}><MinusIcon /></InputGroupButton>
          </InputGroupAddon>
        )}
        {prefix && <InputGroupAddon>{prefix}</InputGroupAddon>}
        <InputGroupInput
          {...input}
          {...f.control}
          type="text"
          inputMode={decimals ? "decimal" : "numeric"}
          role="spinbutton"
          aria-valuenow={num}
          aria-valuemin={min}
          aria-valuemax={max}
          disabled={off}
          required={base.required}
          value={text}
          className={cn(showStepper && "text-center", input.className)}
          onChange={(e) => {
            const t = e.target.value
            if (!/^-?\d*[.,]?\d*$/.test(t)) return
            setText(t)
            onValueChange?.(parseNum(t.replace(",", ".")))
          }}
          onBlur={(e) => {
            const n = parseNum(text.replace(",", "."))
            if (n !== undefined) commit(clamp(n))
            onBlur?.(e)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") { e.preventDefault(); bump(1) }
            if (e.key === "ArrowDown") { e.preventDefault(); bump(-1) }
            onKeyDown?.(e)
          }}
        />
        {suffix && <InputGroupAddon align="inline-end">{suffix}</InputGroupAddon>}
        {showStepper && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton type="button" size="icon-xs" variant="ghost" aria-label="Aumentar" disabled={off || (num !== undefined && max !== undefined && num >= max)} onClick={() => bump(1)}><PlusIcon /></InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
    </FieldFrame>
  )
}

/* ───────────── TextareaField ───────────── */

type TextareaFieldProps = React.ComponentProps<"textarea"> &
  FieldBaseProps & {
    /** Muestra el contador `n / maxLength` (requiere `maxLength`). */
    showCount?: boolean
  }

/** Área de texto con contador opcional. */
function TextareaField(props: TextareaFieldProps) {
  const [base, { showCount, onChange, value, defaultValue, ...area }] = splitField(props)
  const f = useFieldControl(base)
  const [len, setLen] = React.useState(() => String(value ?? defaultValue ?? "").length)
  const shown = value !== undefined ? String(value).length : len
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <Textarea
        {...area}
        {...f.control}
        value={value}
        defaultValue={defaultValue}
        disabled={base.disabled}
        required={base.required}
        onChange={(e) => { setLen(e.target.value.length); onChange?.(e) }}
      />
      {showCount && area.maxLength !== undefined && (
        <span aria-hidden className={cn("text-right font-mono text-xs text-text-dim", shown >= area.maxLength && "text-destructive")}>{shown} / {area.maxLength}</span>
      )}
    </FieldFrame>
  )
}

/* ───────────── ColorField ───────────── */

type ColorFieldProps = FieldBaseProps & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
  placeholder?: string
  className?: string
}

/** Color: muestra + valor hexadecimal. */
function ColorField(props: ColorFieldProps) {
  const [base, { value, defaultValue = "#cba879", onValueChange, name, placeholder = "#000000", className }] = splitField(props)
  const f = useFieldControl(base)
  const [color, setColor] = useControllableState(value, defaultValue, onValueChange)
  const valid = /^#[0-9a-f]{6}$/i.test(color)
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <InputGroup>
        <InputGroupAddon>
          <input
            type="color"
            aria-label="Elegir color"
            disabled={base.disabled}
            value={valid ? color : "#000000"}
            onChange={(e) => setColor(e.target.value)}
            className="size-5 cursor-pointer rounded-sm border border-border bg-transparent p-0 disabled:cursor-not-allowed"
          />
        </InputGroupAddon>
        <InputGroupInput {...f.control} name={name} className={cn("font-mono uppercase", className)} placeholder={placeholder} maxLength={7} disabled={base.disabled} required={base.required} value={color} onChange={(e) => setColor(e.target.value)} />
      </InputGroup>
    </FieldFrame>
  )
}

/* ───────────── OTPField ───────────── */

type OTPFieldProps = FieldBaseProps & {
  length?: number
  /** Tamaño de cada grupo, p. ej. `[3, 3]`. Por defecto un solo grupo. */
  groups?: number[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onComplete?: (value: string) => void
  /** Patrón permitido, p. ej. solo dígitos (por defecto). */
  pattern?: string
  name?: string
}

/** Código de un solo uso (OTP). */
function OTPField(props: OTPFieldProps) {
  const [base, { length = 6, groups, value, defaultValue = "", onValueChange, onComplete, pattern = "^[0-9]*$", name }] = splitField(props)
  const f = useFieldControl(base)
  const [code, setCode] = useControllableState(value, defaultValue, onValueChange)
  const sizes = groups?.length ? groups : [length]
  let offset = 0
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <InputOTP {...f.control} name={name} maxLength={sizes.reduce((a, b) => a + b, 0)} pattern={pattern} disabled={base.disabled} value={code} onChange={setCode} onComplete={onComplete}>
        {sizes.map((n, gi) => {
          const start = offset
          offset += n
          return (
            <React.Fragment key={gi}>
              {gi > 0 && <InputOTPSeparator />}
              <InputOTPGroup>
                {Array.from({ length: n }, (_, i) => <InputOTPSlot key={i} index={start + i} aria-invalid={f.control["aria-invalid"]} />)}
              </InputOTPGroup>
            </React.Fragment>
          )
        })}
      </InputOTP>
    </FieldFrame>
  )
}

/* ───────────── FileField ───────────── */

type FileFieldProps = Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue" | "size"> &
  FieldBaseProps & {
    onFilesChange?: (files: File[]) => void
    /** Zona de arrastrar y soltar con lista de archivos. */
    dropzone?: boolean
    dropzoneText?: React.ReactNode
  }

const fileSize = (b: number) => (b < 1024 ? `${b} B` : b < 1048576 ? `${Math.round(b / 1024)} KB` : `${(b / 1048576).toFixed(1)} MB`)

/** Selector de archivos: nativo o con zona de arrastre. */
function FileField(props: FileFieldProps) {
  const [base, { onFilesChange, dropzone = false, dropzoneText, onChange, multiple, className, ...input }] = splitField(props)
  const f = useFieldControl(base)
  const ref = React.useRef<HTMLInputElement>(null)
  const [files, setFiles] = React.useState<File[]>([])
  const [over, setOver] = React.useState(false)

  const apply = (next: File[]) => {
    setFiles(next)
    try {
      const dt = new DataTransfer()
      next.forEach((x) => dt.items.add(x))
      if (ref.current) ref.current.files = dt.files
    } catch { /* entornos sin DataTransfer */ }
    onFilesChange?.(next)
  }
  const accept = (list: FileList | File[]) => {
    const arr = Array.from(list)
    apply(multiple ? [...files, ...arr] : arr.slice(0, 1))
  }

  if (!dropzone)
    return (
      <FieldFrame {...f.frame} labelFor={f.id}>
        <Input
          {...input}
          {...f.control}
          ref={ref}
          type="file"
          multiple={multiple}
          className={className}
          disabled={base.disabled}
          required={base.required}
          onChange={(e) => { onChange?.(e); const l = Array.from(e.target.files ?? []); setFiles(l); onFilesChange?.(l) }}
        />
      </FieldFrame>
    )

  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <label
        htmlFor={f.id}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!base.disabled) accept(e.dataTransfer.files) }}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border border-dashed border-input px-4 py-6 text-center text-sm text-muted-foreground transition-colors duration-150 hover:bg-accent/40 has-[:focus-visible]:border-ring has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50",
          over && "border-ring bg-accent/40",
          f.control["aria-invalid"] && "border-destructive",
          base.disabled && "pointer-events-none opacity-50",
          className
        )}
      >
        <UploadIcon className="size-5 text-text-soft" />
        <span>{dropzoneText ?? "Arrastra archivos o haz clic para elegir"}</span>
        <input
          {...input}
          {...f.control}
          ref={ref}
          type="file"
          multiple={multiple}
          className="sr-only"
          disabled={base.disabled}
          required={base.required}
          onChange={(e) => { onChange?.(e); if (e.target.files) accept(e.target.files) }}
        />
      </label>
      {files.length > 0 && (
        <ul className="grid gap-1.5">
          {files.map((x, i) => (
            <li key={`${x.name}-${i}`} className="flex items-center gap-2 rounded-md border border-border-card bg-card px-2.5 py-1.5 text-sm">
              <FileIcon className="size-4 shrink-0 text-text-soft" />
              <span className="min-w-0 flex-1 truncate">{x.name}</span>
              <span className="font-mono text-xs text-text-dim">{fileSize(x.size)}</span>
              <button type="button" aria-label={`Quitar ${x.name}`} onClick={() => apply(files.filter((_, j) => j !== i))} className="grid size-5 cursor-pointer place-items-center rounded-full text-text-soft hover:bg-accent hover:text-foreground">
                <XIcon className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </FieldFrame>
  )
}

/* ───────────── TagsField ───────────── */

type TagsFieldProps = FieldBaseProps & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (tags: string[]) => void
  placeholder?: string
  /** Máximo de etiquetas. */
  max?: number
  allowDuplicates?: boolean
  /** Devuelve `false` para rechazar una etiqueta. */
  validate?: (tag: string) => boolean
  name?: string
  className?: string
}

/** Campo de etiquetas: Enter o coma añade; Backspace quita la última. */
function TagsField(props: TagsFieldProps) {
  const [base, { value, defaultValue = [], onValueChange, placeholder = "Añadir y pulsar Enter", max, allowDuplicates = false, validate, name, className }] = splitField(props)
  const f = useFieldControl(base)
  const [tags, setTags] = useControllableState<string[]>(value, defaultValue, onValueChange)
  const [draft, setDraft] = React.useState("")

  const add = (raw: string) => {
    const t = raw.trim()
    if (!t || (max !== undefined && tags.length >= max)) return false
    if (!allowDuplicates && tags.includes(t)) return false
    if (validate && !validate(t)) return false
    setTags([...tags, t])
    return true
  }

  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <div
        className={cn(
          "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input px-2 py-1.5 shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 has-[[aria-invalid=true]]:border-destructive dark:bg-input/30",
          base.disabled && "pointer-events-none opacity-50",
          className
        )}
      >
        {tags.map((t, i) => (
          <span key={`${t}-${i}`} className="inline-flex h-6 items-center gap-1 rounded-sm bg-tag pr-1 pl-2 text-xs font-medium text-tag-foreground">
            {t}
            <button type="button" aria-label={`Quitar ${t}`} onClick={() => setTags(tags.filter((_, j) => j !== i))} className="grid size-4 cursor-pointer place-items-center rounded-full hover:bg-accent hover:text-foreground">
              <XIcon className="size-3" />
            </button>
          </span>
        ))}
        <input
          {...f.control}
          type="text"
          value={draft}
          disabled={base.disabled || (max !== undefined && tags.length >= max)}
          placeholder={tags.length ? undefined : placeholder}
          onChange={(e) => {
            const v = e.target.value
            if (v.endsWith(",")) { if (add(v.slice(0, -1))) setDraft(""); else setDraft(v.slice(0, -1)) } else setDraft(v)
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); if (add(draft)) setDraft("") }
            else if (e.key === "Backspace" && !draft && tags.length) setTags(tags.slice(0, -1))
          }}
          onBlur={() => { if (add(draft)) setDraft("") }}
          className="min-w-24 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        {name && <input type="hidden" name={name} value={tags.join(",")} />}
      </div>
    </FieldFrame>
  )
}

export {
  TextField, EmailField, UrlField, PhoneField, TimeField, DateTimeField, SearchField, PasswordField, NumberField, TextareaField,
  ColorField, OTPField, FileField, TagsField,
}
export type { TextFieldProps, NumberFieldProps, TextareaFieldProps, ColorFieldProps, OTPFieldProps, FileFieldProps, TagsFieldProps }
