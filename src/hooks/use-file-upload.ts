import * as React from "react"

import { accepts } from "../lib/accepts"
import { formatBytes } from "../lib/format-bytes"

export type UploadStatus = "ready" | "uploading" | "done" | "error"

export type UploadItem = {
  id: string
  file: File
  /** URL local de las imágenes, para la miniatura. */
  preview?: string
  status: UploadStatus
  /** De 0 a 100. */
  progress: number
  error?: string
}

export type Uploader = (file: File, options: { signal: AbortSignal; onProgress: (percent: number) => void }) => Promise<unknown>

export type UseFileUploadOptions = {
  /** Como en `<input accept>`: `"image/*,.pdf"`. */
  accept?: string
  multiple?: boolean
  maxFiles?: number
  /** Tamaño máximo por archivo en bytes. */
  maxSize?: number
  /** Sube cada archivo al añadirlo. Sin ella, los archivos quedan en `ready`. */
  upload?: Uploader
  onFilesChange?: (files: File[]) => void
  disabled?: boolean
}

/** Estado de una zona de subida: selección, arrastre, validación, miniaturas y progreso. */
export function useFileUpload({ accept, multiple = false, maxFiles = Infinity, maxSize = Infinity, upload, onFilesChange, disabled = false }: UseFileUploadOptions = {}) {
  const [items, setItems] = React.useState<UploadItem[]>([])
  const [errors, setErrors] = React.useState<string[]>([])
  const [dragging, setDragging] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const current = React.useRef(items)
  const requests = React.useRef(new Map<string, AbortController>())
  const nextId = React.useRef(0)

  const commit = (next: UploadItem[], changed = true) => {
    current.current = next
    setItems(next)
    if (changed) onFilesChange?.(next.map((item) => item.file))
  }
  const patch = (id: string, values: Partial<UploadItem>) =>
    commit(current.current.map((item) => (item.id === id ? { ...item, ...values } : item)), false)

  const release = (item: UploadItem) => {
    requests.current.get(item.id)?.abort()
    requests.current.delete(item.id)
    if (item.preview) URL.revokeObjectURL(item.preview)
  }

  React.useEffect(() => {
    const active = requests.current
    return () => {
      active.forEach((request) => request.abort())
      current.current.forEach((item) => item.preview && URL.revokeObjectURL(item.preview))
    }
  }, [])

  const start = async ({ id, file }: UploadItem) => {
    if (!upload) return
    const request = new AbortController()
    requests.current.set(id, request)
    patch(id, { status: "uploading", progress: 0, error: undefined })
    try {
      await upload(file, {
        signal: request.signal,
        onProgress: (percent) => {
          if (!request.signal.aborted) patch(id, { progress: Math.min(100, Math.max(0, percent)) })
        },
      })
      if (!request.signal.aborted) patch(id, { status: "done", progress: 100 })
    } catch (error) {
      if (!request.signal.aborted) patch(id, { status: "error", error: error instanceof Error && error.message ? error.message : "No se pudo subir." })
    }
  }

  const add = (list: Iterable<File> | null | undefined) => {
    if (disabled || !list) return
    const problems: string[] = []
    const limit = multiple ? maxFiles : 1
    const kept = multiple ? current.current : []
    const added: UploadItem[] = []
    for (const file of list) {
      if (!accepts(file, accept)) problems.push(`${file.name}: tipo de archivo no admitido.`)
      else if (file.size > maxSize) problems.push(`${file.name}: supera ${formatBytes(maxSize)}.`)
      else if (kept.length + added.length >= limit) {
        problems.push(limit === 1 ? "Solo se admite un archivo." : `Solo se admiten ${limit} archivos.`)
        break
      } else
        added.push({
          id: `archivo-${nextId.current++}`,
          file,
          preview: file.type.startsWith("image/") && typeof URL.createObjectURL === "function" ? URL.createObjectURL(file) : undefined,
          status: "ready",
          progress: 0,
        })
    }
    setErrors(problems)
    if (!added.length) return
    if (!multiple) current.current.forEach(release)
    commit([...kept, ...added])
    added.forEach((item) => void start(item))
  }

  const remove = (id: string) => {
    const item = current.current.find((x) => x.id === id)
    if (!item) return
    release(item)
    setErrors([])
    commit(current.current.filter((x) => x.id !== id))
  }

  return {
    items,
    errors,
    dragging,
    add,
    remove,
    clear: () => {
      current.current.forEach(release)
      setErrors([])
      commit([])
    },
    retry: (id: string) => {
      const item = current.current.find((x) => x.id === id)
      if (item) void start(item)
    },
    /** Abre el selector del sistema. */
    open: () => input.current?.click(),
    /** Para un `<input>` (normalmente oculto). */
    inputProps: {
      ref: input,
      type: "file" as const,
      accept,
      multiple,
      disabled,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        add(Array.from(e.target.files ?? []))
        // Permite volver a elegir el mismo archivo
        e.target.value = ""
      },
    },
    /** Para el elemento sobre el que se sueltan archivos. */
    dropProps: {
      onDragOver: (e: React.DragEvent) => {
        e.preventDefault()
        if (!disabled) setDragging(true)
      },
      onDragLeave: (e: React.DragEvent) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false)
      },
      onDrop: (e: React.DragEvent) => {
        e.preventDefault()
        setDragging(false)
        add(Array.from(e.dataTransfer.files))
      },
    },
  }
}
