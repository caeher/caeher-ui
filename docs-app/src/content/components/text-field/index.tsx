import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/inputs.tsx", "src/components/fields/frame.tsx"],
  imports: ["TextField", "EmailField", "UrlField", "PhoneField", "SearchField", "PasswordField", "TimeField", "DateTimeField"],
  anatomy: `
<TextField
  label="Etiqueta"
  hint="Ayuda"
  error="Error"
  startAddon={<Icon />}
  endAddon="kg"
  orientation="col"
/>`,
  examples: [
    { id: "basic", title: "Etiqueta, ayuda y error", description: "`hint` se oculta mientras hay `error`; el campo se marca con `aria-invalid` y enlaza los mensajes con `aria-describedby`." },
    { id: "typed", title: "Variantes tipadas", description: "Fijan `type`, `inputMode` y `autoComplete`. `PasswordField` añade el botón para mostrar la contraseña." },
    { id: "addons", title: "Addons" },
    { id: "row", title: "En fila", description: '`orientation="row"` pone la etiqueta a la izquierda, útil en pantallas de ajustes. Todos los campos lo admiten.' },
  ],
  api: [
    {
      name: "TextField",
      extends: 'React.ComponentProps<"input">',
      props: [
        ...FIELD_BASE_PROPS,
        { name: "startAddon", type: "React.ReactNode", description: "Contenido al inicio dentro del campo (icono, prefijo…)." },
        { name: "endAddon", type: "React.ReactNode", description: "Contenido al final dentro del campo." },
      ],
    },
    {
      name: "EmailField / UrlField / PhoneField / SearchField / TimeField / DateTimeField / PasswordField",
      description: "Mismas props que `TextField` salvo `type`. `SearchField` trae una lupa como `startAddon`.",
    },
  ],
})
