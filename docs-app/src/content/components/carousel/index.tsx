import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/carousel.tsx"],
  links: [SHADCN("carousel"), { label: "Embla Carousel", href: "https://www.embla-carousel.com/api/" }],
  imports: ["Carousel", "CarouselContent", "CarouselItem", "CarouselPrevious", "CarouselNext"],
  anatomy: `
<Carousel>
  <CarouselContent>
    <CarouselItem />
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
  examples: [
    { id: "basic", title: "Básico", previewClassName: "px-14" },
    { id: "sizes", title: "Varios por vista", description: "Controla el ancho de cada slide con `basis-*` en `CarouselItem`.", previewClassName: "px-14" },
  ],
  notes: ["Se maneja con las flechas del teclado cuando el carrusel tiene el foco."],
  api: [
    {
      name: "Carousel",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "opts", type: "EmblaOptionsType", description: "Opciones de Embla (`loop`, `align`…)." },
        { name: "plugins", type: "EmblaPluginType[]", description: "Plugins de Embla, p. ej. autoplay." },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' },
        { name: "setApi", type: "(api: CarouselApi) => void", description: "Recibe la API de Embla para controlarlo desde fuera." },
      ],
    },
    { name: "CarouselContent / CarouselItem", extends: 'React.ComponentProps<"div">' },
    { name: "CarouselPrevious / CarouselNext", extends: "Button", description: "Se desactivan solos cuando no hay más slides." },
  ],
})
