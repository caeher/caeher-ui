import { createRoot } from "react-dom/client"
import { App } from "./App"
import { ignoreInertScroll } from "./lib/inert-scroll"
import "./index.css"

ignoreInertScroll()
createRoot(document.getElementById("root")!).render(<App />)
