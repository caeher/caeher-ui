import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { resolve } from "node:path"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    css: false,
    include: ["test/**/*.test.tsx"],
    setupFiles: ["test/setup.ts"],
    // Los ejemplos de la documentación importan `@caeher/ui` como lo haría un proyecto real.
    alias: { "@caeher/ui": resolve(import.meta.dirname, "src/index.ts") },
  },
  build: {
    lib: { entry: resolve(import.meta.dirname, "src/index.ts"), formats: ["es"] },
    cssCodeSplit: false,
    rollupOptions: {
      // Todo lo que no es código propio queda como dependencia
      external: (id) => !id.startsWith(".") && !id.startsWith("/") && !id.startsWith("\0") && !/^[A-Za-z]:[\\/]/.test(id),
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
        assetFileNames: (a) => (a.names?.some((n) => n.endsWith(".css")) ? "styles.css" : "assets/[name][extname]"),
        // Los componentes usan hooks: marca el paquete como cliente (Next.js RSC)
        banner: '"use client";',
      },
    },
  },
})
