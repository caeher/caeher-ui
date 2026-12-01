import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/logo.tsx"],
  imports: ["Logo", "Wordmark"],
  anatomy: `
<Logo variant="mark" size={32} ink="var(--foreground)" accent="var(--ring)" animated />
<Wordmark href="/" name="Cristian Escalante" logo />`,
  examples: [
    { id: "variants", title: "Variantes del logo", description: "`mark` (isotipo), `lockup` (isotipo + «caeher_») y `mono` (una sola tinta)." },
    { id: "animated", title: "Animado", description: "Con `animated` el anillo se dibuja al montar y la barra parpadea al pasar el cursor." },
    { id: "wordmark", title: "Wordmark", description: "Enlace de marca para cabeceras; `logo` usa el isotipo en lugar de «ce_»." },
  ],
  api: [
    {
      name: "Logo",
      extends: 'React.ComponentProps<"span"> (salvo color)',
      props: [
        { name: "variant", type: '"mark" | "lockup" | "mono"', default: '"mark"' },
        { name: "size", type: "number", default: "32", description: "Alto del isotipo en px." },
        { name: "ink", type: "string", default: '"var(--foreground)"', description: "Color del anillo y del texto." },
        { name: "accent", type: "string", default: '"var(--ring)"', description: "Color de la barra (el cursor del editor)." },
        { name: "animated", type: "boolean", default: "false" },
      ],
    },
    {
      name: "Wordmark",
      extends: 'React.ComponentProps<"a">',
      props: [
        { name: "name", type: "string | false", default: '"Cristian Escalante"', description: "Texto junto a la marca; `false` lo oculta." },
        { name: "logo", type: "boolean", default: "false", description: "Usa el isotipo en lugar de «ce_»." },
        { name: "href", type: "string", default: '"#"' },
      ],
    },
  ],
})
