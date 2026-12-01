import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/avatar.tsx"],
  links: [SHADCN("avatar"), RADIX("avatar")],
  imports: ["Avatar", "AvatarImage", "AvatarFallback", "AvatarBadge", "AvatarGroup", "AvatarGroupCount"],
  anatomy: `
<AvatarGroup>
  <Avatar size="default">
    <AvatarImage />
    <AvatarFallback />
    <AvatarBadge />
  </Avatar>
  <AvatarGroupCount />
</AvatarGroup>`,
  examples: [
    { id: "basic", title: "Imagen, iniciales y tamaños", description: "Si la imagen falla o no existe se muestra `AvatarFallback`." },
    { id: "group", title: "Grupo e insignia" },
  ],
  api: [
    { name: "Avatar", extends: "Avatar.Root de Radix", props: [{ name: "size", type: '"default" | "sm" | "lg"', default: '"default"' }] },
    {
      name: "AvatarImage",
      extends: "Avatar.Image de Radix",
      props: [
        { name: "src", type: "string" },
        { name: "alt", type: "string" },
      ],
    },
    {
      name: "AvatarFallback",
      extends: "Avatar.Fallback de Radix",
      props: [{ name: "delayMs", type: "number", description: "Espera antes de mostrarse, para evitar parpadeos." }],
    },
    { name: "AvatarBadge", extends: 'React.ComponentProps<"span">', description: "Punto de estado en la esquina inferior." },
    { name: "AvatarGroup", extends: 'React.ComponentProps<"div">', description: "Apila avatares solapados." },
    { name: "AvatarGroupCount", extends: 'React.ComponentProps<"div">', description: "Contador «+n» al final del grupo." },
  ],
})
