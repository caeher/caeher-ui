import { describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import {
  CheckboxField, CheckboxGroupField, ComboboxField, DateField, DateRangeField, FileField, MultiSelectField, NumberField, OTPField,
  PasswordField, RadioGroupField, RatingField, SelectField, SliderField, SwitchField, TagsField, TextField, TextareaField, ToggleGroupField,
} from "../src"

describe("campos de formulario", () => {
  it("solo renderiza label, hint y error con valores válidos", () => {
    const { container, rerender } = render(<TextField label="  " hint="" error={[]} />)
    expect(container.querySelector("label")).toBeNull()
    expect(container.querySelector("[data-slot=field-hint]")).toBeNull()
    expect(container.querySelector("[data-slot=field-error]")).toBeNull()

    rerender(<TextField label="Nombre" hint="Tu nombre" />)
    expect(screen.getByLabelText("Nombre")).toBeTruthy()
    expect(screen.getByText("Tu nombre")).toBeTruthy()

    rerender(<TextField label="Nombre" hint="Tu nombre" error="Obligatorio" />)
    expect(screen.getByRole("alert").textContent).toBe("Obligatorio")
    expect(screen.queryByText("Tu nombre")).toBeNull()
    const input = screen.getByLabelText("Nombre")
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(input.getAttribute("aria-describedby")).toBe(screen.getByRole("alert").id)
    cleanup()
  })

  it("error={true} marca inválido sin mensaje; required añade asterisco", () => {
    const { container } = render(<TextField label="X" error required />)
    expect(screen.getByLabelText(/X/).getAttribute("aria-invalid")).toBe("true")
    expect(container.querySelector("[data-slot=field-error]")).toBeNull()
    expect(container.querySelector("[aria-hidden]")?.textContent).toBe("*")
    cleanup()
  })

  it("orientation row aplica la rejilla de dos columnas", () => {
    const { container } = render(<TextField label="A" orientation="row" labelWidth="8rem" />)
    const root = container.querySelector("[data-slot=field]") as HTMLElement
    expect(root.dataset.orientation).toBe("row")
    expect(root.style.getPropertyValue("--lw")).toBe("8rem")
    cleanup()
  })

  it("error en lista muestra varios mensajes", () => {
    render(<TextField label="A" error={["uno", "dos"]} />)
    expect(screen.getAllByRole("listitem").length).toBe(2)
    cleanup()
  })

  it("Password alterna visibilidad; NumberField respeta límites", () => {
    const onValueChange = vi.fn()
    render(<><PasswordField label="Clave" /><NumberField label="Edad" defaultValue={5} min={0} max={6} onValueChange={onValueChange} /></>)
    const pw = screen.getByLabelText("Clave") as HTMLInputElement
    expect(pw.type).toBe("password")
    fireEvent.click(screen.getByRole("button", { name: "Mostrar contraseña" }))
    expect(pw.type).toBe("text")
    fireEvent.click(screen.getByRole("button", { name: "Aumentar" }))
    expect(onValueChange).toHaveBeenLastCalledWith(6)
    expect((screen.getByRole("button", { name: "Aumentar" }) as HTMLButtonElement).disabled).toBe(true)
    cleanup()
  })

  it("Textarea cuenta, Tags añade y quita, Checkbox/Switch con label", () => {
    const onTags = vi.fn()
    render(
      <>
        <TextareaField label="Bio" maxLength={10} showCount />
        <TagsField label="Tags" onValueChange={onTags} />
        <CheckboxField label="Acepto" hint="Obligatorio" />
        <SwitchField label="Modo" orientation="row" />
      </>
    )
    fireEvent.change(screen.getByLabelText("Bio"), { target: { value: "hola" } })
    expect(screen.getByText("4 / 10")).toBeTruthy()
    const tags = screen.getByLabelText("Tags")
    fireEvent.change(tags, { target: { value: "react" } })
    fireEvent.keyDown(tags, { key: "Enter" })
    expect(onTags).toHaveBeenCalledWith(["react"])
    expect(screen.getByRole("button", { name: "Quitar react" })).toBeTruthy()
    expect(screen.getByRole("checkbox", { name: "Acepto" })).toBeTruthy()
    expect(screen.getByRole("switch", { name: "Modo" })).toBeTruthy()
    cleanup()
  })

  it("grupos: radio, checkbox group, toggle group, slider y rating", () => {
    const onRadio = vi.fn()
    const onChecks = vi.fn()
    const onRating = vi.fn()
    render(
      <>
        <RadioGroupField label="Plan" options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} onValueChange={onRadio} />
        <CheckboxGroupField label="Stack" options={[{ value: "r", label: "React" }, { value: "t", label: "TS" }]} onValueChange={onChecks} />
        <ToggleGroupField label="Vista" options={[{ value: "l", label: "Lista" }, { value: "g", label: "Grid" }]} />
        <SliderField label="Volumen" defaultValue={[30]} showValue />
        <RatingField label="Nota" onValueChange={onRating} />
      </>
    )
    fireEvent.click(screen.getByRole("radio", { name: "B" }))
    expect(onRadio).toHaveBeenCalledWith("b")
    fireEvent.click(screen.getByRole("checkbox", { name: "React" }))
    expect(onChecks).toHaveBeenCalledWith(["r"])
    expect(screen.getByRole("group", { name: "Stack" })).toBeTruthy()
    expect(screen.getByText("30")).toBeTruthy()
    fireEvent.click(screen.getByRole("radio", { name: "4 de 5" }))
    expect(onRating).toHaveBeenCalledWith(4)
    cleanup()
  })

  it("Select, Combobox, MultiSelect, fechas, OTP y archivos se montan con etiqueta", () => {
    render(
      <>
        <SelectField label="País" options={[{ value: "sv", label: "El Salvador" }]} />
        <ComboboxField label="Ciudad" options={[{ value: "a", label: "San Salvador" }]} />
        <MultiSelectField label="Lenguajes" options={[{ value: "a", label: "TS" }]} defaultValue={["a"]} />
        <DateField label="Nacimiento" />
        <DateRangeField label="Viaje" />
        <OTPField label="Código" groups={[3, 3]} />
        <FileField label="Adjunto" dropzone />
      </>
    )
    for (const n of ["País", "Ciudad", "Lenguajes", "Nacimiento", "Viaje", "Adjunto"]) expect(screen.getAllByText(n).length).toBeGreaterThan(0)
    expect(screen.getByRole("combobox", { name: /País/ })).toBeTruthy()
    expect(screen.getByText("Código")).toBeTruthy()
    cleanup()
  })
})
