import { Typeset } from "@caeher/ui"

export default function TypesetBasic() {
  return (
    <Typeset className="w-full max-w-xl">
      <h2>Servicio social</h2>
      <p>
        El servicio social conecta a la universidad con las comunidades. Consulta los requisitos en el <a href="#reglamento">reglamento</a>.
      </p>
      <h3>Antes de empezar</h3>
      <ul>
        <li>Revisa tu expediente en <code>el panel</code>.</li>
        <li>Elige un <strong>proyecto aprobado</strong>.</li>
      </ul>
      <blockquote>Hacia la libertad por la cultura.</blockquote>
      <table>
        <thead>
          <tr><th>Etapa</th><th>Responsable</th></tr>
        </thead>
        <tbody>
          <tr><td>Solicitud</td><td>Estudiante</td></tr>
          <tr><td>Revisión</td><td>Coordinación</td></tr>
        </tbody>
      </table>
    </Typeset>
  )
}
