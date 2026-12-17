import { spawnSync } from "node:child_process"
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import pkg from "../package.json"

const CLI = resolve(__dirname, "../bin/caeher-ui.mjs")

describe("CLI caeher-ui skill", () => {
  let cwd: string
  const run = (...args: string[]) => spawnSync(process.execPath, [CLI, ...args], { cwd, encoding: "utf8" })

  beforeEach(async () => {
    cwd = await mkdtemp(join(tmpdir(), "caeher-skill-"))
  })
  afterEach(() => rm(cwd, { recursive: true, force: true }))

  it("declara el binario y publica bin y skills", () => {
    expect(pkg.bin).toEqual({ "caeher-ui": "./bin/caeher-ui.mjs" })
    expect(pkg.files).toEqual(expect.arrayContaining(["dist", "bin", "skills"]))
  })

  it("copia SKILL.md y las referencias en la carpeta por defecto", async () => {
    const result = run("skill")
    expect(result.status).toBe(0)
    expect(result.stdout).toContain("Skill de Caeher UI instalada")
    const skill = await readFile(join(cwd, "skills/caeher-ui/SKILL.md"), "utf8")
    expect(skill).toMatch(/^---\r?\nname: caeher-ui\r?\n/)
    const reference = await readFile(join(cwd, "skills/caeher-ui/references/components.md"), "utf8")
    expect(reference).toContain("@caeher/ui")
    for (const name of ["HeroSection", "PricingTiers", "ContentCard", "ProductCard", "OrderSummary"]) expect(reference).toContain(name)
  })

  it("acepta --dir y --dir=", async () => {
    expect(run("skill", "--dir", ".claude/skills/caeher-ui").status).toBe(0)
    expect(run("skill", "--dir=otra").status).toBe(0)
    await expect(readFile(join(cwd, ".claude/skills/caeher-ui/SKILL.md"), "utf8")).resolves.toContain("name: caeher-ui")
    await expect(readFile(join(cwd, "otra/SKILL.md"), "utf8")).resolves.toContain("name: caeher-ui")
  })

  it("no sobrescribe sin --force", async () => {
    run("skill")
    const file = join(cwd, "skills/caeher-ui/SKILL.md")
    await writeFile(file, "modificada")
    const blocked = run("skill")
    expect(blocked.status).toBe(1)
    expect(blocked.stderr).toContain("--force")
    expect(await readFile(file, "utf8")).toBe("modificada")
    expect(run("skill", "--force").status).toBe(0)
    expect(await readFile(file, "utf8")).toContain("name: caeher-ui")
  })

  it("muestra ayuda y rechaza opciones o comandos desconocidos", () => {
    expect(run("--help").stdout).toContain("caeher-ui skill")
    expect(run("skill", "--nope").status).toBe(1)
    expect(run("skill", "--dir").status).toBe(1)
    expect(run("otro").status).toBe(1)
  })
}, 30_000)
