import { NavBar } from "@caeher/ui"

export default function NavBarBasic() {
  return (
    <NavBar
      className="w-full rounded-lg border border-border-card px-6"
      homeHref="#"
      links={[
        { label: "Proyectos", href: "#" },
        { label: "Sobre mí", href: "#" },
        { label: "Blog", href: "#" },
      ]}
      cta={{ label: "Contacto", href: "#" }}
    />
  )
}
