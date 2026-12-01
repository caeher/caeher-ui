import * as React from "react"
import { cn, Tabs, TabsContent, TabsList, TabsTrigger } from "@caeher/ui"
import { CodeBlock } from "./CodeBlock"

type ComponentPreviewProps = {
  /** Demo en vivo. */
  children: React.ReactNode
  /** Código fuente que se muestra en la pestaña «Código». */
  code: string
  className?: string
}

/** Pestañas Preview / Código para un ejemplo. */
export function ComponentPreview({ children, code, className }: ComponentPreviewProps) {
  return (
    <Tabs defaultValue="preview" className="min-w-0 gap-3">
      <TabsList variant="line" aria-label="Vista del ejemplo">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Código</TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="min-w-0">
        <div
          className={cn(
            "flex min-h-40 items-center justify-center overflow-x-auto rounded-lg border border-border-card p-4 sm:p-8",
            className
          )}
        >
          <div className="w-full min-w-0 [&>*]:mx-auto">{children}</div>
        </div>
      </TabsContent>
      <TabsContent value="code" className="min-w-0">
        <CodeBlock preClassName="max-h-[480px]">{code}</CodeBlock>
      </TabsContent>
    </Tabs>
  )
}
