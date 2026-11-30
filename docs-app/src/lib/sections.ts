/** Identificador estable para anclas y navegación lateral. */
export function sectionId(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[·()]/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export const CATALOG_SECTIONS = [
  "Button",
  "Badge · Alert",
  "Formularios",
  "Campos (col)",
  "Campos (row)",
  "Contenido",
  "Superposiciones",
  "Datos y gráficas",
  "Portafolio",
  "IA",
] as const