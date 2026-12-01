import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@caeher/ui"

export default function ResizableVertical() {
  return (
    <ResizablePanelGroup orientation="vertical" className="max-w-md rounded-lg border border-border-card" style={{ height: 220 }}>
      <ResizablePanel defaultSize="25%" minSize="15%">
        <div className="flex h-full items-center justify-center p-6 text-sm">Cabecera</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="75%">
        <div className="flex h-full items-center justify-center p-6 text-sm">Contenido</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
