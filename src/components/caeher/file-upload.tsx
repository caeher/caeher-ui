import * as React from "react"
import { CircleAlertIcon, CircleCheckIcon, FileIcon, RotateCcwIcon, UploadIcon, UserIcon, XIcon } from "lucide-react"

import { useFileUpload, type UploadItem, type UseFileUploadOptions } from "../../hooks/use-file-upload"
import { formatBytes } from "../../lib/format-bytes"
import { cn } from "../../lib/utils"
import { Button } from "../ui/button"
import { Progress } from "../ui/progress"

type FileUploadProps = Omit<React.ComponentProps<"div">, "children" | "title"> &
  UseFileUploadOptions & {
    /** `grid` muestra miniaturas grandes, pensado para imágenes. */
    layout?: "list" | "grid"
    title?: React.ReactNode
    /** Por defecto describe los límites configurados. */
    description?: React.ReactNode
    /** Nombre accesible del selector de archivos. */
    label?: string
  }

function Errors({ errors }: { errors: string[] }) {
  return (
    <div role="alert" className={cn("grid gap-1 text-sm text-destructive", !errors.length && "hidden")}>
      {errors.map((error, i) => <p key={i}>{error}</p>)}
    </div>
  )
}

function Thumb({ item, className }: { item: UploadItem; className?: string }) {
  return item.preview ? (
    <img src={item.preview} alt="" className={cn("object-cover", className)} />
  ) : (
    <span className={cn("grid place-items-center bg-muted text-subtle-foreground", className)}>
      <FileIcon aria-hidden className="size-5" />
    </span>
  )
}

/** Zona de subida con validación, miniaturas y progreso. Para un campo de formulario simple usa `FileField`. */
function FileUpload({
  accept, multiple = true, maxFiles, maxSize, upload, onFilesChange, disabled,
  layout = "list",
  title = "Arrastra archivos o haz clic para elegir",
  description,
  label = "Subir archivos",
  className,
  ...props
}: FileUploadProps) {
  const files = useFileUpload({ accept, multiple, maxFiles, maxSize, upload, onFilesChange, disabled })
  const limits = [describeAccept(accept), maxSize && `hasta ${formatBytes(maxSize)}`, multiple && maxFiles && `máximo ${maxFiles} archivos`].filter(Boolean).join(" · ")

  const actions = (item: UploadItem) => (
    <>
      {item.status === "error" && (
        <Button type="button" size="icon-xs" variant="ghost" aria-label={`Reintentar ${item.file.name}`} onClick={() => files.retry(item.id)}>
          <RotateCcwIcon />
        </Button>
      )}
      <Button type="button" size="icon-xs" variant="ghost" aria-label={`Quitar ${item.file.name}`} onClick={() => files.remove(item.id)}>
        <XIcon />
      </Button>
    </>
  )
  const state = (item: UploadItem) =>
    item.status === "uploading" ? (
      <Progress value={item.progress} aria-label={`Subiendo ${item.file.name}`} className="h-1" />
    ) : item.status === "error" ? (
      <p className="flex items-center gap-1 text-xs text-destructive"><CircleAlertIcon aria-hidden className="size-3.5 shrink-0" />{item.error}</p>
    ) : (
      <p className="flex items-center gap-1 text-xs text-muted-foreground">
        {item.status === "done" && <><CircleCheckIcon aria-hidden className="size-3.5 text-success" /><span>Subido ·</span></>}
        <span className="font-mono">{formatBytes(item.file.size)}</span>
      </p>
    )

  return (
    <div data-slot="file-upload" className={cn("grid w-full gap-3", className)} {...props}>
      <label
        {...files.dropProps}
        data-dragging={files.dragging || undefined}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-dashed border-border-strong bg-card px-4 py-8 text-center transition-colors hover:bg-accent/40 has-[:focus-visible]:border-ring has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50",
          files.dragging && "border-primary bg-brand-subtle",
          disabled && "pointer-events-none opacity-50"
        )}
      >
        <span className="mb-2 grid size-10 place-items-center rounded-full bg-brand-subtle text-brand-foreground"><UploadIcon aria-hidden className="size-5" /></span>
        <span className="text-sm font-medium">{title}</span>
        {(description ?? limits) && <span className="text-xs text-muted-foreground">{description ?? limits}</span>}
        <input {...files.inputProps} aria-label={label} className="sr-only" />
      </label>
      <Errors errors={files.errors} />
      {files.items.length > 0 &&
        (layout === "grid" ? (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-3">
            {files.items.map((item) => (
              <li key={item.id} className="overflow-hidden rounded-lg border border-border-card bg-card">
                <Thumb item={item} className="aspect-square w-full" />
                <div className="grid gap-1 p-2">
                  <div className="flex items-center gap-1"><span className="min-w-0 flex-1 truncate text-xs font-medium">{item.file.name}</span>{actions(item)}</div>
                  {state(item)}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid gap-2">
            {files.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 rounded-lg border border-border-card bg-card p-2">
                <Thumb item={item} className="size-10 shrink-0 rounded-md" />
                <div className="grid min-w-0 flex-1 gap-1"><span className="truncate text-sm font-medium">{item.file.name}</span>{state(item)}</div>
                {actions(item)}
              </li>
            ))}
          </ul>
        ))}
    </div>
  )
}

