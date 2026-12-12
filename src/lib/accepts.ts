/** Mismas reglas que el atributo `accept` de HTML. */
export function accepts(file: File, accept: string | undefined) {
  if (!accept?.trim()) return true
  return accept.split(",").some((entry) => {
    const rule = entry.trim().toLowerCase()
    if (!rule) return false
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule)
    const type = file.type.toLowerCase()
    return rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule
  })
}
