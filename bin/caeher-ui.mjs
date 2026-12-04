#!/usr/bin/env node
// CLI de @caeher/ui. Uso: npx @caeher/ui skill [--dir <ruta>] [--force]
import { cp, access } from "node:fs/promises"
import { resolve, relative } from "node:path"
import { fileURLToPath } from "node:url"

const DEFAULT_DIR = "skills/caeher-ui"
const source = fileURLToPath(new URL("../skills/caeher-ui", import.meta.url))

const help = `Uso: caeher-ui skill [opciones]

Instala la skill de Caeher UI para agentes de IA en el repositorio actual.

Opciones:
  -d, --dir <ruta>  Carpeta de destino (por defecto: ${DEFAULT_DIR})
  -f, --force       Sobrescribe la skill si ya existe
  -h, --help        Muestra esta ayuda`

async function exists(path) {
  try { await access(path); return true } catch { return false }
}

async function installSkill(args) {
  let dir = DEFAULT_DIR
  let force = false
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg === "-h" || arg === "--help") { console.log(help); return 0 }
    else if (arg === "-f" || arg === "--force") force = true
    else if (arg === "-d" || arg === "--dir") {
      dir = args[++i]
      if (!dir) { console.error("Falta la ruta después de --dir."); return 1 }
    } else if (arg.startsWith("--dir=")) dir = arg.slice(6)
    else { console.error(`Opción desconocida: ${arg}\n\n${help}`); return 1 }
  }

  const target = resolve(process.cwd(), dir)
  if ((await exists(target)) && !force) {
    console.error(`Ya existe ${relative(process.cwd(), target) || target}. Usa --force para sobrescribirla.`)
    return 1
  }
  await cp(source, target, { recursive: true, force: true })
  console.log(`Skill de Caeher UI instalada en ${relative(process.cwd(), target) || target}`)
  return 0
}

const [command, ...rest] = process.argv.slice(2)
let code = 0
if (command === "skill") code = await installSkill(rest)
else if (!command || command === "-h" || command === "--help") console.log(help)
else { console.error(`Comando desconocido: ${command}\n\n${help}`); code = 1 }
process.exit(code)
