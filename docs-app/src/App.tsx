import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { Toaster, TooltipProvider } from "../../src"
import { Layout } from "./components/Layout"
import { BASENAME } from "./lib/site-links"
import { ComponentPage } from "./pages/ComponentPage"
import { ComponentsIndexPage } from "./pages/ComponentsIndexPage"
import { DocPage } from "./pages/DocPage"
import { LandingPage } from "./pages/LandingPage"
import { NotFoundPage } from "./pages/NotFoundPage"

export function App() {
  return (
    <BrowserRouter basename={BASENAME || "/"}>
      <TooltipProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="docs" element={<Navigate to="/docs/introduction" replace />} />
            <Route path="docs/:slug" element={<DocPage />} />
            <Route path="components" element={<ComponentsIndexPage />} />
            <Route path="components/:slug" element={<ComponentPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
        <Toaster />
      </TooltipProvider>
    </BrowserRouter>
  )
}
