import { FileUpload, type Uploader } from "@caeher/ui"

/** Simula una subida. Sustitúyela por tu petición. */
const upload: Uploader = async (_file, { signal, onProgress }) => {
  for (let percent = 0; percent <= 100 && !signal.aborted; percent += 10) {
    onProgress(percent)
    await new Promise((resolve) => setTimeout(resolve, 150))
  }
}

export default function FileUploadBasic() {
  return <FileUpload className="max-w-lg" accept="image/*,.pdf" maxSize={5 * 1024 * 1024} maxFiles={4} upload={upload} />
}
