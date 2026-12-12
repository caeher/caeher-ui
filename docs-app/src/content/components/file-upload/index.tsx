import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/file-upload.tsx", "src/hooks/use-file-upload.ts"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/file-upload" }],
  imports: ["FileUpload", "AvatarUpload", "useFileUpload"],
  anatomy: `<FileUpload accept="image/*,.pdf" maxSize={5 * 1024 * 1024} upload={upload} />
<AvatarUpload src={user.photo} upload={upload} />`,
  examples: [
    { id: "basic", title: "Lista con progreso", description: "`upload` recibe cada archivo, una señal para cancelar y `onProgress`. Si falla, aparece «Reintentar»." },
    { id: "grid", title: "Galería", description: "`layout=\"grid\"` muestra miniaturas. Sin `upload`, los archivos se recogen con `onFilesChange`." },
    { id: "avatar", title: "Foto de perfil" },
    { id: "hook", title: "Diseño propio", description: "`useFileUpload` aporta el estado y los eventos para cualquier interfaz." },
  ],
  notes: ["Los límites de tipo y tamaño son una ayuda para la persona: valídalos también en el servidor.", "Al quitar un archivo se cancela su subida. Para un campo sencillo dentro de un formulario usa `FileField`."],
  api: [
    {
      name: "FileUpload",
      props: [
        { name: "accept", type: "string", description: "Como en `<input accept>`." },
        { name: "multiple", type: "boolean", default: "true" },
        { name: "maxFiles", type: "number" },
        { name: "maxSize", type: "number", description: "Bytes por archivo." },
        { name: "upload", type: "(file, { signal, onProgress }) => Promise<unknown>", description: "Sube cada archivo al añadirlo. Defínela para ver el progreso." },
        { name: "onFilesChange", type: "(files: File[]) => void" },
        { name: "layout", type: '"list" | "grid"', default: '"list"' },
        { name: "title", type: "React.ReactNode" },
        { name: "description", type: "React.ReactNode", description: "Por defecto describe los límites." },
        { name: "label", type: "string", default: '"Subir archivos"' },
        { name: "disabled", type: "boolean", default: "false" },
      ],
    },
    {
      name: "AvatarUpload",
      props: [
        { name: "src", type: "string", description: "Foto actual." },
        { name: "accept", type: "string", default: '"image/png,image/jpeg,image/webp"' },
        { name: "maxSize", type: "number", default: "2 MB" },
        { name: "upload", type: "Uploader" },
        { name: "onFileChange", type: "(file: File | undefined) => void" },
        { name: "label", type: "string", default: '"Foto de perfil"' },
        { name: "disabled", type: "boolean" },
      ],
    },
    {
      name: "useFileUpload",
      description: "Recibe `accept`, `multiple`, `maxFiles`, `maxSize`, `upload`, `onFilesChange` y `disabled`. Devuelve:",
      props: [
        { name: "items", type: "UploadItem[]", description: "`{ id, file, preview, status, progress, error }`." },
        { name: "errors", type: "string[]", description: "Archivos rechazados en el último intento." },
        { name: "dragging", type: "boolean" },
        { name: "inputProps / dropProps", type: "object", description: "Para el `<input>` y la zona donde se sueltan archivos." },
        { name: "add / remove / clear / retry / open", type: "function" },
      ],
    },
  ],
})
