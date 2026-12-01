import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@caeher/ui"

const invoices = [
  { id: "INV001", estado: "Pagada", metodo: "Tarjeta", total: 250 },
  { id: "INV002", estado: "Pendiente", metodo: "PayPal", total: 150 },
  { id: "INV003", estado: "Pagada", metodo: "Transferencia", total: 350 },
]

export default function TableBasic() {
  return (
    <Table>
      <TableCaption>Últimas facturas.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Factura</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead>Método</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-mono">{inv.id}</TableCell>
            <TableCell>{inv.estado}</TableCell>
            <TableCell>{inv.metodo}</TableCell>
            <TableCell className="text-right tabular-nums">${inv.total.toFixed(2)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right tabular-nums">${invoices.reduce((s, i) => s + i.total, 0).toFixed(2)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
