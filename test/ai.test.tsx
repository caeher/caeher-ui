import { describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import {
  AiActions, AiAttachment, AiBranch, AiCitation, AiCodeBlock, AiConfirmation, AiContext, AiConversation, AiLoader, AiMessage,
  AiModelSelector, AiPlan, AiPromptInput, AiReasoning, AiSources, AiSuggestions, AiTool,
} from "../src"

describe("componentes de IA", () => {
  it("AiPromptInput envía con Enter y no con Shift+Enter", () => {
    const onSubmit = vi.fn()
    render(<AiPromptInput onSubmit={onSubmit} />)
    const box = screen.getByLabelText("Mensaje")
    fireEvent.change(box, { target: { value: "hola" } })
    fireEvent.keyDown(box, { key: "Enter", shiftKey: true })
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.keyDown(box, { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledWith("hola")
    cleanup()
  })

  it("AiPromptInput muestra Detener mientras genera", () => {
    const onStop = vi.fn()
    render(<AiPromptInput status="streaming" onStop={onStop} />)
    fireEvent.click(screen.getByRole("button", { name: "Detener" }))
    expect(onStop).toHaveBeenCalled()
    cleanup()
  })

  it("AiConfirmation aprueba y rechaza", () => {
    const onApprove = vi.fn()
    render(<AiConfirmation title="Borrar archivo" onApprove={onApprove} />)
    fireEvent.click(screen.getByRole("button", { name: "Aprobar" }))
    expect(onApprove).toHaveBeenCalled()
    expect(screen.getByRole("status").textContent).toContain("Aprobado")
    cleanup()
  })

  it("AiTool y AiReasoning se pliegan", () => {
    render(
      <>
        <AiTool name="buscar" status="done" input={{ q: "x" }} output={["a"]} defaultOpen />
        <AiReasoning streaming>pensando</AiReasoning>
      </>
    )
    expect(screen.getByText("Parámetros")).toBeTruthy()
    expect(screen.getByText("Pensando…")).toBeTruthy()
    cleanup()
  })

  it("mensajes, fuentes, plan y contexto", () => {
    render(
      <AiConversation input={<AiPromptInput />}>
        <AiMessage role="user">hola</AiMessage>
        <AiMessage role="assistant" streaming footer={<AiActions text="x" />}>respuesta <AiCitation n={1} href="https://a.com" /></AiMessage>
        <AiMessage role="error" onRetry={() => {}}>falló</AiMessage>
        <AiSources sources={[{ title: "A", url: "https://a.com" }]} defaultOpen />
        <AiPlan steps={[{ title: "uno", status: "done" }, { title: "dos", status: "current" }]} />
        <AiContext used={900} max={1000} inline />
        <AiBranch total={3} /><AiLoader variant="dots" /><AiAttachment name="a.pdf" size="1 MB" />
        <AiSuggestions items={["a", { label: "b", prompt: "pb" }]} />
        <AiCodeBlock code={'const a = "b"'} />
        <AiModelSelector models={[{ id: "m", name: "Modelo" }]} />
      </AiConversation>
    )
    expect(screen.getByRole("log")).toBeTruthy()
    expect(screen.getByText("Queda poco contexto. Resume o empieza un hilo nuevo.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Reintentar" })).toBeTruthy()
    cleanup()
  })
})
