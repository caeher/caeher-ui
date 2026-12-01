import { describe, expect, it } from "vitest"
import { toPackageManager } from "../docs-app/src/lib/package-manager"

describe("toPackageManager", () => {
  it("traduce instalaciones de dependencias", () => {
    expect(toPackageManager("npm i @caeher/ui react", "npm")).toBe("npm i @caeher/ui react")
    expect(toPackageManager("npm i @caeher/ui react", "pnpm")).toBe("pnpm add @caeher/ui react")
    expect(toPackageManager("npm install @caeher/ui", "yarn")).toBe("yarn add @caeher/ui")
    expect(toPackageManager("npm i @caeher/ui", "bun")).toBe("bun add @caeher/ui")
  })

  it("conserva las dependencias de desarrollo", () => {
    expect(toPackageManager("npm i -D shiki", "pnpm")).toBe("pnpm add -D shiki")
    expect(toPackageManager("npm install --save-dev shiki", "npm")).toBe("npm i -D shiki")
  })

  it("traduce npx y deja intactas otras líneas", () => {
    expect(toPackageManager("npx shadcn init", "pnpm")).toBe("pnpm dlx shadcn init")
    expect(toPackageManager("npx shadcn init", "bun")).toBe("bunx shadcn init")
    expect(toPackageManager("npm i\ncd app", "yarn")).toBe("yarn install\ncd app")
  })
})
