import {
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  Input,
  Switch,
} from "@caeher/ui"

export default function FieldFieldset() {
  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend>Pago</FieldLegend>
      <FieldDescription>Todos los pagos son seguros y cifrados.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="card-name">Nombre en la tarjeta</FieldLabel>
          <Input id="card-name" placeholder="Cristian Escalante" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="card-exp">Caducidad</FieldLabel>
            <Input id="card-exp" placeholder="MM/AA" />
          </Field>
          <Field>
            <FieldLabel htmlFor="card-cvv">CVV</FieldLabel>
            <Input id="card-cvv" placeholder="123" />
          </Field>
        </div>
        <FieldSeparator>Opciones</FieldSeparator>
        <Field orientation="horizontal">
          <Checkbox id="same-address" defaultChecked />
          <FieldLabel htmlFor="same-address" className="font-normal">
            La dirección de facturación es la de envío
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Guardar tarjeta</FieldTitle>
            <FieldDescription>Para compras futuras.</FieldDescription>
          </FieldContent>
          <Switch aria-label="Guardar tarjeta" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
