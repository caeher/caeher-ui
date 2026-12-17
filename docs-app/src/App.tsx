import * as React from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { Toaster, TooltipProvider } from "../../src"
import { Layout } from "./components/Layout"
import { BASENAME } from "./lib/site-links"
import { PageMeta } from "./components/PageMeta"
import { LandingPage } from "./pages/LandingPage"
import { NotFoundPage } from "./pages/NotFoundPage"

// La landing va en el chunk inicial; el resto de páginas (demos, markdown, recharts…) se cargan bajo demanda.
const DocPage = React.lazy(() => import("./pages/DocPage").then((m) => ({ default: m.DocPage })))
const ComponentPage = React.lazy(() => import("./pages/ComponentPage").then((m) => ({ default: m.ComponentPage })))
const ComponentsIndexPage = React.lazy(() =>
  import("./pages/ComponentsIndexPage").then((m) => ({ default: m.ComponentsIndexPage }))
)
const BlocksPage = React.lazy(() => import("./pages/BlocksPage").then((m) => ({ default: m.BlocksPage })))
const BlockGroupPage = React.lazy(() => import("./pages/BlockGroupPage").then((m) => ({ default: m.BlockGroupPage })))

function Lazy({ children }: { children: React.ReactNode }) {
  return <React.Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>{children}</React.Suspense>
}

export function App() {
  return (
    <BrowserRouter basename={BASENAME || "/"}>
      <TooltipProvider>
        <PageMeta />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="docs" element={<Navigate to="/docs/introduction" replace />} />
            <Route path="docs/:slug" element={<Lazy><DocPage /></Lazy>} />
            <Route path="components" element={<Lazy><ComponentsIndexPage /></Lazy>} />
            <Route path="components/:slug" element={<Lazy><ComponentPage /></Lazy>} />
            <Route path="blocks" element={<Lazy><BlocksPage /></Lazy>} />
            <Route path="blocks/:group" element={<Lazy><BlockGroupPage /></Lazy>} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
        <Toaster />
      </TooltipProvider>
    </BrowserRouter>
  )
}
