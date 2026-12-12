/**
 * Cierra las marcas a medias del final de un Markdown que aún está llegando, para
 * que no se vean `**` o `[texto](htt` sueltos. Solo toca el último bloque.
 */
export function completeMarkdown(text: string): string {
  // Dentro de un bloque de código sin cerrar no hay nada que reparar
  const fences = text.match(/^ {0,3}(```|~~~)/gm)?.length ?? 0
  if (fences % 2 === 1) return text

  const start = text.lastIndexOf("\n\n") + 1
  const head = text.slice(0, start)
  let tail = text.slice(start)

  if (((tail.match(/`/g)?.length ?? 0) % 2) === 1) return head + (tail.endsWith("`") ? tail.slice(0, -1) : `${tail}\``)

  // Enlace o imagen a medias: deja solo su texto
  tail = tail.replace(/!?\[([^\]\n]*)\]\([^)\n]*$/, "$1").replace(/(^|[^\]\w])!?\[([^\]\n]*)$/, (match, before: string, label: string) =>
    // `- [ ]` (tarea) y `[1]` (cita) a medias: espera al siguiente fragmento
    /^[\sx\d]*$/.test(label) ? before : before + label
  )

  // Las marcas dentro de `código` no cuentan
  const prose = tail.replace(/`[^`]*`/g, "")
  for (const mark of ["**", "~~"]) {
    if ((prose.split(mark).length - 1) % 2 === 0) continue
    const trimmed = tail.trimEnd()
    tail = trimmed.endsWith(mark) ? trimmed.slice(0, -2) : trimmed.replace(/[*~]$/, "") + mark
  }
  return head + tail
}
