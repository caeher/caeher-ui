import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@caeher/ui"

export default function ResizableBasic() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="max-w-md rounded-lg border border-border-card" style={{ height: 220 }}>
      <ResizablePanel defaultSize="50%">
        <div className="flex h-full items-center justify-center p-6 text-sm">Uno</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="50%">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="30%">
            <div className="flex h-full items-center justify-center p-6 text-sm">Dos</div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="70%">
            <div className="flex h-full items-center justify-center p-6 text-sm">Tres</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
