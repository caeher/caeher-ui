import { AiTool } from "@caeher/ui"

export default function AiToolBasic() {
  return (
    <div className="grid w-full max-w-xl gap-3">
      <AiTool name="buscar_web" status="running" input={{ q: "caeher ui" }} />
      <AiTool
        name="listar_proyectos"
        status="done"
        defaultOpen
        input={{ limite: 2 }}
        output={[{ nombre: "caeher-ui" }, { nombre: "react-tiptap-editor" }]}
      />
      <AiTool name="enviar_correo" status="error" input={{ a: "equipo@caeher.com" }} error="Credenciales caducadas" />
      <AiTool name="borrar_rama" status="approval" input={{ rama: "feat/old" }} />
    </div>
  )
}
