# @caeher/ui

Librería de componentes React del design system **Caeher**, construida sobre **shadcn/ui** (Radix + Tailwind v4 + cva), con tema oscuro y variantes propias.

## Instalación

```bash
npm i @caeher/ui react react-dom
```

Requiere React 19.

## Uso rápido (sin Tailwind en tu proyecto)

```tsx
import "@caeher/ui/styles.css"
import { Button, Badge, Card, CardHeader, CardTitle } from "@caeher/ui"

export default function App() {
  return (
    <Card>
      <CardHeader><CardTitle>Hola</CardTitle></CardHeader>
      <Button>Enviar</Button> <Badge variant="gold">nuevo</Badge>
    </Card>
  )
}
```

## Con Tailwind v4 en tu proyecto

```css
@import "tailwindcss";
@import "@caeher/ui/theme.css";
@source "../node_modules/@caeher/ui/dist";
```

`theme.css` contiene solo los tokens (colores shadcn, radios, fuentes, keyframes).

## Variantes propias

- `Button`: `variant` = default | primary | secondary | outline | ghost | destructive | link; `size` = default | xs | sm | md | lg | icon*; `shape` = pill (por defecto) | rounded.
- `Badge`: default | secondary | outline | solid | gold | pill | mono | destructive.
- `Alert`: default | info | success | warning | destructive.

## Qué incluye

- Todo shadcn/ui (new-york): formularios, navegación, superposiciones, tabla, calendario, gráficas (`ChartContainer` + recharts), sidebar, etc.
- Portafolio: `Logo`, `Eyebrow`, `SectionHeading`, `ProjectCard`, `PrincipleCard`, `SkillGroup`, `NavBar`, `CodeWindow`.
- Movimiento: `Presence`, `Reveal`, `Stagger`, `Marquee`.
- `DataTable` (TanStack Table v8), `DatePicker`, tipografía.
- IA (capa visual, sin SDK): `AiMessage`, `AiConversation`, `AiPromptInput`, `AiReasoning`, `AiTool`, `AiSources`, `AiCitation`, `AiCodeBlock`, `AiPlan`, `AiConfirmation`, `AiSuggestions`, `AiActions`, `AiBranch`, `AiAttachment`, `AiModelSelector`, `AiContext`, `AiLoader`. Hooks: `useStreamText`, `useControllableState`.

## Desarrollo

```bash
npm install
npm run dev        # playground
npm run typecheck
npm test
npm run build      # dist/ con ES modules, d.ts, styles.css y theme.css
```

## Commits convencionales

Cada mensaje sigue [Conventional Commits](https://www.conventionalcommits.org/):

```
tipo(alcance opcional): descripción en imperativo, minúsculas, sin punto final
```

| Tipo | Cuándo usarlo |
|------|----------------|
| `feat` | Funcionalidad nueva (componente, export, variante) |
| `fix` | Corrección de comportamiento o regresión |
| `docs` | Solo README, changelog o comentarios de documentación |
| `style` | Formato (prettier, espacios) sin cambio de lógica |
| `refactor` | Reestructura sin cambiar comportamiento |
| `test` | Añadir o ajustar pruebas |
| `chore` | Tooling, deps, scripts, mantenimiento |
| `perf` | Mejora de rendimiento |
| `build` / `ci` | Pipeline, empaquetado, CI |

**Alcances** habituales en este repo: `ui`, `caeher`, `ai`, `styles`, `playground`.

Ejemplos:

- `feat(ai): add AiReasoning collapsible`
- `fix(ui): prevent dialog focus trap on nested sheet`
- `chore: bump vite dev dependency`

Cambios incompatibles: `feat!:` / `fix!:` o pie de commit con `BREAKING CHANGE: ...`.

Plantilla opcional al escribir mensajes (en tu máquina):

```bash
git config commit.template .gitmessage
```

## Versionado

Seguimos [Semantic Versioning](https://semver.org/lang/es/) (`MAJOR.MINOR.PATCH`). Los tipos de commit de arriba alimentan el bump vía `npm run release`.

| Tipo de commit | Bump de versión |
|----------------|-----------------|
| `feat`         | minor (0.x.**1**) |
| `fix`          | patch (0.0.**1**) |
| `feat!` / `fix!` / `BREAKING CHANGE:` | major (**1**.0.0) |

Los commits que ya están en `main` no se reescriben. Para publicar una versión:

```bash
npm test && npm run build
npm run release          # calcula la versión desde los commits desde el último tag
# o: npm run release:patch | release:minor | release:major
```

Eso actualiza `package.json`, genera entradas en `CHANGELOG.md`, crea el commit `chore(release): vX.Y.Z` y el tag `vX.Y.Z`.