type AvatarUploadProps = Omit<React.ComponentProps<"div">, "children"> &
  Pick<UseFileUploadOptions, "accept" | "maxSize" | "upload" | "disabled"> & {
    /** Foto actual. */
    src?: string
    label?: string
    onFileChange?: (file: File | undefined) => void
  }

/** Foto de perfil: elegir, soltar, ver y quitar. */
const KINDS: Record<string, string> = { image: "imágenes", video: "vídeos", audio: "audio", text: "texto" }

/** `image/*,.pdf` → «imágenes, PDF». */
function describeAccept(accept: string | undefined) {
  if (!accept?.trim()) return undefined
  const names = accept.split(",").map((entry) => {
    const value = entry.trim().toLowerCase()
    if (value.startsWith(".")) return value.slice(1).toUpperCase()
    const [kind, subtype] = value.split("/")
    if (subtype === "*") return KINDS[kind!] ?? value
    return (subtype ?? value).replace(/^(x-|vnd\.)/, "").toUpperCase()
  })
  return [...new Set(names)].join(", ")
}

function AvatarUpload({ accept = "image/png,image/jpeg,image/webp", maxSize = 2 * 1048576, upload, disabled, src, label = "Foto de perfil", onFileChange, className, ...props }: AvatarUploadProps) {
  const files = useFileUpload({ accept, maxSize, upload, disabled, onFilesChange: (list) => onFileChange?.(list[0]) })
  const item = files.items[0]
  const image = item?.preview ?? src
  return (
    <div data-slot="avatar-upload" className={cn("flex items-center gap-4", className)} {...props}>
      <label
        {...files.dropProps}
        className={cn(
          "relative grid size-20 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-dashed border-border-strong bg-muted text-subtle-foreground transition-colors hover:border-primary has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50",
          files.dragging && "border-primary bg-brand-subtle",
          disabled && "pointer-events-none opacity-50"
        )}
      >
        {image ? <img src={image} alt="" className="size-full object-cover" /> : <UserIcon aria-hidden className="size-8" />}
        <input {...files.inputProps} aria-label={label} className="sr-only" />
      </label>
      <div className="grid gap-1.5">
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" disabled={disabled} onClick={files.open}>{image ? "Cambiar foto" : "Subir foto"}</Button>
          {item && <Button type="button" size="sm" variant="ghost" onClick={files.clear}>Quitar</Button>}
        </div>
        <p className="text-xs text-muted-foreground">
          {item?.status === "uploading" ? `Subiendo… ${Math.round(item.progress)} %` : `Imagen de hasta ${formatBytes(maxSize)}.`}
        </p>
        <Errors errors={item?.error ? [item.error] : files.errors} />
      </div>
    </div>
  )
}

export { AvatarUpload, FileUpload }
export type { AvatarUploadProps, FileUploadProps }
