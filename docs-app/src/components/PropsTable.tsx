import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@caeher/ui"
import type { PropDoc } from "../content/components/types"
import { InlineMarkdown } from "./Markdown"

/** Tabla de props de la sección «API Reference». */
export function PropsTable({ props }: { props: PropDoc[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[22%]">Prop</TableHead>
            <TableHead className="w-[30%]">Tipo</TableHead>
            <TableHead className="w-[14%]">Por defecto</TableHead>
            <TableHead>Descripción</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {props.map((prop) => (
            <TableRow key={prop.name}>
              <TableCell className="font-mono text-xs text-foreground">
                {prop.name}
                {prop.required && (
                  <span className="text-ring" title="Obligatoria">
                    *
                  </span>
                )}
              </TableCell>
              <TableCell className="font-mono text-xs whitespace-normal text-tag-foreground">{prop.type}</TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">{prop.default ?? "—"}</TableCell>
              <TableCell className="text-xs whitespace-normal text-muted-foreground">
                {prop.description ? <InlineMarkdown text={prop.description} /> : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
