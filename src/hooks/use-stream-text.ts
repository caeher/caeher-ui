import * as React from "react"

type StreamOptions = {
  /** Milisegundos entre actualizaciones. */
  speed?: number
  /** `false` muestra el texto completo sin animar. */
  run?: boolean
  onDone?: () => void
}

/** Revela `text` poco a poco para simular una respuesta en streaming. */
export function useStreamText(text: string, { speed = 18, run = true, onDone }: StreamOptions = {}): string {
  const [out, setOut] = React.useState(run ? "" : text)
  const started = React.useRef(false)
  const done = React.useRef(onDone)
  done.current = onDone

  React.useEffect(() => {
    if (!run) {
      if (!started.current) setOut(text)
      return
    }
    started.current = true
    setOut("")
    let i = 0
    const step = Math.max(1, Math.round(text.length / 120))
    const t = setInterval(() => {
      i += step
      setOut(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(t)
        done.current?.()
      }
    }, speed)
    return () => clearInterval(t)
  }, [text, run, speed])

  return out
}
