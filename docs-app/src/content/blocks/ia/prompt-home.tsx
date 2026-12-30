import * as React from "react"
import { ChartLineIcon, CodeIcon, LanguagesIcon, PenLineIcon } from "lucide-react"
import { AiAttachment, AiModelSelector, AiPromptInput, Logo } from "@caeher/ui"

const models = [
  { id: "pro", name: "Pro", description: "Para razonar y escribir textos largos", badge: "Nuevo" },
  { id: "rapido", name: "Rápido", description: "Para respuestas breves" },
]

const ideas = [
  { Icon: PenLineIcon, title: "Escribir", prompt: "Redacta un correo para anunciar el lanzamiento a nuestros clientes" },
  { Icon: ChartLineIcon, title: "Analizar", prompt: "Resume las tendencias de ventas de este trimestre en tres puntos" },
  { Icon: CodeIcon, title: "Programar", prompt: "Explica qué hace esta función y propón una prueba" },
  { Icon: LanguagesIcon, title: "Traducir", prompt: "Traduce esta página de precios al inglés con un tono cercano" },
]

export default function PromptHomeBlock() {
  const [prompt, setPrompt] = React.useState("")
  const [files, setFiles] = React.useState<string[]>([])

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="mx-auto grid min-h-[560px] max-w-2xl content-center gap-8 px-4 py-12">
        <header className="grid justify-items-center gap-4 text-center">
          <Logo size={44} />
          <h2 className="text-3xl font-normal tracking-[-0.05em] text-balance @2xl:text-4xl">Hola, María. ¿Por dónde empezamos?</h2>
        </header>
        <AiPromptInput
          value={prompt}
          onChange={setPrompt}
          onSubmit={() => setPrompt("")}
          onAttach={() => setFiles(["informe-ventas.pdf"])}
          attachments={files.length ? files.map((name) => <AiAttachment key={name} name={name} size="1,8 MB" onRemove={() => setFiles([])} />) : undefined}
          model={<AiModelSelector models={models} side="bottom" />}
        />
        <ul aria-label="Ideas para empezar" className="grid gap-3 @xl:grid-cols-2">
          {ideas.map(({ Icon, title, prompt: idea }) => (
            <li key={title}>
              <button type="button" onClick={() => setPrompt(idea)} className="grid h-full w-full cursor-pointer grid-cols-[auto_1fr] content-start gap-x-3 gap-y-1 rounded-lg border border-border-card bg-card p-4 text-left transition-colors outline-none hover:border-input hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50">
                <Icon aria-hidden className="mt-0.5 size-4 text-ring" />
                <span className="text-sm">{title}</span>
                <span className="col-start-2 text-[13px] leading-relaxed text-text-soft">{idea}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="text-center text-xs text-text-dim">El asistente puede equivocarse. Comprueba los datos importantes.</p>
      </div>
    </div>
  )
}
