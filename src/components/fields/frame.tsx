import * as React from "react"

import { cn } from "../../lib/utils"
import { Label } from "../ui/label"

type FieldOrientation = "col" | "row"
/** Mensaje de error: texto, nodo, lista de textos, o `true` para marcar inválido sin mensaje. */
type FieldMessage = React.ReactNode | string[]

/** Props comunes a todos los campos (`*Field`). */
type FieldBaseProps = {
  /** `id` del control. Se genera uno si no se pasa. */
  id?: string
  /** Etiqueta. No se renderiza si es vacía. */
  label?: React.ReactNode
  /** Texto de ayuda. No se renderiza si es vacío; se oculta mientras hay error. */
  hint?: React.ReactNode
  /** Error. No se renderiza si es vacío. `true` marca el campo inválido sin mensaje. */
  error?: FieldMessage
  required?: boolean
  disabled?: boolean
  /** `col` (etiqueta arriba, por defecto) o `row` (etiqueta a la izquierda). */
  orientation?: FieldOrientation
  /** Ancho de la etiqueta en `row`. Por defecto `11rem`. */
  labelWidth?: string
  /** Clases del contenedor del campo. `className` se aplica al control. */
  fieldClassName?: string
}

const BASE_KEYS = ["id", "label", "hint", "error", "required", "disabled", "orientation", "labelWidth", "fieldClassName"]

/** ¿Hay contenido real que mostrar? (ignora `null`, `false`, cadenas en blanco, arreglos vacíos) */
function hasContent(v: unknown): boolean {
  if (v === null || v === undefined || typeof v === "boolean") return false
  if (typeof v === "string") return v.trim().length > 0
  if (Array.isArray(v)) return v.some(hasContent)
  return true
}

/** Separa las props del campo de las del control. */
function splitField<T extends FieldBaseProps>(props: T): [FieldBaseProps, Omit<T, keyof FieldBaseProps>] {
  const base: Record<string, unknown> = {}
  const rest: Record<string, unknown> = {}
  for (const k of Object.keys(props)) (BASE_KEYS.includes(k) ? base : rest)[k] = (props as Record<string, unknown>)[k]
  return [base as FieldBaseProps, rest as Omit<T, keyof FieldBaseProps>]
}

type FrameProps = FieldBaseProps & {
  id: string
  /** Para qué control apunta `<label for>`. Omitir en grupos (radio, checkbox group…). */
  labelFor?: string
  /** Control a la izquierda del texto (checkbox, switch). */
  inline?: boolean
  children?: React.ReactNode
}

/** Ids y atributos ARIA para el control, más las props listas para `FieldFrame`. */
function useFieldControl(props: FieldBaseProps) {
  const auto = React.useId()
  const id = props.id ?? auto
  const invalid = props.error === true || hasContent(props.error)
  const showError = hasContent(props.error)
  const showHint = !showError && hasContent(props.hint)
  const describedBy = showError ? `${id}-error` : showHint ? `${id}-hint` : undefined
  const aria = {
    "aria-invalid": invalid ? (true as const) : undefined,
    "aria-describedby": describedBy,
    "aria-required": props.required ? (true as const) : undefined,
  }
  return {
    id,
    labelId: `${id}-label`,
    /** Atributos para el control (input, select…). */
    control: { id, ...aria },
    /** Atributos para controles compuestos (grupos). */
    group: { role: "group" as const, "aria-labelledby": hasContent(props.label) ? `${id}-label` : undefined, ...aria },
    /** Props para `<FieldFrame>`. */
    frame: { ...props, id } as FieldBaseProps & { id: string },
  }
}

function renderMessage(m: FieldMessage): React.ReactNode {
  if (!Array.isArray(m)) return m
  const items = m.filter(hasContent)
  if (items.length <= 1) return items[0]
  return (
    <ul className="ml-4 flex list-disc flex-col gap-0.5">
      {items.map((x, i) => <li key={i}>{x}</li>)}
    </ul>
  )
}

/**
 * Estructura común de un campo: etiqueta, control, hint y error.
 * Cada parte se renderiza solo si recibe un valor válido.
 */
function FieldFrame({ id, label, hint, error, required, disabled, orientation = "col", labelWidth = "11rem", fieldClassName, labelFor, inline, children }: FrameProps) {
  const showLabel = hasContent(label)
  const showError = hasContent(error)
  const showHint = !showError && hasContent(hint)
  const invalid = error === true || showError

  const labelEl = showLabel ? (
    <Label id={`${id}-label`} htmlFor={labelFor} className={cn(!inline && orientation === "row" && "sm:h-9", invalid && "text-destructive")}>
      {label}
      {required && <span aria-hidden className="text-destructive">*</span>}
    </Label>
  ) : null

  const hintEl = showHint ? <p id={`${id}-hint`} data-slot="field-hint" className="text-[0.8125rem] leading-snug text-text-soft">{hint}</p> : null
  const errorEl = showError ? <p id={`${id}-error`} role="alert" data-slot="field-error" className="text-[0.8125rem] leading-snug font-medium text-destructive">{renderMessage(error as FieldMessage)}</p> : null
  const messages = hintEl || errorEl ? <>{errorEl}{hintEl}</> : null

  const common = { "data-slot": "field", "data-invalid": invalid || undefined, "data-disabled": disabled || undefined, "data-orientation": orientation }

  if (inline) {
    const text = labelEl || messages ? <div className="grid min-w-0 gap-1">{labelEl}{messages}</div> : null
    return orientation === "row" ? (
      <div {...common} className={cn("group flex items-start justify-between gap-4", fieldClassName)}>
        {text}
        <div className="shrink-0">{children}</div>
      </div>
    ) : (
      <div {...common} className={cn("group flex items-start gap-3", fieldClassName)}>
        <div className="shrink-0 pt-px">{children}</div>
        {text}
      </div>
    )
  }

  if (orientation === "row")
    return (
      <div
        {...common}
        style={{ "--lw": labelWidth } as React.CSSProperties}
        className={cn("group grid items-start gap-x-4 gap-y-1.5 sm:grid-cols-[var(--lw)_minmax(0,1fr)]", fieldClassName)}
      >
        {labelEl}
        <div className={cn("grid min-w-0 gap-1.5", !labelEl && "sm:col-start-2")}>{children}{messages}</div>
      </div>
    )

  return (
    <div {...common} className={cn("group grid min-w-0 gap-1.5", fieldClassName)}>
      {labelEl}
      {children}
      {messages}
    </div>
  )
}

export { FieldFrame, useFieldControl, splitField, hasContent }
export type { FieldBaseProps, FieldOrientation, FieldMessage }
