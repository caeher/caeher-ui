import { afterEach, describe, expect, it, vi } from "vitest"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { THEME_STORAGE_KEY, useTheme } from "../docs-app/src/lib/theme"

let systemDark = false
let onSystemChange: (() => void) | undefined
const matchMediaBefore = window.matchMedia

function ThemeHarness() {
  const { preference, theme, toggle } = useTheme()
  return (
    <div>
      <output data-testid="preference">{preference}</output>
      <output data-testid="effective-theme">{theme}</output>
      <button onClick={toggle}>Cambiar tema</button>
    </div>
  )
}

afterEach(() => {
  cleanup()
  document.documentElement.classList.remove("light", "dark")
  delete document.documentElement.dataset.theme
  localStorage.removeItem(THEME_STORAGE_KEY)
  window.matchMedia = matchMediaBefore
  systemDark = false
  onSystemChange = undefined
  vi.restoreAllMocks()
})

describe("preferencia de tema de la documentación", () => {
  it("recorre oscuro, claro y sistema, y guarda cada preferencia", () => {
    document.documentElement.dataset.theme = "dark"
    document.documentElement.classList.add("dark")
    render(<ThemeHarness />)

    expect(screen.getByTestId("effective-theme").textContent).toBe("dark")
    fireEvent.click(screen.getByRole("button", { name: "Cambiar tema" }))
    expect(screen.getByTestId("preference").textContent).toBe("light")
    expect(document.documentElement.classList.contains("light")).toBe(true)
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light")

    fireEvent.click(screen.getByRole("button", { name: "Cambiar tema" }))
    expect(screen.getByTestId("preference").textContent).toBe("system")
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("system")
  })

  it("actualiza el tema efectivo cuando cambia la preferencia del sistema", () => {
    document.documentElement.dataset.theme = "system"
    window.matchMedia = vi.fn(() => ({
      matches: systemDark,
      media: "(prefers-color-scheme: dark)",
      addEventListener: (_type: string, listener: () => void) => { onSystemChange = listener },
      removeEventListener: () => { onSystemChange = undefined },
    })) as unknown as typeof window.matchMedia

    render(<ThemeHarness />)
    expect(screen.getByTestId("effective-theme").textContent).toBe("light")

    systemDark = true
    act(() => onSystemChange?.())
    expect(screen.getByTestId("effective-theme").textContent).toBe("dark")
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull()
  })
})
